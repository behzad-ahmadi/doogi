import Link from 'next/link'
import { gardenCopy } from '@/components/garden/content'
import { localizedPageMetadata } from '@/lib/site-metadata'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return localizedPageMetadata((await params).lang, '/about')
}

export default async function About({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang === 'en' ? 'en' : 'fa'
  const en = lang === 'en'
  const c = gardenCopy[lang]
  return (
    <article className='garden-frame garden-about'>
      <p className='garden-kicker'>{c.badge}</p>
      <h1>{en ? 'Why Doogi?' : 'چرا دوگی؟'}</h1>
      <p>
        {en
          ? 'Doogi was the name a kid in our family gave to a walnut. A little word can bring back the way someone said it, long after they’ve learned the grown-up version.'
          : 'دوگی اسمی بود که یکی از بچه‌های خانواده‌مون روی گردو گذاشته بود. گاهی یه کلمهٔ کوچیک، حتی بعد از اینکه بچه شکل درستش رو یاد می‌گیره، هنوز صداش رو به یادمون میاره.'}
      </p>
      <p>
        {en
          ? 'This is a notebook for those words. You can read the stories here, or save a word of your own family’s with its meaning and the story behind it.'
          : 'این دفتر برای نگه‌داشتن همون کلمه‌هاست. می‌تونی قصه‌های اینجا رو بخونی یا واژه‌ای از خونهٔ خودتون رو با معنی و قصه‌ش ثبت کنی.'}
      </p>
      <div className='garden-actions'>
        <Link href={`/${lang}/stories`} className='garden-pill'>{c.all}</Link>
        <Link href={`/${lang}/share`} className='garden-inline-link'>{c.share}</Link>
      </div>
    </article>
  )
}
