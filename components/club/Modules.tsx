import { club, BRAND } from '@/lib/clubpericia'
import { Row, SectionTitle, line } from './ClubSections'

// One row per week: the title on the left, and on the right what you work on (leadership) and what you
// build with AI, each with its own label so the two read apart (Yaiza, 8/12/2026, option B).
export function Modules() {
  return (
    <section className="grid gap-6">
      <SectionTitle>{club.modulesHeading}</SectionTitle>
      <p className="text-slate text-[0.98rem] sm:text-[1.02rem] leading-[1.7] max-w-[760px] m-0">{club.modulesIntro}</p>
      <div className="border-b" style={{ borderColor: line }}>
        {club.modules.map((m) => (
          <Row key={m.title} title={m.title}>
            <p className="m-0">
              <strong style={{ color: BRAND.night }}>{club.modulesWorkLabel}</strong> {m.work}
            </p>
            <p className="m-0 mt-3">
              <strong style={{ color: BRAND.terracotta }}>{club.modulesAiLabel}</strong> {m.ai}
            </p>
          </Row>
        ))}
      </div>
    </section>
  )
}
