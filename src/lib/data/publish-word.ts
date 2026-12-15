import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'
import { wordInput } from '@/lib/word-input'

export type PublishResult =
  | { ok: true; id: string; language: 'en' | 'fa' }
  | { ok: false; reason: 'unauthorized' | 'invalid' }

export async function savePublicWord(input: unknown): Promise<PublishResult> {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return { ok: false, reason: 'unauthorized' }

  const parsed = wordInput.safeParse(input)
  if (!parsed.success) return { ok: false, reason: 'invalid' }
  const { childName, word, explanation, language } = parsed.data

  const { id } = await prisma.word.create({
    data: { childName, originalWord: word, childWord: word, explanation, language, isPublic: true },
    select: { id: true },
  })
  return { ok: true, id, language }
}
