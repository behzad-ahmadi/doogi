'use server'

import { updateTag } from 'next/cache'
import { redirect } from 'next/navigation'
import { STORIES_TAG, getStoriesTag } from '@/lib/cache-tags'
import { savePublicWord } from '@/lib/data/publish-word'

export async function publishWordForm(
  _previous: 'invalid' | 'failed' | null,
  form: FormData,
): Promise<'invalid' | 'failed' | null> {
  const language = form.get('language') === 'en' ? 'en' : 'fa'
  let result
  try {
    result = await savePublicWord({
      childName: form.get('childName'),
      word: form.get('word'),
      explanation: form.get('explanation'),
      language,
    })
  } catch (error) {
    console.error('Unable to publish word', error)
    return 'failed'
  }

  if (!result.ok && result.reason === 'unauthorized') {
    redirect(`/${language}/login?callbackUrl=${encodeURIComponent('/' + language + '/share')}`)
  }
  if (!result.ok) return 'invalid'

  updateTag(getStoriesTag(result.language))
  updateTag(STORIES_TAG)
  redirect(`/${result.language}/stories`)
}
