import type { Metadata } from 'next'
import { getDictionary } from '@/lib/i18n'
import { alternates, openGraph, SITE_URL } from '@/lib/seo'
import { club } from '@/lib/clubpericia'
import JsonLd from '@/components/seo/JsonLd'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { Hero, Proof, Ctas } from '@/components/club/ClubSections'
import { Edition, Faq, Who } from '@/components/club/ClubDetails'
import { Modules } from '@/components/club/Modules'

type Props = { params: { locale: string } }

// Spanish only: the club runs in Spanish, so no /en/ copy and no English hreflang.
export async function generateStaticParams() {
  return [{ locale: 'es' }]
}

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  return {
    title: club.title,
    description: club.description,
    alternates: alternates(locale, 'clubpericia', ['es']),
    openGraph: openGraph(locale, club.title, club.description, 'clubpericia', {
      src: '/assets/club-pericia-og-29.png',
      width: 1200,
      height: 630,
    }),
  }
}

// Section order borrowed from the Maven course pages Yaiza uses as reference:
// restructured by Yaiza on 8/12/2026: hero → edition strip (dates, price, button) → modules (with the format in one line) →
// testimonials → who → FAQ. Out: «¿Te suena?», «Qué cambia en cuatro semanas» and «Cómo funciona» as a block.
export default async function ClubPericiaPage({ params: { locale } }: Props) {
  const dict = await getDictionary(locale)

  // FAQ schema has to match what a reader sees: same questions, same answers.
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'es-ES',
    url: `${SITE_URL}/es/clubpericia/`,
    mainEntity: club.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <main className="max-w-[1200px] mx-auto px-5 sm:px-6 pt-20 pb-20 sm:pt-24 sm:pb-[120px]" id="main">
      <JsonLd data={[faq]} />
      <Header locale={locale} dict={dict.nav} />

      {/* More air between sections (Yaiza, 27/11/2026: it read as one block of text), and a button with its own
          playful text after the testimonials and after «Cómo funciona». None after the FAQ. */}
      <article className="max-w-[1080px] mx-auto py-6 grid gap-24 sm:gap-28 font-sans">
        <Hero />
        <Edition />
        <Modules />
        <div className="grid gap-10">
          <Proof />
          <Ctas center label={club.ctaAfterProof} />
        </div>
        <Who />
        <div className="grid gap-10">
          <Faq />
          <Ctas center label={club.ctaAfterHow} />
        </div>
      </article>

      <Footer dict={dict.footer} nav={dict.nav} locale={locale} />
    </main>
  )
}
