import Link from 'next/link'
import { Suspense } from 'react'
import { gardenCopy, type GardenLang } from '@/components/garden/content'
import { OriginPrint } from '@/components/garden/OriginPrint'
import { WordTile } from '@/components/garden/WordTile'
import DoogiGame from '@/components/doogi-game'
import { getPublicStories } from '@/lib/data/stories'
import { localizedPageMetadata } from '@/lib/site-metadata'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return localizedPageMetadata((await params).lang, '')
}

async function RecentWords({ lang }: { lang: GardenLang }) {
  const words = await getPublicStories(lang, 3)
  const c = gardenCopy[lang]
  return words.length
    ? <div className='garden-words'>{words.map((story, index) => <WordTile key={story.id} {...{ story, lang, index }} />)}</div>
    : <p className='garden-empty'>{c.empty} <Link href={`/${lang}/share`}>{c.share}</Link></p>
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang === 'en' ? 'en' : 'fa'
  const c = gardenCopy[lang]
  return (
    <div className='garden-frame garden-home'>
      <section className='garden-hero' aria-labelledby='garden-title'>
        <div className='garden-intro'>
          <p className='garden-kicker'>{c.badge}</p>
          <h1 id='garden-title'>{c.title}<br /><em>{c.accent}</em></h1>
          <p className='garden-lead'>{c.intro}</p>
          <div className='garden-actions'>
            <Link href={`/${lang}/share`} className='garden-pill'>{c.share}</Link>
            <a href='#play' className='garden-inline-link'>{c.play} <span aria-hidden='true'>↓</span></a>
          </div>
        </div>
        <OriginPrint lang={lang} />
      </section>
      <section id='play' className='garden-game' aria-labelledby='play-title'>
        <header className='garden-game-heading'>
          <p className='garden-kicker'>{c.gameLabel}</p>
          <h2 id='play-title'>{c.playTitle}</h2>
          <p>{c.playText}</p>
        </header>
        <DoogiGame lang={lang} />
      </section>
      <section className='garden-section' aria-labelledby='recent-title'>
        <header className='garden-section-heading'><div><h2 id='recent-title'>{c.recent}</h2><p>{c.recentText}</p></div><Link href={`/${lang}/stories`} className='garden-pill garden-outline'>{c.all}</Link></header>
        <Suspense fallback={<div className='garden-empty' aria-busy='true' />}>
          <RecentWords lang={lang} />
        </Suspense>
      </section>
      <section className='garden-reminder'>
        <div><h2>{c.jot}</h2><p>{c.jotBody}</p></div>
        <Link className='garden-pill' href={`/${lang}/share`}>{c.share}</Link>
      </section>
    </div>
  )
}
