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
const TRACK_CLICKS = `document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest||!window.umami)return;if(t.closest('a[href*="club-pericia.circle.so/checkout"]')&&!t.closest('dialog'))window.umami.track('quiero-entrar');if(t.closest('a[href*="cal.com/"]'))window.umami.track('reservar-llamada')})`
// Where the visit came from (utm_ marks, or else the previous site), kept until the tab closes: the Club's email step
// sends it to Kit, and `utm` carries the same marks to the Circle checkout link. First one wins.
const KEEP_ORIGIN = `try{if(!sessionStorage.getItem('origen')){var q=new URLSearchParams(location.search),u=new URLSearchParams();['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].forEach(function(k){if(q.get(k))u.set(k,q.get(k).slice(0,100))});var o=['utm_source','utm_medium','utm_content'].map(function(k){return q.get(k)}).filter(Boolean).join(' / ');if(!o&&document.referrer&&new URL(document.referrer).host!==location.host){o=new URL(document.referrer).host;u.set('utm_source',o);u.set('utm_medium','referral')}if(o){sessionStorage.setItem('origen',o.slice(0,200));sessionStorage.setItem('utm',u.toString())}}}catch(e){}`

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
        <script defer src="https://cloud.umami.is/script.js" data-website-id={UMAMI_WEBSITE_ID} data-domains="yaizatemprado.es" />
        {/* Any click on a link to the Circle checkout counts as the event «quiero-entrar», and any click on a Cal link as
            «reservar-llamada». Done here, by
            delegation, so the buttons of the Club page need no attribute. */}
        <script dangerouslySetInnerHTML={{ __html: TRACK_CLICKS }} />
        <script dangerouslySetInnerHTML={{ __html: KEEP_ORIGIN }} />
      </head>
      <body className="font-sans text-plum">{children}</body>
    </html>
  )
}
