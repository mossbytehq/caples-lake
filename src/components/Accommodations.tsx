import { useState } from 'react'
import { contact, discrepancies, seasons, units, type Bed, type Kind, type Season, type Unit } from '../data/resort'
import { Segmented } from './ui'

const size: Record<Bed, [number, number]> = { queen: [60, 80], double: [54, 75], single: [38, 75], futon: [54, 75] }
const cover: Record<Bed, string> = { queen: '#234637', double: '#406b7d', single: '#75573b', futon: '#8a8f7c' }

/** Beds drawn from above to relative scale, from the published bed list. */
function BedPlan({ unit }: { unit: Unit }) {
  if (!unit.beds.length) return <p className="px-6 text-center font-serif text-xl text-ink">Bed layout not published</p>
  const gap = 12
  const total = unit.beds.reduce((sum, b) => sum + size[b][0], 0) + gap * (unit.beds.length - 1)
  let x = (300 - total) / 2
  return (
    <svg viewBox="0 0 300 96" className="w-full max-w-md" role="img" aria-label={`Beds: ${unit.bedText}`}>
      {unit.beds.map((bed, i) => {
        const [bw, bh] = size[bed]
        const left = x
        x += bw + gap
        const pillows = bw > 45 ? 2 : 1
        const pw = (bw - 6 - (pillows - 1) * 3) / pillows
        return (
          <g key={i} transform={`translate(${left} 8)`}>
            <rect x="3" y="4" width={bw} height={bh} rx="3" fill="#75573b" opacity=".35" />
            <rect width={bw} height={bh} rx="3" fill="#fffdf6" />
            {bed === 'futon'
              ? <rect width={bw} height="11" rx="3" fill="#5c4530" />
              : Array.from({ length: pillows }, (_, p) => <rect key={p} x={3 + p * (pw + 3)} y="4" width={pw} height="13" rx="3.500" fill="#ebe3d2" stroke="#d3bd9e" strokeWidth=".8" />)}
            <path d={`M0 27h${bw}v${bh - 30}q0 3-3 3H3q-3 0-3-3z`} fill={cover[bed]} />
            <path d={`M0 27h${bw}v7H0z`} fill="#fffdf6" opacity=".28" />
          </g>
        )
      })}
    </svg>
  )
}

export function Accommodations({ season, setSeason, choose }: { season: Season; setSeason: (s: Season) => void; choose: (id: string) => void }) {
  const [kind, setKind] = useState<'all' | Kind>('all')
  const shown = units.filter((u) => kind === 'all' || u.kind === kind)
  return (
    <section id="accommodations" className="band bg-lake-pale" aria-labelledby="acc-title">
      <div className="wrap">
        <h2 id="acc-title" className="max-w-[18ch]">Eight cabins, six lodge rooms, one lake</h2>
        <div className="mt-7 grid gap-6 text-lg md:grid-cols-2 md:gap-12">
          <p><strong className="font-semibold">Cabins</strong> give you a kitchen and your own space. Every cabin but 6 has a full kitchen. In summer each has a gas barbecue and fire pit. Bring linens and towels.</p>
          <p><strong className="font-semibold">Lodge rooms</strong> come with linens and towels, a private bathroom across the hall, and coffee with a light continental breakfast in the lounge from 7:30 to 9:30 am.</p>
        </div>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:max-w-3xl">
          <Segmented legend="Show" name="acc-kind" value={kind} onChange={setKind} options={[{ value: 'all', label: 'All' }, { value: 'cabin', label: 'Cabins' }, { value: 'room', label: 'Lodge rooms' }]} />
          <Segmented legend="Rates and dates for" name="acc-season" value={season} onChange={setSeason} options={[{ value: 'winter', label: 'Winter 26/27' }, { value: 'summer', label: 'Summer 27' }]} />
        </div>

        <ul className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((u) => <Card key={u.id} unit={u} season={season} choose={choose} />)}
        </ul>

        <p className="mt-6 max-w-[62rem] text-[0.98rem]">
          Nightly rates come from the resort's {seasons[season].label} rate sheet, for {seasons[season].dates}. They exclude 14% hotel tax and a 3% processing fee. Staff confirm the final price. Bed drawings are illustrations made from the published bed list, not floor plans.{' '}
          <a className="link" href={contact.lodging} target="_blank" rel="noreferrer">See the official lodging page<span className="sr-only">, opens in a new tab</span></a>
        </p>

        <details className="mt-8 rounded-2xl bg-ivory p-5 sm:p-7">
          <summary className="font-serif text-2xl leading-tight text-forest">Details to confirm with the resort</summary>
          <p className="mt-3 max-w-[44rem]">While preparing this concept we found places where the official pages differ or leave something open. We show them here instead of guessing.</p>
          <dl className="mt-5 grid gap-x-12 gap-y-4 md:grid-cols-2">
            {discrepancies.map(([term, text]) => <div key={term} className="border-t border-ink/15 pt-3"><dt className="font-semibold">{term}</dt><dd className="text-soft">{text}</dd></div>)}
          </dl>
        </details>
      </div>
    </section>
  )
}

function Card({ unit: u, season, choose }: { unit: Unit; season: Season; choose: (id: string) => void }) {
  const wr = u.winterRates, sr = u.summerRates
  const off = season === 'winter' && u.winter !== 'listed'
  const rates: [string, number][] | null = season === 'winter'
    ? wr ? [['Mon to Thu', wr.weekday], ['Fri to Sun', wr.weekend], ['Holiday', wr.holiday]] : null
    : sr ? [['Mon to Thu', sr.weekday], ['Fri to Sun', sr.weekend], ['Jul 1 to Sep 6', sr.peak]] : null
  const when = u.kind === 'room'
    ? season === 'winter' ? 'Thursday to Sunday nights, Monday checkout' : 'Ask for summer opening days'
    : season === 'winter'
      ? u.winter === 'listed' ? 'Open seven days a week' : 'Not on the winter 2026/27 list'
      : 'Three nights, or five in July and August'
  const facts: [string, string][] = [
    ['Sleeps', u.maxGuests === null ? 'Ask the resort' : u.sheetMaxGuests ? `${u.sheetMaxGuests} to ${u.maxGuests} (confirm)` : `Up to ${u.maxGuests}`],
    ['Beds', u.bedText],
    ['Kitchen', u.kitchen],
    ['Linens', u.linens.replace('Linens and towels included', 'Included, with towels').replace('Bring linens and towels', 'Bring your own')],
    ['Dogs', u.dogs === 'yes' ? 'Welcome, $25 a night each' : u.dogs === 'no' ? 'Not listed as dog-friendly' : 'Confirm with staff'],
    [season === 'winter' ? 'Winter' : 'Summer', when],
  ]
  return (
    <li className="flex min-w-0 flex-col overflow-hidden rounded-2xl bg-white">
      <div className="planks grid h-40 place-items-center px-5"><BedPlan unit={u} /></div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3>{u.name}</h3>
        {(u.accessible || u.dogs === 'yes' || off) && (
          <ul className="mt-2.5 flex flex-wrap gap-2 text-sm font-semibold">
            {u.accessible && <li className="rounded bg-lake px-2.5 py-1 text-white">Listed as handicap accessible</li>}
            {u.dogs === 'yes' && <li className="rounded bg-forest px-2.5 py-1 text-ivory">Dog-friendly</li>}
            {off && <li className="rounded bg-sand px-2.5 py-1 text-ink">Not on winter list</li>}
          </ul>
        )}
        <dl className="mt-4 grid grid-cols-[4.6rem_minmax(0,1fr)] gap-x-3 gap-y-1.5 text-[0.98rem]">
          {facts.map(([k, v]) => <div key={k} className="contents"><dt className="text-soft">{k}</dt><dd>{v}</dd></div>)}
        </dl>
        {u.flags.map((f) => <p key={f} className="mt-3 text-[0.95rem] leading-snug text-timber">{f}</p>)}
        <div className="mt-auto pt-5">
          {rates ? (
            <dl className="grid grid-cols-3 border-t border-ink/15 pt-4">
              {rates.map(([k, v]) => <div key={k} className="flex flex-col-reverse justify-end"><dt className="text-sm leading-tight text-soft">{k}</dt><dd className="font-serif text-[1.65rem] leading-tight tabular-nums">${v}</dd></div>)}
            </dl>
          ) : <p className="border-t border-ink/15 pt-4 font-serif text-[1.65rem] leading-tight">Request current rate</p>}
          {season === 'summer' && sr && <p className="mt-1.5 text-sm text-soft">Weekly rate ${sr.weekly.toLocaleString('en-US')}</p>}
          <button type="button" onClick={() => choose(u.id)} className="btn btn-forest mt-4 w-full">Request<span className="sr-only"> {u.name}</span></button>
        </div>
      </div>
    </li>
  )
}
