import type { Metadata } from 'next'
import { Manrope, Playfair_Display } from 'next/font/google'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const UMAMI_WEBSITE_ID = '3f1f9313-115b-4451-8f0f-59509fb69bae'
const TRACK_CHECKOUT = `document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href*="club-pericia.circle.so/checkout"]');if(a&&window.umami){window.umami.track('quiero-entrar')}})`

export const metadata: Metadata = {
  metadataBase: new URL('https://yaizatemprado.es'),
  openGraph: {
    type: 'website',
    images: [
      {
        url: '/assets/pericia-og-19.png',
        width: 1200,
        height: 630,
        alt: 'Yaiza Temprado — Comunicación, influencia y liderazgo',
      },
    ],
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Default locale is Spanish. The Header swaps <html lang> on the client for /en.
  return (
    <html lang="es" className={`${manrope.variable} ${playfair.variable}`}>
      <head>
        {/* Many aggregators ask for /favicon.ico by name and read a 404 as "no icon". */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" href="/assets/favicon.png" />
        <link rel="apple-touch-icon" href="/assets/favicon.png" />
        {/* Umami Cloud (EU, no cookies, so no consent banner). Counts visits per page and reads the utm_ marks
            of the links ManyChat sends, one per Instagram piece. Account: hola@. */}
        <script defer src="https://cloud.umami.is/script.js" data-website-id={UMAMI_WEBSITE_ID} />
        {/* Any click on a link to the Circle checkout counts as the event «quiero-entrar». Done here, by
            delegation, so the buttons of the Club page need no attribute. */}
        <script dangerouslySetInnerHTML={{ __html: TRACK_CHECKOUT }} />
      </head>
      <body className="font-sans text-plum">{children}</body>
    </html>
  )
}
