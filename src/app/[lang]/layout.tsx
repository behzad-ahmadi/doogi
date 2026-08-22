import { getDictionary } from '@/src/lib/dictionaries'
import '../globals.css'
import { cn } from '@/src/lib/utils'

import Navbar from '@/src/components/Navbar'
import Footer from '@/src/components/Footer'
import { ThemeProvider } from '@/src/contexts/theme-context'
import { LanguageProvider } from '@/src/contexts/language-context'
import PWAProvider from '@/src/components/PWAProvider'
import ToastProvider from '@/src/components/ToastProvider'
import MobileNavbar from '@/src/components/MobileNavbar'
import { Viewport } from 'next'
import { inter, vazirmatn } from '@/src/lib/fonts'
import AuthProvider from '@/src/components/AuthProvider'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  return {
    title: 'Doogi',
    manifest: `/${lang}/manifest.json`,
    appleWebApp: {
      capable: true,
      statusBarStyle: 'default',
      title: 'Doogi',
    },
    icons: {
      icon: '/web-app-manifest-192x192.png',
      shortcut: '/web-app-manifest-192x192.png',
      apple: '/web-app-manifest-192x192.png',
    },
  }
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'fa' }]
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang: rawLang } = await params
  const lang = rawLang === 'en' ? ('en' as const) : ('fa' as const)
  const dict = await getDictionary(lang)

  return (
    <html lang={lang} dir={lang === 'fa' ? 'rtl' : 'ltr'}>
      <head>
        <link rel='manifest' href={`/${lang}/manifest.json`} />
        <meta name='theme-color' content='#000000' />
        <link rel='apple-touch-icon' href='/web-app-manifest-192x192.png' />
      </head>
      <body
        className={cn(inter.className, lang === 'fa' && vazirmatn.className)}
      >
        <ThemeProvider>
          <LanguageProvider dict={dict} lang={lang}>
            <AuthProvider>
              <PWAProvider>
                <div className='min-h-dvh flex flex-col max-w-7xl mx-auto relative'>
                  <Navbar />
                  <main className='flex-1 pb-16 md:pb-0'>{children}</main>
                  <Footer />
                  <MobileNavbar />
                </div>
                <ToastProvider />
              </PWAProvider>
            </AuthProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
