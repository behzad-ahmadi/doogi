import Image from 'next/image'
import { gardenCopy, type GardenLang } from './content'

export function OriginPrint({ lang }: { lang: GardenLang }) {
  const c = gardenCopy[lang]
  return (
    <figure className='origin-print'>
      <div className='origin-ruler' aria-hidden='true'>
        <span>{lang === 'fa' ? 'برگِ ۰۱' : 'FOLIO 01'}</span>
        <span>{lang === 'fa' ? 'دفتر دوگی' : 'THE DOOGI NOTEBOOK'}</span>
      </div>
      <Image unoptimized preload src='/garden/walnut-print.svg' alt='' width={620} height={420} className='origin-illustration' />
      <figcaption className='origin-caption'>
        <div><span>{c.seed}</span><strong>{c.word}</strong></div>
        <p>{c.meaning}</p>
      </figcaption>
    </figure>
  )
}
