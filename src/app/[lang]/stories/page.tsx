import Stories from '@/components/Stories'

interface PageProps {
  params: Promise<{
    lang: string
  }>
}

export default async function StoriesPage({ params }: PageProps) {
  return <Stories params={params} />
}
