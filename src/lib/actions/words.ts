'use server'

import { updateTag } from 'next/cache'
import prisma from '@/lib/prisma'
import { STORIES_TAG, getStoriesTag } from '@/lib/cache-tags'

export type PublishWordInput = {
  childName: string
  word: string
  explanation: string
  language: string
}

export async function publishWord(input: PublishWordInput) {
  const language = input.language === 'en' ? 'en' : 'fa'

  const created = await prisma.word.create({
    data: {
      originalWord: input.word,
      childWord: input.word,
      explanation: input.explanation,
      language,
      isPublic: true,
      childName: input.childName,
    },
    select: { id: true },
  })

  updateTag(getStoriesTag(language))
  updateTag(STORIES_TAG)

  return { id: created.id, language }
}
