'use client'

import { lazy, Suspense, useState } from 'react'

const Garden = lazy(() => import('./garden'))
export default function DoogiGame({ lang = 'fa' }: { lang?: 'fa' | 'en' }) {
  const [started, setStarted] = useState(false)
  const fa = lang === 'fa'
  return <section id="doogi-game" dir={fa ? 'rtl' : 'ltr'} aria-label={fa ? 'بازی باغ دوگی' : 'Doogi Garden Game'}>
    {started ? <Suspense fallback={<p role="status">{fa ? 'باغ در حال آماده شدن است…' : 'Growing the garden…'}</p>}>
      <Garden lang={lang} />
    </Suspense> : <button className="garden-pill" type="button" onClick={() => setStarted(true)}>{fa ? 'شروع بازی' : 'Play the game'}</button>}
  </section>
}
