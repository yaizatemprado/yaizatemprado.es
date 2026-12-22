import { club, BRAND } from '@/lib/clubpericia'
import { Row, SectionTitle, line } from './ClubSections'

const text = 'text-slate text-[0.98rem] sm:text-[1.02rem] leading-[1.7] m-0'

// What is happening to her, with «Pero no eres tú.» standing on its own line.
export function Problem() {
  const [before, turn, after] = club.problem
  return (
    <section className="grid gap-6 max-w-[760px]">
      <SectionTitle>{club.problemHeading}</SectionTitle>
      <p className={text}>{before}</p>
      <p className="m-0 font-extrabold text-[1.5rem] sm:text-[1.85rem] leading-[1.2]" style={{ color: BRAND.terracotta }}>{turn}</p>
      <p className={text}>{after}</p>
    </section>
  )
}

export function Method() {
  return (
    <section className="grid gap-8">
      <SectionTitle>{club.methodHeading}</SectionTitle>
      <ol className="grid gap-8 md:grid-cols-3 md:gap-10 list-none m-0 p-0">
        {club.method.map((s, i) => (
          <li key={s.title} className="grid gap-3 content-start border-t-[3px] pt-5" style={{ borderColor: BRAND.terracotta }}>
            <span aria-hidden="true" className="font-extrabold text-[2rem] leading-none" style={{ color: BRAND.terracotta }}>{i + 1}</span>
            <h3 className="m-0 font-bold text-[1.15rem] sm:text-[1.25rem] leading-[1.35]" style={{ color: BRAND.night }}>{s.title}</h3>
            <p className={text}>{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

// A titled block with its paragraphs on the right, same two columns as the modules.
function TextBlock({ title, paragraphs, children }: { title: string; paragraphs: string[]; children?: React.ReactNode }) {
  return (
    <section className="grid gap-5 md:grid-cols-[minmax(0,340px)_minmax(0,1fr)] md:gap-12">
      <SectionTitle>{title}</SectionTitle>
      <div className="grid gap-4 content-start">
        {paragraphs.map((p) => <p key={p} className={text}>{p}</p>)}
        {children}
      </div>
    </section>
  )
}

export function DayOne() {
  return <TextBlock title={club.dayOneHeading} paragraphs={club.dayOne} />
}

export function Mondays() {
  return <TextBlock title={club.mondaysHeading} paragraphs={club.mondays} />
}

export function ForWhom() {
  return (
    <TextBlock title={club.forWhomHeading} paragraphs={club.forWhom}>
      <figure className="m-0 my-2 border-l-[3px] pl-5" style={{ borderColor: BRAND.terracotta }}>
        <blockquote className="m-0 font-semibold text-[1.1rem] leading-[1.5]" style={{ color: BRAND.night }}>«{club.forWhomQuote.quote}»</blockquote>
        <figcaption className="mt-2 text-slate text-[0.9rem]">{club.forWhomQuote.who}</figcaption>
      </figure>
      <p className={text}>{club.notForWhom}</p>
    </TextBlock>
  )
}

export function Dates() {
  return (
    <section className="grid gap-6">
      <SectionTitle>{club.datesHeading}</SectionTitle>
      <div className="border-b" style={{ borderColor: line }}>
        {club.dates.map((d) => <Row key={d.date} title={d.date}>{d.body}</Row>)}
      </div>
      <p className={text}>{club.datesNote}</p>
    </section>
  )
}
