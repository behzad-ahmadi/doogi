import { createHash } from 'node:crypto'
import { gardenCopy } from '@/components/garden/content'
import ShareForm from '@/components/ShareForm'
import { redirect } from 'next/navigation'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'

export default async function Share({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang === 'en' ? 'en' : 'fa'
  const copy = gardenCopy[lang]
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) redirect(`/${lang}/login?callbackUrl=${encodeURIComponent('/' + lang + '/share')}`)
  const historyKey = 'doogi:child-names:v1:' + createHash('sha256').update(session.user.id).digest('hex')
  return (
    <section className='garden-frame garden-form-layout'>
      <p className='garden-kicker'><span aria-hidden='true'>✿</span> {copy.browse}</p>
      <h1>{copy.share}</h1>
      <p>{copy.formNote}</p>
      <ShareForm key={historyKey} historyKey={historyKey} />
    </section>
  )
}
