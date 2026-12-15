'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut, useSession } from 'next-auth/react'
import { gardenCopy, type GardenLang } from './content'
import { Mark } from './Mark'

export function GardenHeader({ lang }: { lang: GardenLang }) {
  const c = gardenCopy[lang]
  const path = usePathname()
  const { data: session } = useSession()
  const alternate = lang === 'fa' ? 'en' : 'fa'
  const translatedPath = path.replace(/^\/(fa|en)(?=\/|$)/, '/' + alternate)
  return (
    <header className='garden-header'>
      <div className='garden-frame garden-nav'>
        <Link href={'/' + lang} className='garden-brand' aria-label={lang === 'fa' ? 'دوگی، خانه' : 'Doogi, home'}>
          <Mark />
          <span>{lang === 'fa' ? 'دوگی' : 'doogi'}<i>.</i></span>
        </Link>
        <nav className='garden-nav-links' aria-label={lang === 'fa' ? 'منوی اصلی' : 'Main navigation'}>
          <Link href={`/${lang}/stories`} aria-current={path === `/${lang}/stories` ? 'page' : undefined}>{c.browse}</Link>
          <a href={`/${lang}#play`}>{c.play}</a>
        </nav>
        <div className='garden-account'>
          <a href={translatedPath} hrefLang={alternate} lang={alternate} className='garden-language'>{alternate === 'en' ? 'EN' : 'فارسی'}</a>
          {session ? (
            <button type='button' className='garden-pill garden-pill-small' onClick={() => signOut({ callbackUrl: '/' + lang })}>{c.signOut}</button>
          ) : (
            <Link href={`/${lang}/login`} className='garden-pill garden-pill-small'>{c.signIn}</Link>
          )}
        </div>
      </div>
    </header>
  )
}
