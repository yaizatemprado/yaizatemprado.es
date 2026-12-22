'use client'

import { useEffect, useRef, useState } from 'react'
import { BRAND } from '@/lib/clubpericia'

type Quote = { quote: string; who: string }

// Standard reviews carousel (Yaiza, 25/11, with a reference): initial in a circle, name and role, stars, the
// quote, and arrows and dots underneath. Two at a time on wide screens, one on phones. It is a native scroller
// (22/12/2026), so trackpad, touch, arrows and dots all move it, one review at a time.
// Endless (Yaiza, 22/12/2026): the list is drawn three times and it sits on the middle copy. Once it stops on
// another copy it moves, unseen, to the same review in the middle one.
export default function ProofCarousel({ items }: { items: Quote[] }) {
  const n = items.length
  const track = useRef<HTMLDivElement>(null)
  // Position among the 3n cards, and where a click is taking it (null when nothing is moving).
  const index = useRef(n)
  const target = useRef<number | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>()
  const [current, setCurrent] = useState(0)

  const cardWidth = () => track.current?.querySelector('figure')?.getBoundingClientRect().width ?? 0

  useEffect(() => {
    const el = track.current
    if (!el) return
    const place = () => {
      el.scrollLeft = index.current * cardWidth()
    }
    const settle = () => {
      target.current = null
      const middle = n + (index.current % n)
      if (middle === index.current) return
      index.current = middle
      place()
    }
    const onScroll = () => {
      const width = cardWidth()
      if (!width) return
      index.current = Math.round(el.scrollLeft / width)
      setCurrent(index.current % n)
      clearTimeout(timer.current)
      timer.current = setTimeout(settle, 140)
    }
    place()
    el.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', place)
    return () => {
      clearTimeout(timer.current)
      el.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', place)
    }
  }, [n])

  const move = (step: number) => {
    const el = track.current
    const width = cardWidth()
    if (!el || !width) return
    // A pending settle would cancel this move.
    clearTimeout(timer.current)
    let to = (target.current ?? index.current) + step
    // Fast clicking can reach the edge of the copies before it settles: step back one whole copy first.
    const shift = to > 3 * n - 2 ? -n : to < 0 ? n : 0
    if (shift) {
      el.scrollLeft += shift * width
      to += shift
    }
    target.current = to
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({ left: to * width, behavior: calm ? 'auto' : 'smooth' })
  }

  return (
    <div className="grid gap-4">
      <div
        ref={track}
        tabIndex={0}
        role="region"
        aria-label="Opiniones"
        className="overflow-x-auto snap-x snap-mandatory -mx-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex">
          {[...items, ...items, ...items].map((t, i) => {
            const [name, ...rest] = t.who.split(', ')
            return (
              <figure
                key={i}
                aria-hidden={i < n || i >= 2 * n || undefined}
                className="shrink-0 px-3 m-0 w-full md:w-1/2 snap-start"
                aria-roledescription="opinión"
              >
                <div className="grid gap-4 content-start h-full pb-6 border-b" style={{ borderColor: '#EADFD8' }}>
                  <figcaption className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="w-11 h-11 rounded-full grid place-items-center text-[1.1rem] font-extrabold shrink-0"
                      style={{ background: BRAND.night, color: BRAND.cream }}
                    >
                      {name.charAt(0)}
                    </span>
                    <span className="grid min-h-[2.6rem] content-center">
                      <span className="font-bold text-[0.98rem]" style={{ color: BRAND.night }}>{name}</span>
                      {rest.length > 0 && <span className="text-slate text-[0.85rem]">{rest.join(', ')}</span>}
                    </span>
                  </figcaption>
                  <p aria-label="5 estrellas" className="m-0 text-[1.15rem] tracking-[0.12em]" style={{ color: BRAND.terracotta }}>
                    ★★★★★
                  </p>
                  <blockquote className="m-0 text-[1rem] leading-[1.65]" style={{ color: BRAND.night }}>
                    {t.quote}
                  </blockquote>
                </div>
              </figure>
            )
          })}
        </div>
      </div>

      {n > 1 && (
        <div className="flex justify-center items-center gap-2">
          <Arrow label="Opinión anterior" onClick={() => move(-1)} d="M15 5 8 12l7 7" />
          {Array.from({ length: n }, (_, i) => (
            <button
              key={i}
              type="button"
              aria-current={i === current}
              aria-label={`Opinión ${i + 1}`}
              onClick={() => move(i - current)}
              className="grid place-items-center w-7 h-10"
            >
              <span className="w-2.5 h-2.5 rounded-full transition-colors duration-200" style={{ background: i === current ? BRAND.night : '#D9D0CA' }} />
            </button>
          ))}
          <Arrow label="Opinión siguiente" onClick={() => move(1)} d="m9 5 7 7-7 7" />
        </div>
      )}
    </div>
  )
}

function Arrow({ label, onClick, d }: { label: string; onClick: () => void; d: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid place-items-center w-10 h-10 rounded-full border transition-colors duration-200 hover:bg-white"
      style={{ borderColor: BRAND.night, color: BRAND.night }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={d} />
      </svg>
    </button>
  )
}
