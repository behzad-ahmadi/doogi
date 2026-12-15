import { NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'
import { STORIES_TAG, getStoriesTag } from '@/lib/cache-tags'
import { savePublicWord } from '@/lib/data/publish-word'

export async function POST(req: Request) {
  if (req.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return NextResponse.json({ ok: false, error: 'JSON required' }, { status: 415 })
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid input' }, { status: 400 })
  }

  try {
    const result = await savePublicWord(body)
    if (!result.ok) {
      return NextResponse.json({ ok: false, error: result.reason }, { status: result.reason === 'unauthorized' ? 401 : 400 })
    }
    revalidateTag(getStoriesTag(result.language), { expire: 0 })
    revalidateTag(STORIES_TAG, { expire: 0 })
    return NextResponse.json({ ok: true, word: { id: result.id, language: result.language } }, { status: 201 })
  } catch (error) {
    console.error('Unable to publish word', error)
    return NextResponse.json({ ok: false, error: 'Unable to publish' }, { status: 500 })
  }
}
