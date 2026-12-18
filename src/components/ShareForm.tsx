'use client'

import { useActionState, useState } from 'react'
import { useLanguage } from '@/contexts/language-context'
import { publishWordForm } from '@/lib/actions/words'
import { wordLimits } from '@/lib/word-input'
import { readChildNames, rememberChildName, suggestChildNames } from '@/lib/child-name-history'

export default function ShareForm({ historyKey }: { historyKey: string }) {
  const { dict, lang } = useLanguage()
  const [values, setValues] = useState({ childName: '', word: '', explanation: '' })
  const [nameHistory, setNameHistory] = useState<string[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const suggestions = showSuggestions ? suggestChildNames(nameHistory, values.childName) : []
  const [status, formAction, pending] = useActionState(publishWordForm, null)
  const fields = [
    { name: 'childName', label: dict.share.childName, placeholder: lang === 'fa' ? 'نام کوچک فرزند' : 'Child’s first name' },
    { name: 'word', label: dict.share.childWord, placeholder: dict.share.childWordPlaceholder },
    { name: 'explanation', label: dict.share.explanation, placeholder: dict.share.explanationPlaceholder },
  ] as const

  return (
    <form action={formAction} onSubmit={() => { rememberChildName(historyKey, values.childName) }} className='space-y-5'>
      <input type='hidden' name='language' value={lang} />
      {fields.map(field => {
        const id = 'share-' + field.name
        const props = {
          id, name: field.name, placeholder: field.placeholder, maxLength: wordLimits[field.name],
          required: true, value: values[field.name],
          onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
            setValues({ ...values, [field.name]: event.target.value }),
        }
        return (
          <div className='space-y-1.5' key={field.name}>
            <label htmlFor={id} className='block'>{field.label}</label>
            {field.name === 'childName' ? (
              <div
                onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setShowSuggestions(false) }}
                onKeyDown={event => { if (event.key === 'Escape') setShowSuggestions(false) }}
              >
                <input {...props} className='input w-full' autoComplete='off'
                  onFocus={() => { setNameHistory(readChildNames(historyKey)); setShowSuggestions(true) }}
                  onChange={event => { props.onChange(event); setShowSuggestions(true) }}
                />
                {suggestions.length > 0 && (
                  <ul className='garden-name-suggestions' aria-label={lang === 'fa' ? 'نام‌های پیشنهادی' : 'Suggested names'}>
                    {suggestions.map(name => (
                      <li key={name}>
                        <button type='button' dir='auto' onClick={event => {
                          setValues(previous => ({ ...previous, childName: name }))
                          const input = event.currentTarget.closest('ul')?.previousElementSibling
                          if (input instanceof HTMLInputElement) input.focus()
                          setShowSuggestions(false)
                        }}>{name}</button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : field.name === 'explanation'
              ? <textarea {...props} className='textarea w-full' />
              : <input {...props} className='input w-full' />}
          </div>
        )
      })}
      {status && <p role='alert' className='text-error text-sm'>{status === 'invalid'
        ? dict.share.error
        : (lang === 'fa' ? 'ثبت نشد. لطفاً دوباره تلاش کنید.' : 'Could not save your word. Please try again.')}</p>}
      <button type='submit' disabled={pending} className='garden-pill w-full disabled:opacity-70'>
        {pending ? dict.share.submitting : dict.share.submit}
      </button>
    </form>
  )
}
