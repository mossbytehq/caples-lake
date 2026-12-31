import { units } from '../data/resort'
import { evaluate, formatDate, nightsOf, type Match, type Preference, type Stay } from '../lib/stay'
import { StayFields } from './StayFields'
import { Segmented } from './ui'

const plural = (n: number, one: string) => `${n} ${one}${n === 1 ? '' : 's'}`

export function StayFinder({ stay, patch, choose }: { stay: Stay; patch: (p: Partial<Stay>) => void; choose: (id: string) => void }) {
  const all = units.map((u) => evaluate(u, stay))
  const matches = all.filter((m) => m.status === 'match')
  const confirm = all.filter((m) => m.status === 'confirm')
  const no = all.filter((m) => m.status === 'no')
  const nights = nightsOf(stay).length
  const found = matches.length + confirm.length

  return (
    <section id="stay" className="band">
      <div className="wrap">
        <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-2">
          <h2>Find the cabin or room that fits</h2>
          <p className="max-w-[34rem] text-lg text-soft">
            Tell us who is coming and when. You will see what suits you and which rules apply. Live availability always comes from the resort's staff.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-12">
          <form className="self-start rounded-2xl bg-mist p-5 sm:p-6 lg:sticky lg:top-24" onSubmit={(e) => e.preventDefault()} aria-label="Stay finder">
            <div className="grid gap-5">
              <Segmented legend="Season" name="finder-season" value={stay.season} onChange={(season) => patch({ season })}
                options={[{ value: 'winter', label: 'Winter 26/27' }, { value: 'summer', label: 'Summer 27' }]} />
              <div className="grid grid-cols-1 gap-x-3 gap-y-5 min-[380px]:grid-cols-2"><StayFields id="finder" stay={stay} patch={patch} /></div>
              <Segmented<Preference> legend="I would like" name="finder-kind" value={stay.preference} onChange={(preference) => patch({ preference })}
                options={[{ value: 'any', label: 'Either' }, { value: 'cabin', label: 'Cabin' }, { value: 'room', label: 'Room' }]} />
            </div>
            <Policies stay={stay} patch={patch} />
          </form>

          <div className="min-w-0">
            <p role="status" className="border-b border-ink/20 pb-4 font-serif text-2xl leading-snug">
              {found === 0 ? 'Nothing fits as entered' : `${plural(found, 'option')} to ask about`}
              <span className="mt-1 block font-sans text-base text-soft">
                {plural(stay.guests, 'guest')}{stay.dogs > 0 && `, ${plural(stay.dogs, 'dog')}`}
                {nights > 0 ? `, ${formatDate(stay.checkIn)} to ${formatDate(stay.checkOut)} (${plural(nights, 'night')})` : ', dates not chosen yet'}
              </span>
            </p>
            {stay.guests > 6 && <Note>The largest cabins sleep 6. For a bigger group, ask the resort about booking several together.</Note>}
            {found === 0 && stay.guests <= 6 && <Note>Try fewer guests, a different type of stay, or the other season. The resort may also have ideas: 209-258-8888.</Note>}
            {matches.length > 0 && <Group title="Fits the published rules" items={matches} choose={choose} />}
            {confirm.length > 0 && <Group title="Possible, with a question for staff" items={confirm} choose={choose} />}
            {no.length > 0 && (
              <details className="mt-7">
                <summary className="min-h-11 py-2 font-semibold text-forest">Why {no.length} {no.length === 1 ? 'option is' : 'options are'} not shown</summary>
                <ul className="mt-2 grid gap-2 text-soft">
                  {no.map((m) => <li key={m.unit.id}><span className="font-semibold text-ink">{m.unit.name}.</span> {m.reasons[0]}</li>)}
                </ul>
              </details>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

const Note = ({ children }: { children: string }) => <p className="mt-5 rounded-lg bg-lake-pale p-4">{children}</p>

function Group({ title, items, choose }: { title: string; items: Match[]; choose: (id: string) => void }) {
  return (
    <div className="mt-7">
      <h3 className="!text-xl !font-medium text-forest">{title}</h3>
      <ul className="mt-2">
        {items.map(({ unit, reasons }) => (
          <li key={unit.id} className="rise grid gap-x-6 gap-y-3 border-b border-ink/15 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
            <div className="min-w-0">
              <p className="text-lg font-semibold">{unit.name}</p>
              <p className="text-soft">
                {unit.maxGuests === null ? 'Capacity not published' : `Up to ${unit.maxGuests} guests`}
                {unit.beds.length > 0 && `, ${unit.bedText}`}
                {unit.accessible && ', listed as accessible'}
              </p>
              {reasons.map((r) => <p key={r} className="mt-1.5 text-[0.98rem] text-pine">{r}</p>)}
            </div>
            <button type="button" className="btn min-h-11 justify-self-start border border-forest px-5 py-2 text-forest hover:bg-forest hover:text-snow" onClick={() => choose(unit.id)}>
              Request<span className="sr-only"> {unit.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Policies({ stay, patch }: { stay: Stay; patch: (p: Partial<Stay>) => void }) {
  const rules: string[] = []
  if (stay.preference !== 'room') {
    rules.push(stay.season === 'winter'
      ? 'Winter cabins: two nights, or three on holidays.'
      : 'Summer cabins: three nights off-season, five in July and August.')
    rules.push('Cabins: bring your own linens and towels.')
  }
  if (stay.preference !== 'cabin') rules.push('Lodge rooms: two nights, or three on holiday weekends. Linens included.')
  if (stay.dogs > 0) rules.push('Dogs: $25 per night each, in dog-friendly cabins only. Bring blankets as well as linens.')
  return (
    <div className="mt-6 border-t border-pine/35 pt-5">
      <p className="font-semibold">Rules for this stay</p>
      <ul className="mt-2 grid gap-1.5 text-[0.98rem]">{rules.map((r) => <li key={r}>{r}</li>)}</ul>
      <label className="mt-4 flex min-h-11 items-start gap-3 font-semibold">
        <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-forest" checked={stay.shortGap} onChange={(e) => patch({ shortGap: e.target.checked })} />
        <span>I could take a shorter gap between bookings</span>
      </label>
    </div>
  )
}
