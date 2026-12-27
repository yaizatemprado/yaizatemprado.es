import type { Metadata } from 'next'
import { getDictionary } from '@/lib/i18n'
import { alternates, openGraph, SITE_URL } from '@/lib/seo'
import { club, SALES_OPEN } from '@/lib/clubpericia'
import JsonLd from '@/components/seo/JsonLd'
import CheckoutGate from '@/components/club/CheckoutGate'
import { Hero, Proof, Ctas } from '@/components/club/ClubSections'
import { Edition, Faq, Who } from '@/components/club/ClubDetails'
import { Modules } from '@/components/club/Modules'
import { ForWhom, Method, Problem } from '@/components/club/ClubMethod'
import { Closing, Guarantee, Includes } from '@/components/club/ClubOffer'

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

// Section order from the vault note proyectos/club-pericia/pagina-web-enero.md (22/12/2026): what is happening to her →
// the method → testimonials → the four weeks, folded → who it is for → who, in two lines → the offer and its guarantee → FAQ.
// A sales page, so no site menu and no footer links: the only way out is the button (Bloom, class 4, 26/12/2026).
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
    <main className="max-w-[1200px] mx-auto px-5 sm:px-6 pt-0 pb-10 sm:pt-6" id="main">
      <JsonLd data={[faq]} />

      {/* More air between sections (Yaiza, 27/11/2026: it read as one block of text). */}
      <article className="max-w-[1080px] mx-auto py-6 grid gap-24 sm:gap-28 font-sans">
        <Hero />
        <Edition />
        <Problem />
        <Method />
        <div className="grid gap-10">
          <Proof />
          <Ctas center big />
        </div>
        <Modules />
        <ForWhom />
        <Who />
        <div className="grid gap-6">
          <Includes />
          <Guarantee />
        </div>
        <Faq />
        <Closing />
      </article>

      {SALES_OPEN && <CheckoutGate />}
      <footer className="mt-24 py-8 border-t border-line text-center text-[0.85rem] text-slate">
        <p>© {new Date().getFullYear()} Yaiza Temprado. {dict.footer.rights}</p>
      </footer>
    </main>
  )
}
