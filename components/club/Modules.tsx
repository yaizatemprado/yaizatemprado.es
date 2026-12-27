import { club, BRAND } from '@/lib/clubpericia'
import { SectionTitle, line } from './ClubSections'

function Fold({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group border-t py-5" style={{ borderColor: line }}>
      <summary className="cursor-pointer list-none flex items-center justify-between gap-4">
        <h3 className="m-0 border-l-[3px] pl-3.5 text-[1.1rem] sm:text-[1.25rem] font-bold leading-[1.35]" style={{ borderColor: BRAND.terracotta, color: BRAND.night }}>{title}</h3>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={BRAND.terracotta} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 transition-transform duration-200 group-open:rotate-180">
          <path d="m5 9 7 7 7-7" />
        </svg>
      </summary>
      <div className="mt-4 grid gap-3 text-slate text-[0.98rem] leading-[1.7]">{children}</div>
    </details>
  )
}

// The four weeks as folded rows: day one, a row per module and the Monday sessions. Each module keeps its two labels,
// what you work on and what you build with AI (Yaiza, 8/12/2026, option B).
export function Modules() {
  return (
    <section className="grid gap-6">
      <SectionTitle>{club.modulesHeading}</SectionTitle>
      <p className="text-slate text-[0.98rem] sm:text-[1.02rem] leading-[1.7] m-0">{club.modulesIntro}</p>
      <div className="border-b" style={{ borderColor: line }}>
        <Fold title={club.dayOneHeading}>
          {club.dayOne.map((p) => <p key={p} className="m-0">{p}</p>)}
        </Fold>
        {club.modules.map((m) => (
          <Fold key={m.title} title={m.title}>
            <p className="m-0"><strong style={{ color: BRAND.night }}>{club.modulesWorkLabel}</strong> {m.work}</p>
            <p className="m-0"><strong style={{ color: BRAND.terracotta }}>{club.modulesAiLabel}</strong> {m.ai}</p>
          </Fold>
        ))}
        <Fold title={club.mondaysHeading}>
          {club.mondays.map((p) => <p key={p} className="m-0">{p}</p>)}
        </Fold>
      </div>
    </section>
  )
}
