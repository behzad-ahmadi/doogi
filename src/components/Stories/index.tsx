import { gardenCopy } from '@/components/garden/content'
import { WordTile } from '@/components/garden/WordTile'
import { getPublicStories } from '@/lib/data/stories'
import Link from 'next/link'

export default async function Stories({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang === 'en' ? 'en' : 'fa'
  const c = gardenCopy[lang]
  const words = await getPublicStories(lang)
  return (
    <section className='garden-frame garden-section'>
      <header className='garden-section-heading'>
        <div><h1>{c.browse}</h1><p>{c.recentText}</p></div>
        <Link href={`/${lang}/share`} className='garden-pill'>{c.share}</Link>
      </header>
      {words.length ? <div className='garden-words'>
        {words.map((story, index) => <WordTile key={story.id} {...{ story, lang, index }} />)}
      </div> : <p className='garden-empty'>{c.empty}</p>}
    </section>
  )
}
