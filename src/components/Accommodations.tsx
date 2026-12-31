import { useState } from 'react'
import { contact, discrepancies, seasons, units, type Bed, type Kind, type Season, type Unit } from '../data/resort'
import type { Stay } from '../lib/stay'
import { SeasonPicker } from './SeasonPicker'
import { Disclosure, Segmented } from './ui'

const size: Record<Bed, [number, number]> = { queen: [60, 80], double: [54, 75], single: [38, 75], futon: [54, 75] }
const cover: Record<Bed, string> = { queen: '#346936', double: '#509ef4', single: '#648b6b', futon: '#a9b5a8' }

/** Beds drawn from above to relative scale, from the published bed list. */
function BedPlan({ unit }: { unit: Unit }) {
  if (!unit.beds.length) return <p className="px-6 text-center font-serif text-xl text-ink">Bed layout not published</p>
  const gap = 12
  const total = unit.beds.reduce((sum, b) => sum + size[b][0], 0) + gap * (unit.beds.length - 1)
  let x = (320 - total) / 2
  return (
    <svg viewBox="0 0 320 96" className="h-24 max-w-full" role="img" aria-label={`Beds: ${unit.bedText}`}>
      {unit.beds.map((bed, i) => {
        const [bw, bh] = size[bed]
        const left = x
        x += bw + gap
        const pillows = bw > 45 ? 2 : 1
        const pw = (bw - 6 - (pillows - 1) * 3) / pillows
        return (
          <g key={i} transform={`translate(${left} 8)`}>
            <rect x="3" y="4" width={bw} height={bh} rx="3" fill="#1a5ca8" opacity=".3" />
            <rect width={bw} height={bh} rx="3" fill="#fefefe" />
            {bed === 'futon'
              ? <rect width={bw} height="11" rx="3" fill="#4b574a" />
              : Array.from({ length: pillows }, (_, p) => <rect key={p} x={3 + p * (pw + 3)} y="4" width={pw} height="13" rx="3.500" fill="#e9e8e9" stroke="#c4c8c4" strokeWidth=".8" />)}
            <path d={`M0 27h${bw}v${bh - 30}q0 3-3 3H3q-3 0-3-3z`} fill={cover[bed]} />
            <path d={`M0 27h${bw}v7H0z`} fill="#fefefe" opacity=".28" />
          </g>
        )
      })}
    </svg>
  )
}

export function Accommodations({ stay, patch, choose }: { stay: Stay; patch: (p: Partial<Stay>) => void; choose: (id: string) => void }) {
  const season = stay.season
  const [kind, setKind] = useState<'all' | Kind>('all')
  const shown = units.filter((u) => kind === 'all' || u.kind === kind)
  return (
    <section id="accommodations" className="band bg-lake-pale" aria-labelledby="acc-title">
      <div className="wrap">
        <h2 id="acc-title" className="max-w-[18ch]">Eight cabins, six lodge rooms, one lake</h2>
        <div className="mt-7 grid gap-6 text-lg md:grid-cols-2 md:gap-12">
          <p><strong className="font-semibold">Cabins</strong> give you a kitchen and your own space. Bring linens and towels.</p>
          <p><strong className="font-semibold">Lodge rooms</strong> include linens, towels and a light continental breakfast in the lounge.</p>
        </div>
        <div className="mt-9 grid items-start gap-4 sm:grid-cols-2 lg:max-w-3xl">
          <Segmented legend="Show" name="acc-kind" value={kind} onChange={setKind} options={[{ value: 'all', label: 'All' }, { value: 'cabin', label: 'Cabins' }, { value: 'room', label: 'Lodge rooms' }]} />
          <SeasonPicker name="acc-season" legend="Rates and dates for" labels={{ winter: 'Winter 26/27', summer: 'Summer 27' }} stay={stay} patch={patch} />
        </div>

        <ul className="mt-8 grid items-start gap-5 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((u) => <Card key={u.id} unit={u} season={season} choose={choose} />)}
        </ul>

        <p className="mt-6 max-w-[62rem] text-[0.98rem]">
          Published {seasons[season].label} rates, before 14% hotel tax and a 3% processing fee. Staff confirm the final price.{' '}
          <a className="link" href={contact.lodging} target="_blank" rel="noreferrer">See the official lodging page<span className="sr-only">, opens in a new tab</span></a>
        </p>

        <Disclosure className="mt-6 rounded-2xl bg-snow px-5 py-4 sm:px-7" summaryClass="font-serif text-2xl leading-tight text-forest" summary="Details to confirm with the resort">
          <p className="mt-3 max-w-[44rem]">While preparing this concept we found places where the official pages differ or leave something open. We show them here instead of guessing.</p>
          <dl className="mt-5 grid gap-x-12 gap-y-4 pb-3 md:grid-cols-2">
            {discrepancies.map(([term, text]) => <div key={term} className="border-t border-ink/15 pt-3"><dt className="font-semibold">{term}</dt><dd className="text-soft">{text}</dd></div>)}
          </dl>
          <p className="border-t border-ink/15 pb-3 pt-3 text-soft">Rates cover {seasons[season].dates}. Bed drawings are illustrations made from the published bed list, not floor plans.</p>
        </Disclosure>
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
      ? u.winter === 'listed' ? 'Seven days a week' : 'Not on the winter 2026/27 list'
      : 'Three nights, or five in July and August'
  const prices = rates?.map(([, price]) => price)
  const guests = u.maxGuests === null ? 'Ask about capacity' : u.sheetMaxGuests ? `${u.sheetMaxGuests} to ${u.maxGuests} guests, to confirm` : `Up to ${u.maxGuests} guests`
  const details: [string, string][] = [
    ['Kitchen', u.kitchen],
    ['Linens', u.kind === 'room' ? 'Included, with towels' : 'Bring your own, with towels'],
    ['Dogs', u.dogs === 'yes' ? '$25 a night each. Bring blankets too' : u.dogs === 'no' ? 'Not listed as dog-friendly' : 'Confirm with staff'],
    ['Minimum', u.kind === 'cabin' && season === 'summer' ? 'Three nights, or five in July and August' : 'Two nights, or three on holidays'],
    ...(u.kind === 'cabin' && season === 'summer' ? [['Outside', 'Gas barbecue and fire pit'] as [string, string]] : [['Open', when] as [string, string]]),
  ]
  return (
    <li className="rise min-w-0 overflow-hidden rounded-2xl bg-white transition-shadow duration-300 hover:shadow-[0_18px_40px_-18px_rgb(28_58_23/0.45)]">
      <div className="planks grid h-28 place-items-center px-5"><BedPlan unit={u} /></div>
      <div className="p-5 sm:px-6">
        <h3>{u.name}</h3>
        <p className="mt-2 leading-snug">{guests}<br />{u.beds.length ? u.bedText : 'Beds not published'}</p>
        <ul className="mt-3 flex min-h-7 flex-wrap gap-2 text-sm font-semibold">
          {u.accessible && <li className="rounded bg-lake-deep px-2.5 py-1 text-white">Listed as handicap accessible</li>}
          {u.dogs === 'yes' && <li className="rounded bg-forest px-2.5 py-1 text-snow">Dog-friendly</li>}
          <li className="rounded bg-mist px-2.5 py-1 text-ink">{u.kind === 'room' ? 'Linens included' : u.id === 'cabin-6' ? 'Kitchenette' : 'Full kitchen'}</li>
          {off && <li className="rounded bg-mist px-2.5 py-1 text-ink">Not on winter list</li>}
        </ul>
        <div className="mt-4 flex items-center justify-between gap-3">
          <p key={season} className="swap leading-tight">
            {prices ? <><span className="font-serif text-[1.65rem] tabular-nums">${Math.min(...prices)} to ${Math.max(...prices)}</span><span className="block text-sm text-soft">a night</span></>
              : <span className="font-serif text-[1.35rem]">Request current rate</span>}
          </p>
          <button type="button" onClick={() => choose(u.id)} className="btn btn-forest min-h-11 shrink-0 px-5 py-2">Request<span className="sr-only"> {u.name}</span></button>
        </div>
        <Disclosure className="mt-4 border-t border-ink/15 pt-1.5" summary={<>Rates and rules<span className="sr-only"> for {u.name}</span></>}>
          {rates && (
            <dl className="mt-2 grid grid-cols-3 gap-2">
              {rates.map(([k, v]) => <div key={k} className="flex flex-col-reverse justify-end"><dt className="text-sm leading-tight text-soft">{k}</dt><dd className="font-semibold tabular-nums">${v}</dd></div>)}
            </dl>
          )}
          {season === 'summer' && sr && <p className="mt-1.5 text-sm text-soft">Weekly rate ${sr.weekly.toLocaleString('en-US')}</p>}
          <dl className="mt-4 grid grid-cols-[4.8rem_minmax(0,1fr)] gap-x-3 gap-y-1.5 text-[0.98rem]">
            {details.map(([k, v]) => <div key={k} className="contents"><dt className="text-soft">{k}</dt><dd>{v}</dd></div>)}
          </dl>
          {u.flags.map((f) => <p key={f} className="mt-3 rounded-lg bg-lake-pale p-3 text-[0.95rem] leading-snug">{f}</p>)}
        </Disclosure>
      </div>
    </li>
  )
}
