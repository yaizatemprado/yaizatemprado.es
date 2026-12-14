'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import type { Dictionary } from '@/lib/i18n/types'
import { homePath } from '@/lib/seo'

type Props = {
  locale: string
  dict: Dictionary['nav']
}

const NAV_SECTIONS = ['about', 'expertise', 'services', 'contact'] as const

export default function Header({ locale, dict }: Props) {
  // Nothing is active until a section scrolls into view (the hero is not in the menu).
  const [activeHash, setActiveHash] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const observerRef = useRef<IntersectionObserver | null>(null)
  const pathname = usePathname() ?? ''
  // Hash links only mean something on the home page; elsewhere the active link is the page's section.
  const isHome = pathname.replace(/\/$/, '') === homePath(locale).replace(/\/$/, '')

  // The root layout is shared by both locales, so the <html lang> is set here
  // once the page is on the client. Static HTML ships lang="es" (the default).
  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  useEffect(() => {
    const hash = window.location.hash
    if (hash) setActiveHash(hash)

    const sections = NAV_SECTIONS.map((id) =>
      document.querySelector<HTMLElement>(`#${id}`)
    ).filter(Boolean) as HTMLElement[]

    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHash(`#${entry.target.id}`)
          }
        }
      },
      { rootMargin: '-20% 0px -60% 0px' }
    )

    sections.forEach((s) => observerRef.current?.observe(s))
    return () => observerRef.current?.disconnect()
  }, [])

  const navLinks = [
    // The Club goes first: it is what the site sells until the January edition starts.
    ...(dict.club ? [{ href: `/${locale}/clubpericia/`, label: dict.club }] : []),
    { href: `${homePath(locale)}#about`, label: dict.about },
    { href: `${homePath(locale)}#expertise`, label: dict.expertise },
    { href: `${homePath(locale)}#services`, label: dict.services },
    { href: `/${locale}/empresas`, label: dict.companies },
    { href: `/${locale}/recursos`, label: dict.resources },
    { href: `${homePath(locale)}#contact`, label: dict.contact },
  ]

  const linkClass = (href: string) => {
    // Program pages are reached from the services section, so they light up «Trabaja conmigo».
    const onProgram = pathname.startsWith(`/${locale}/programas`)
    const isActive = href.endsWith('#services') && onProgram
      ? true
      : href.includes('#') ? isHome && activeHash !== '' && href.endsWith(activeHash) : pathname.startsWith(href)
    return [
      'no-underline font-medium transition-colors duration-200 relative pb-1.5',
      isActive
        ? 'text-anchor after:absolute after:left-0 after:bottom-0 after:w-4 after:h-0.5 after:rounded-full after:bg-anchor'
        : 'text-slate hover:text-rose',
    ].join(' ')
  }

  return (
    <header className="relative flex items-center justify-between gap-6 mb-10">
      <Link
        href={homePath(locale)}
        className="font-serif text-2xl tracking-[0.08em] uppercase text-anchor no-underline"
      >
        Yaiza Temprado
      </Link>

      {/* Mobile menu button */}
      <button
        type="button"
        onClick={() => setMenuOpen(!menuOpen)}
        className="xl:hidden p-2 text-anchor"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
      >
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" aria-hidden="true">
          {menuOpen ? (
            <path d="M6.4 19 5 17.6l5.6-5.6L5 6.4 6.4 5l5.6 5.6L17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6Z" />
          ) : (
            <path d="M3 18h18v-2H3v2Zm0-5h18v-2H3v2Zm0-7v2h18V6H3Z" />
          )}
        </svg>
      </button>

      {/* Desktop nav */}
      <nav aria-label="Primary" className="hidden xl:flex items-center gap-7 whitespace-nowrap text-[0.9rem]">
        {navLinks.map(({ href, label }) => (
          <a key={href} href={href} className={linkClass(href)}>
            {label}
          </a>
        ))}
        <LanguageSwitcher locale={locale} />
      </nav>

      {/* Mobile nav */}
      {menuOpen && (
        <nav
          aria-label="Primary"
          className="absolute top-full mt-3 left-0 right-0 z-50 bg-cream border border-line rounded-2xl shadow-lg px-6 py-6 flex flex-col gap-5 text-[1rem] xl:hidden"
        >
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className={linkClass(href)}
            >
              {label}
            </a>
          ))}
          <LanguageSwitcher locale={locale} />
        </nav>
      )}
    </header>
  )
}

function LanguageSwitcher({ locale }: { locale: string }) {
  return (
    <div className="flex items-center gap-1.5 text-[0.82rem] font-semibold tracking-wide">
      {locale === 'es' ? (
        <span className="text-anchor">ES</span>
      ) : (
        <Link href="/" className="text-slate hover:text-rose transition-colors duration-200 no-underline">
          ES
        </Link>
      )}
      <span className="text-slate opacity-40" aria-hidden="true">|</span>
      {locale === 'en' ? (
        <span className="text-anchor">EN</span>
      ) : (
        <Link href="/en/" className="text-slate hover:text-rose transition-colors duration-200 no-underline">
          EN
        </Link>
      )}
    </div>
  )
}
