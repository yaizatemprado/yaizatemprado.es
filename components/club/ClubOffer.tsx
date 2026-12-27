import { club, BRAND } from '@/lib/clubpericia'
import { Ctas, SectionTitle } from './ClubSections'

const faint = 'rgba(255, 248, 244, 0.18)'

// What the 287 € buys, with the value of each piece, on the night-blue panel the hero uses.
export function Includes() {
  return (
    <section className="grid gap-8 rounded-[20px] px-6 py-10 sm:px-12 sm:py-12" style={{ background: BRAND.night, color: BRAND.cream }}>
      <h2 className="m-0 font-sans font-extrabold text-[1.5rem] sm:text-[1.85rem] leading-[1.2] tracking-[-0.01em]">{club.includesHeading}</h2>
      <table className="w-full border-collapse text-left text-[0.98rem] sm:text-[1.02rem] leading-[1.55]">
        <thead>
          <tr>
            <th scope="col"><span className="sr-only">{club.includesHeading}</span></th>
            <th scope="col" className="pb-2 pl-4 text-right text-[0.72rem] font-extrabold tracking-[0.14em] uppercase opacity-80">{club.includesValueLabel}</th>
          </tr>
        </thead>
        <tbody>
          {club.includes.map((x) => (
            <tr key={x.name} className="border-t align-top" style={{ borderColor: faint }}>
              <th scope="row" className="py-4 font-normal">
                <strong className="block font-bold text-[1.08rem]">{x.name}</strong>
                <span className="block mt-1 opacity-80 text-[0.95rem]">{x.detail}</span>
              </th>
              <td className="py-4 pl-4 text-right whitespace-nowrap">{x.value}</td>
            </tr>
          ))}
          <tr className="border-t align-top" style={{ borderColor: BRAND.cream }}>
            <th scope="row" className="py-4 font-bold">Total</th>
            <td className="py-4 pl-4 text-right whitespace-nowrap font-bold">{club.includesTotal}</td>
          </tr>
        </tbody>
      </table>
      <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
        <div className="grid gap-2">
          <p className="m-0 font-extrabold text-[1.5rem] sm:text-[1.9rem] leading-[1.2]">{club.priceLine}</p>
          <p className="m-0 opacity-85">{club.priceNote} {club.accessNote}</p>
        </div>
        <Ctas toForm big />
      </div>
    </section>
  )
}

export function Guarantee() {
  const [first, promise] = club.guarantee
  return (
    <section className="grid gap-4 rounded-[20px] border-2 px-6 py-8 sm:px-12 sm:py-10" style={{ borderColor: BRAND.terracotta }}>
      <SectionTitle>{club.guaranteeHeading}</SectionTitle>
      <p className="m-0 text-slate text-[0.98rem] sm:text-[1.02rem] leading-[1.7]">{first}</p>
      <p className="m-0 font-bold text-[1.1rem] sm:text-[1.2rem] leading-[1.5]" style={{ color: BRAND.night }}>{promise}</p>
    </section>
  )
}

export function Closing() {
  return (
    <section className="grid gap-6 justify-items-center text-center">
      <p className="m-0 max-w-[620px] font-extrabold text-[1.35rem] sm:text-[1.6rem] leading-[1.3]" style={{ color: BRAND.night }}>{club.closing}</p>
      <Ctas center toForm big />
    </section>
  )
}
