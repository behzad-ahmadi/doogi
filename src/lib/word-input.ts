import { z } from 'zod'

export const wordLimits = { childName: 48, word: 100, explanation: 700 } as const

export const wordFields = z.object({
  childName: z.string().trim().min(1).max(wordLimits.childName),
  word: z.string().trim().min(1).max(wordLimits.word),
  explanation: z.string().trim().min(1).max(wordLimits.explanation),
})

export const wordInput = wordFields.extend({ language: z.enum(['fa', 'en']) })
