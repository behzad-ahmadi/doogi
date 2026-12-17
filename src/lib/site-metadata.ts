import type { Metadata } from 'next'

// SEO URLs must use the public domain, independently of preview or auth URLs.
export const DOOGI_SITE_ORIGIN = 'https://doogi.ir'

type PublicPagePath = '' | '/stories' | '/about'

export function localizedPageMetadata(lang: string, path: PublicPagePath): Metadata {
  const languages = {
    en: `${DOOGI_SITE_ORIGIN}/en${path}`,
    fa: `${DOOGI_SITE_ORIGIN}/fa${path}`,
  }

  return {
    alternates: {
      canonical: lang === 'en' ? languages.en : languages.fa,
      languages,
    },
  }
}
