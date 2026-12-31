import { seasons, type Kind, type Season, type Unit } from '../data/resort'

export type Preference = 'any' | Kind

export interface Stay {
  season: Season
  checkIn: string
  checkOut: string
  guests: number
  dogs: number
  preference: Preference
  unitId: string
  shortGap: boolean
  notes: string
}

const DAY = 86_400_000
const toMs = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  return Date.UTC(y, m - 1, d)
}
export const addDays = (iso: string, n: number) => new Date(toMs(iso) + n * DAY).toISOString().slice(0, 10)
export const weekday = (iso: string) => new Date(toMs(iso)).getUTCDay()

export function today(now = new Date()) {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}`
}

export function formatDate(iso: string) {
  return new Date(toMs(iso)).toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  })
}

/** Each night slept, named by the date it starts on. */
export function nightsOf(stay: Pick<Stay, 'checkIn' | 'checkOut'>): string[] {
  if (!stay.checkIn || !stay.checkOut) return []
  const count = Math.round((toMs(stay.checkOut) - toMs(stay.checkIn)) / DAY)
  return Array.from({ length: Math.max(0, Math.min(count, 366)) }, (_, i) => addDays(stay.checkIn, i))
}

export function seasonOf(iso: string): Season | null {
  if (!iso) return null
  for (const key of ['winter', 'summer'] as const) {
    if (iso >= seasons[key].start && iso <= seasons[key].end) return key
  }
  return null
}

// The resort does not publish which dates count as holidays, so these only
// trigger a "may apply" note. They never decide a match.
const likelyHolidays: [string, string, string][] = [
  ['2026-12-26', '2027-01-03', 'New Year'],
  ['2027-01-15', '2027-01-18', 'Martin Luther King Jr. weekend'],
  ['2027-02-12', '2027-02-15', "Presidents' Day weekend"],
  ['2027-05-28', '2027-05-31', 'Memorial Day weekend'],
  ['2027-07-02', '2027-07-05', 'Independence Day'],
  ['2027-09-03', '2027-09-06', 'Labor Day weekend'],
  ['2027-10-08', '2027-10-10', 'the October holiday weekend'],
]
export const likelyHoliday = (nights: string[]) =>
  likelyHolidays.find(([a, b]) => nights.some((n) => n >= a && n < b))?.[2] ?? null

export function minimumNights(kind: Kind, season: Season, nights: string[]): number {
  if (kind === 'cabin' && season === 'summer') {
    return nights.some((n) => n.slice(5, 7) === '07' || n.slice(5, 7) === '08') ? 5 : 3
  }
  return 2
}

/** Things staff would need to confirm about these dates, for this kind of stay. */
export function dateConcerns(kind: Kind, stay: Stay): string[] {
  const nights = nightsOf(stay)
  if (!nights.length) return []
  const out: string[] = []
  if (nights.some((n) => seasonOf(n) !== stay.season)) {
    out.push('Some nights fall outside the published season dates.')
  }
  const min = minimumNights(kind, stay.season, nights)
  const holiday = likelyHoliday(nights)
  if (nights.length < min) {
    out.push(`Usually a ${min}-night minimum for these dates. Shorter gaps do come up, so it is worth asking.`)
  } else if (holiday && nights.length < 3) {
    out.push(`Your dates touch ${holiday}. A 3-night holiday minimum may apply.`)
  }
  if (kind === 'room' && stay.season === 'winter') {
    const midweek = nights.filter((n) => [1, 2, 3].includes(weekday(n)))
    if (midweek.some((n) => n < '2026-12-28' || n > '2027-01-03')) {
      out.push('Lodge rooms normally open Thursday to Sunday nights, with Monday checkout.')
    } else if (midweek.length) {
      out.push('The rate sheet opens lodge rooms all week around December 29. Confirm your nights.')
    }
  }
  if (kind === 'cabin' && min === 3 && nights.length < 5 && nights.some((n) => n >= '2027-09-01' && n <= '2027-09-06')) {
    out.push('Peak pricing runs to September 6. Ask whether the 5-night minimum does too.')
  }
  return out
}

export interface Match {
  unit: Unit
  status: 'match' | 'confirm' | 'no'
  reasons: string[]
}

export function evaluate(unit: Unit, stay: Stay): Match {
  const no = (reason: string): Match => ({ unit, status: 'no', reasons: [reason] })
  if (stay.preference !== 'any' && stay.preference !== unit.kind) {
    return no(`You asked for ${stay.preference === 'cabin' ? 'a cabin' : 'a lodge room'}.`)
  }
  if (stay.season === 'winter' && unit.winter === 'not-listed') return no('Not on the winter 2026/27 list.')
  if (unit.maxGuests !== null && stay.guests > unit.maxGuests) return no(`Sleeps up to ${unit.maxGuests}.`)
  if (stay.dogs > 0 && unit.dogs === 'no') return no('Not a dog-friendly option.')

  const reasons: string[] = []
  if (stay.season === 'winter' && unit.winter === 'conflict') {
    reasons.push('Not on the winter cabin list, but the winter rate sheet prices it.')
  }
  if (unit.maxGuests === null) reasons.push('Capacity is not published.')
  if (unit.sheetMaxGuests && stay.guests > unit.sheetMaxGuests) {
    reasons.push(`The rate sheets list ${unit.sheetMaxGuests} guests, the lodging page ${unit.maxGuests}.`)
  }
  if (stay.dogs > 0 && unit.dogs === 'unclear') reasons.push('Official lists disagree on whether dogs can stay here.')
  reasons.push(...dateConcerns(unit.kind, stay))
  return { unit, status: reasons.length ? 'confirm' : 'match', reasons }
}

/** True when the chosen check-in belongs to the other season, so the season cannot simply switch. */
export function datesHoldSeason(stay: Stay, wanted: Season): boolean {
  const actual = seasonOf(stay.checkIn)
  return actual !== null && actual !== wanted
}

/** Keep dates and season in step. Dates win: they are only ever cleared when the guest asks. */
export function patchStay(stay: Stay, patch: Partial<Stay>): Stay {
  const next = { ...stay, ...patch }
  if (patch.checkIn) {
    if (!next.checkOut || next.checkOut <= next.checkIn) next.checkOut = addDays(next.checkIn, 2)
    next.season = seasonOf(next.checkIn) ?? next.season
  } else if (patch.checkOut && next.checkIn && next.checkOut <= next.checkIn) {
    next.checkOut = addDays(next.checkIn, 1)
  }
  if (patch.season && datesHoldSeason(next, patch.season)) next.season = stay.season
  return next
}
