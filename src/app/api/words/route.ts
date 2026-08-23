import { NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'
import prisma from '@/lib/prisma'
import { STORIES_TAG, getStoriesTag } from '@/lib/cache-tags'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { childName, word, explanation, language } = body as {
      childName: string
      word: string
      explanation: string
      language?: 'fa' | 'en'
    }

    if (!childName || !word || !explanation) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 },
      )
    }

    const lang = language === 'en' ? ('en' as const) : ('fa' as const)

    // Create word entry with child name
    const created = await prisma.word.create({
      data: {
        originalWord: word,
        childWord: word,
        explanation,
        language: lang,
        isPublic: true,
        childName: childName,
      },
    })

    revalidateTag(getStoriesTag(lang), 'max')
    revalidateTag(STORIES_TAG, 'max')

    return NextResponse.json({ ok: true, word: created }, { status: 201 })
  } catch (err) {
    console.error('Error creating word', err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}