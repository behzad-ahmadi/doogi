'use client'

import { useActionState, useState } from 'react'
import { useLanguage } from '@/contexts/language-context'
import { publishWordForm } from '@/lib/actions/words'
import { wordLimits } from '@/lib/word-input'

export default function ShareForm() {
  const { dict, lang } = useLanguage()
  const [values, setValues] = useState({ childName: '', word: '', explanation: '' })
  const [status, formAction, pending] = useActionState(publishWordForm, null)
  const fields = [
    { name: 'childName', label: lang === 'fa' ? 'اسم مستعار' : 'Nickname', placeholder: lang === 'fa' ? 'مثلاً: جوجه' : 'e.g. Little Peep' },
    { name: 'word', label: dict.share.childWord, placeholder: dict.share.childWordPlaceholder },
    { name: 'explanation', label: dict.share.explanation, placeholder: dict.share.explanationPlaceholder },
  ] as const

  return (
    <form action={formAction} className='space-y-5'>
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
            {field.name === 'explanation'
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
