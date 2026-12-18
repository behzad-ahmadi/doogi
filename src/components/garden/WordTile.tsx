import { type GardenLang } from './content'
import type { WordWithChild } from '@/lib/data/stories'

export function WordTile({ story, lang, index }: { story: WordWithChild; lang: GardenLang; index: number }) {
  const date = new Date(story.createdAt)
  return (
    <article className='garden-word' data-tone={index % 3}>
      <div className='garden-word-top'><span aria-hidden='true'>{new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en', { minimumIntegerDigits: 2 }).format(index + 1)}</span><time dateTime={date.toISOString()}>{new Intl.DateTimeFormat(lang === 'fa' ? 'fa-IR' : 'en', { dateStyle: 'medium' }).format(date)}</time></div>
      <h3 dir='auto'>{story.childWord}</h3>
      <p dir='auto'>{story.explanation}</p>
      {story.childName && <span className='garden-word-by' dir='auto'>{story.childName}</span>}
    </article>
  )
}
