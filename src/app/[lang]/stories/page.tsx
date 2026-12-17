import Stories from '@/components/Stories'
import { localizedPageMetadata } from '@/lib/site-metadata'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return localizedPageMetadata((await params).lang, '/stories')
}

interface PageProps {
  params: Promise<{
    lang: string
  }>
}

export default async function StoriesPage({ params }: PageProps) {
  return <Stories params={params} />
}
