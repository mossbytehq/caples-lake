import { describe, expect, it } from 'vitest'
import { units } from '../data/resort'
import { datesHoldSeason, dateConcerns, evaluate, minimumNights, nightsOf, patchStay, seasonOf, today, type Stay } from './stay'

const base: Stay = { season: 'winter', checkIn: '', checkOut: '', guests: 2, dogs: 0, preference: 'any', unitId: '', shortGap: false, notes: '' }
const ids = (stay: Stay, status: string) => units.map((u) => evaluate(u, stay)).filter((m) => m.status === status).map((m) => m.unit.id)

describe('dates', () => {
  it('counts nights across a daylight-saving change', () => {
    expect(nightsOf({ checkIn: '2027-03-12', checkOut: '2027-03-16' })).toHaveLength(4)
  })
  it('uses the local calendar day', () => expect(today(new Date(2026, 11, 31, 23, 59))).toBe('2026-12-31'))
  it('knows the published seasons', () => {
    expect(seasonOf('2027-04-11')).toBe('winter')
    expect(seasonOf('2027-04-12')).toBeNull()
    expect(seasonOf('2027-05-27')).toBe('summer')
  })
})

describe('minimum stays', () => {
  it('follows the official rules', () => {
    expect(minimumNights('cabin', 'winter', ['2027-02-02'])).toBe(2)
    expect(minimumNights('cabin', 'summer', ['2027-06-10'])).toBe(3)
    expect(minimumNights('cabin', 'summer', ['2027-06-30', '2027-07-01'])).toBe(5)
    expect(minimumNights('room', 'summer', ['2027-07-10'])).toBe(2)
  })
  it('asks about a short stay and never rejects it', () => {
    const m = evaluate(units[0], { ...base, checkIn: '2027-02-02', checkOut: '2027-02-03' })
    expect(m.status).toBe('confirm')
    expect(m.reasons[0]).toContain('2-night minimum')
  })
  it('notes a likely holiday', () => {
    expect(dateConcerns('cabin', { ...base, checkIn: '2027-02-12', checkOut: '2027-02-14' })[0]).toContain('3-night holiday')
    expect(dateConcerns('cabin', { ...base, checkIn: '2027-02-12', checkOut: '2027-02-15' })).toEqual([])
  })
})

describe('lodge room days', () => {
  const room = (checkIn: string, checkOut: string) => dateConcerns('room', { ...base, checkIn, checkOut })
  it('accepts Thursday to Monday checkout', () => expect(room('2027-02-04', '2027-02-08')).toEqual([]))
  it('flags a Monday night', () => expect(room('2027-02-05', '2027-02-09')[0]).toContain('Thursday to Sunday'))
  it('flags New Year week as unconfirmed', () => expect(room('2026-12-28', '2026-12-31')[0]).toContain('December 29'))
})

describe('matching', () => {
  it('offers dogs only the listed cabins in winter', () => {
    expect(ids({ ...base, dogs: 1 }, 'match')).toEqual(['cabin-4', 'cabin-9'])
    expect(ids({ ...base, dogs: 1 }, 'confirm')).toEqual(['cabin-7'])
  })
  it('flags cabin 6 for summer dogs', () => {
    expect(ids({ ...base, season: 'summer', dogs: 1 }, 'confirm')).toEqual(['cabin-6'])
  })
  it('flags cabin 3 above the rate-sheet capacity', () => {
    expect(ids({ ...base, guests: 4 }, 'confirm')).toContain('cabin-3')
    expect(ids({ ...base, guests: 2 }, 'match')).toContain('cabin-3')
  })
  it('fits six in cabins 2 and 5 only', () => expect(ids({ ...base, guests: 6 }, 'match')).toEqual(['cabin-2', 'cabin-5']))
  it('finds nothing in winter for seven', () => expect(ids({ ...base, guests: 7 }, 'no')).toHaveLength(units.length))
})

describe('keeping dates and season together', () => {
  it('moves the season to the dates', () => expect(patchStay(base, { checkIn: '2027-07-10' }).season).toBe('summer'))
  it('repairs a checkout before check-in', () => {
    expect(patchStay({ ...base, checkIn: '2027-02-02', checkOut: '2027-02-04' }, { checkIn: '2027-02-10' }).checkOut).toBe('2027-02-12')
  })
  it('keeps dates and season when a clashing season is chosen', () => {
    const stay = { ...base, checkIn: '2027-02-02', checkOut: '2027-02-04' }
    expect(patchStay(stay, { season: 'summer' })).toEqual(stay)
    expect(datesHoldSeason(stay, 'summer')).toBe(true)
    expect(datesHoldSeason(stay, 'winter')).toBe(false)
  })
  it('switches season once the guest clears the dates', () => {
    const stay = { ...base, checkIn: '2027-02-02', checkOut: '2027-02-04' }
    expect(patchStay(stay, { checkIn: '', checkOut: '', season: 'summer' })).toMatchObject({ season: 'summer', checkIn: '', checkOut: '' })
  })
  it('switches freely without dates or outside both seasons', () => {
    expect(patchStay(base, { season: 'summer' }).season).toBe('summer')
    expect(patchStay({ ...base, checkIn: '2027-05-01', checkOut: '2027-05-04' }, { season: 'summer' }).season).toBe('summer')
  })
})
