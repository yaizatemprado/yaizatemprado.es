import type { Metadata } from 'next'
import { defaultLocale, locales } from '@/lib/i18n'
import HomePage, { homeMetadata } from '@/components/home/HomePage'
import { RootRedirect } from '@/components/layout/RootRedirect'

type Props = { params: { locale: string } }

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

// For /es/ this already declares / as the canonical: see homePath in lib/seo.
export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  return homeMetadata(locale)
}

export default function LocalePage({ params: { locale } }: Props) {
  if (locale !== defaultLocale) return <HomePage locale={locale} />

  // The Spanish home moved to the bare domain; old links to /es/ keep working.
  return (
    <>
      <RootRedirect to="/" keepQuery />
      <p style={{ padding: 16 }}>
        <a href="/">yaizatemprado.es</a>
      </p>
    </>
  )
}
