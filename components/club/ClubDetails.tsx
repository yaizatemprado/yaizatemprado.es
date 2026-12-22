import { club, BRAND, SALES_OPEN } from '@/lib/clubpericia'
import { Ctas, SectionTitle, line } from './ClubSections'

// Right under the hero (Yaiza, 25/11; back in its own box on 8/12/2026, the hero video got cut when it went inside): the facts someone checks before buying, in one row between lines. The button lives in the hero; here only the waitlist form when sales are closed.
export function Edition() {
  return (
    <section id="lista" className="grid gap-5 scroll-mt-24">
      <p className="text-[0.78rem] font-extrabold tracking-[0.22em] uppercase" style={{ color: BRAND.terracotta }}>
        {club.editionHeading}
      </p>
      <div className="grid gap-6 border-y py-6" style={{ borderColor: line }}>
        <dl className="flex flex-col gap-5 sm:flex-row sm:justify-between sm:gap-10 m-0">
          {club.editionFacts.map((f) => (
            <div key={f.label} className="grid gap-1 content-start">
              <dt className="text-[0.72rem] font-extrabold tracking-[0.14em] uppercase" style={{ color: BRAND.terracotta }}>{f.label}</dt>
              <dd className="m-0 text-[0.96rem] font-semibold leading-[1.45]" style={{ color: BRAND.night }}>{f.value}</dd>
            </div>
          ))}
        </dl>
        {!SALES_OPEN && <Ctas />}
      </div>
    </section>
  )
}

// «¿Quién lo imparte?» as its own block with a photo (8/12/2026); it used to be the first FAQ.
export function Who() {
  // The photo is as tall as the text next to it (Yaiza, 8/12/2026): on desktop it stretches to the text's height and
  // crops from the top; on mobile it is a small portrait above the text.
  return (
    <section className="grid gap-8 md:grid-cols-[minmax(0,220px)_minmax(0,1fr)] md:gap-12 md:items-stretch">
      {/* Absolute on desktop so the photo takes the text's height instead of pushing it. */}
      <div className="relative w-full max-w-[200px] md:max-w-none aspect-[2/3] md:aspect-auto">
        <img
          src="/assets/yaiza-29.webp"
          alt="Yaiza Temprado"
          width={800}
          height={1200}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-top rounded-[20px]"
        />
      </div>
      <div className="grid gap-4 content-center">
        <SectionTitle>{club.whoHeading}</SectionTitle>
        <div className="grid gap-4">
          {club.who.map((p) => (
            <p key={p} className="text-slate text-[0.98rem] sm:text-[1.02rem] leading-[1.7] m-0">{p}</p>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Faq() {
  return (
    <section className="grid gap-6 md:grid-cols-[minmax(0,340px)_minmax(0,1fr)] md:gap-12">
      <SectionTitle>{club.faqHeading}</SectionTitle>
      <div className="border-b" style={{ borderColor: line }}>
        {club.faq.map((f) => (
          <details key={f.q} open className="group border-t py-4" style={{ borderColor: line }}>
            <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-bold text-[0.98rem]" style={{ color: BRAND.night }}>
              {f.q}
              {/* Chevron: up when open (click folds it), down when closed. */}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={BRAND.terracotta} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 transition-transform duration-200 group-open:rotate-180">
                <path d="m5 9 7 7 7-7" />
              </svg>
            </summary>
            <p className="mt-2 text-slate text-[0.95rem] leading-[1.65] pr-8">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
