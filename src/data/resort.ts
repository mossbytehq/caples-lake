// Every fact here was read from capleslakeresort.com on 31 December 2026:
// the lodging, home, restaurant, marina, explore and about pages, plus the
// winter 2026/27 and summer 2027 rate sheets published on the lodging page.

export type Season = 'winter' | 'summer'
export type Kind = 'cabin' | 'room'
export type Bed = 'queen' | 'double' | 'single' | 'futon'

export interface Unit {
  id: string
  name: string
  kind: Kind
  /** null when the resort does not publish a capacity */
  maxGuests: number | null
  /** lower figure on the rate sheets, where it differs from the lodging page */
  sheetMaxGuests?: number
  beds: Bed[]
  bedText: string
  kitchen: string
  linens: string
  dogs: 'yes' | 'no' | 'unclear'
  /** 'conflict' = left off the winter list but still priced for winter */
  winter: 'listed' | 'conflict' | 'not-listed'
  accessible?: boolean
  flags: string[]
  winterRates?: { weekday: number; weekend: number; holiday: number }
  summerRates?: { weekday: number; weekend: number; peak: number; weekly: number }
}

const FULL = 'Full kitchen'
const BRING = 'Bring linens and towels'
const SEPTIC =
  'Older septic system: paper goes in the bin provided, not the toilet.'

const w = (weekday: number, weekend: number, holiday: number) => ({ weekday, weekend, holiday })
const s = (weekday: number, weekend: number, peak: number, weekly: number) => ({ weekday, weekend, peak, weekly })

export const units: Unit[] = [
  {
    id: 'cabin-1', name: 'Cabin 1', kind: 'cabin', maxGuests: 5,
    beds: ['double', 'double', 'single'], bedText: '2 double, 1 single',
    kitchen: FULL, linens: BRING, dogs: 'no', winter: 'listed', flags: [],
    winterRates: w(255, 280, 330), summerRates: s(225, 285, 285, 1710),
  },
  {
    id: 'cabin-2', name: 'Cabin 2', kind: 'cabin', maxGuests: 6,
    beds: ['queen', 'queen', 'queen', 'single', 'single'], bedText: '3 queen, 2 single',
    kitchen: FULL, linens: BRING, dogs: 'no', winter: 'listed', flags: [SEPTIC],
    winterRates: w(280, 355, 405), summerRates: s(255, 365, 365, 2190),
  },
  {
    id: 'cabin-3', name: 'Cabin 3', kind: 'cabin', maxGuests: 4, sheetMaxGuests: 2,
    beds: ['queen'], bedText: '1 queen, cots on request',
    kitchen: FULL, linens: BRING, dogs: 'no', winter: 'listed', accessible: true,
    flags: ['The lodging page says 4 guests, the rate sheets say 2. Confirm for a party of 3 or 4.'],
    winterRates: w(230, 255, 305), summerRates: s(225, 275, 275, 1650),
  },
  {
    id: 'cabin-4', name: 'Cabin 4', kind: 'cabin', maxGuests: 4,
    beds: ['queen', 'futon'], bedText: '1 queen, 1 double futon',
    kitchen: FULL, linens: BRING, dogs: 'yes', winter: 'listed', flags: [],
    winterRates: w(230, 255, 305), summerRates: s(225, 275, 275, 1650),
  },
  {
    id: 'cabin-5', name: 'Cabin 5', kind: 'cabin', maxGuests: 6,
    beds: ['queen', 'queen', 'futon'], bedText: '2 queen, 1 futon',
    kitchen: FULL, linens: BRING, dogs: 'no', winter: 'listed', flags: [SEPTIC],
    winterRates: w(280, 355, 405), summerRates: s(255, 355, 355, 2130),
  },
  {
    id: 'cabin-6', name: 'Cabin 6', kind: 'cabin', maxGuests: null,
    beds: [], bedText: 'Ask the resort',
    kitchen: 'Kitchenette: stove, microwave, mini fridge', linens: BRING, dogs: 'unclear', winter: 'not-listed',
    flags: ['Capacity, beds and rates are not published. One official list includes it as dog-friendly, another does not.'],
  },
  {
    id: 'cabin-7', name: 'Cabin 7', kind: 'cabin', maxGuests: 5,
    beds: ['queen', 'double', 'single'], bedText: '1 queen, 1 double, 1 single',
    kitchen: FULL, linens: BRING, dogs: 'yes', winter: 'conflict',
    flags: ['Not on the winter 2026/27 cabin list, although the winter rate sheet prices it.'],
    winterRates: w(280, 355, 405), summerRates: s(245, 335, 335, 2010),
  },
  {
    id: 'cabin-9', name: 'Cabin 9', kind: 'cabin', maxGuests: 5,
    beds: ['queen', 'double', 'single'], bedText: '1 queen, 1 double, 1 single',
    kitchen: FULL, linens: BRING, dogs: 'yes', winter: 'listed', flags: [],
    winterRates: w(280, 355, 405), summerRates: s(245, 335, 335, 2010),
  },
  {
    id: 'rooms-queen', name: 'Lodge rooms 1, 3, 4, 5 and 6', kind: 'room', maxGuests: 2,
    beds: ['queen'], bedText: '1 queen',
    kitchen: 'Microwave and mini fridge', linens: 'Linens and towels included', dogs: 'no', winter: 'listed',
    flags: ['Your private bathroom is across the hallway.'],
    winterRates: w(140, 160, 180), summerRates: s(140, 165, 165, 990),
  },
  {
    id: 'room-2', name: 'Lodge room 2', kind: 'room', maxGuests: 2,
    beds: ['single', 'single'], bedText: '2 single',
    kitchen: 'Microwave and mini fridge', linens: 'Linens and towels included', dogs: 'no', winter: 'listed',
    flags: ['Your private bathroom is across the hallway.'],
    winterRates: w(140, 160, 180), summerRates: s(140, 165, 165, 990),
  },
]

export const seasons = {
  winter: { label: 'Winter 2026/27', start: '2026-12-17', end: '2027-04-11', dates: 'December 17 to April 11' },
  summer: { label: 'Summer 2027', start: '2027-05-27', end: '2027-10-10', dates: 'May 27 to October 10' },
} as const

export const contact = {
  phone: '209-258-8888',
  phoneHref: 'tel:+12092588888',
  email: 'reservations@capleslakeresort.com',
  street: '1111 CA-88',
  town: 'Kirkwood, CA 95646',
  site: 'https://www.capleslakeresort.com/',
  lodging: 'https://www.capleslakeresort.com/lodging',
  dining: 'https://www.capleslakeresort.com/the-restaurant-at-caples-lake',
  marina: 'https://www.capleslakeresort.com/marina',
  road: 'https://roads.dot.ca.gov/?roadnumber=88',
}

export const rentalHours = [2, 4, 6, 8] as const
export const rentals = [
  { name: 'Single kayak', seats: '1 person', prices: [45, 65, 85, 100] },
  { name: 'Double kayak', seats: '2 adults, 1 child', prices: [60, 80, 100, 115] },
  { name: 'Stand-up paddleboard', seats: '1 person', prices: [50, 70, 90, 105] },
  { name: 'Aluminum fishing boat', seats: '4 people', prices: [75, 125, 145, 185] },
  { name: '16-foot pontoon', seats: '6 people', prices: [200, 300, 375, 500] },
  { name: '18-foot pontoon', seats: '8 people', prices: [250, 375, 450, 550] },
]

export const discrepancies = [
  ['Cabin 3 capacity', 'The lodging page says 4 guests with cots on request. Both rate sheets say 2.'],
  ['Dog-friendly cabins', 'One list names cabins 4, 7 and 9. Another on the same page adds cabin 6.'],
  ['Cabin 7 in winter', 'It is missing from the winter 2026/27 cabin list but has a winter rate.'],
  ['Cabin 6 details', 'Its kitchenette is described, but no capacity, beds or rate are published.'],
  ['Early September', 'Peak pricing runs July 1 to September 6. The five-night minimum names only July and August.'],
  ['Lodge rooms at New Year', 'The rate sheet opens rooms all seven days in the week of December 29. The lodging page gives only Thursday to Sunday.'],
  ['Holiday periods', 'Holiday rates and three-night minimums apply, but the lodging page does not list the dates.'],
  ['Restaurant holiday hours', 'Daily opening ends January 1 on the restaurant page and January 3 on the home page.'],
] as const

export const credits = [
  { title: 'Caples Lake Jan 2017', author: 'Moabdave', license: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/', file: 'Caples_Lake_Jan_2017.jpg', edit: 'color corrected, cropped' },
  { title: 'Caples Lake, California State Route 88', author: 'Ken Lund', license: 'CC BY-SA 2.0', url: 'https://creativecommons.org/licenses/by-sa/2.0/', file: 'Caples_Lake,_California_State_Route_88,_Kirkwood,_California.jpg', edit: 'cropped' },
  { title: 'Thimble Peak, Caples Lake', author: 'Ken Lund', license: 'CC BY-SA 2.0', url: 'https://creativecommons.org/licenses/by-sa/2.0/', file: 'Thimble_Peak,_Caples_Lake.jpg', edit: 'cropped' },
  { title: 'Dusk at Caples Lake, CA', author: 'Alvin Cura', license: 'CC BY-SA 3.0', url: 'https://creativecommons.org/licenses/by-sa/3.0/', file: 'Dusk_at_Caples_Lake,_CA_-_panoramio.jpg', edit: 'cropped' },
  { title: 'Caples Creek, El Dorado County', author: 'Jsayre64', license: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/', file: 'Caples_Creek,_El_Dorado_County,_California.jpg', edit: 'cropped' },
  { title: 'Snowshoeing in Kirkwood', author: 'ilya_ktsn', license: 'CC BY 2.0', url: 'https://creativecommons.org/licenses/by/2.0/', file: 'Snowshoeing_in_Kirkwood,_Alpine_County,_California.jpg', edit: 'cropped' },
  { title: 'Round Top Lake, Alpine County', author: 'Tim Berger', license: 'CC BY 2.0', url: 'https://creativecommons.org/licenses/by/2.0/', file: 'Round_Top_Lake,_Alpine_County.jpg', edit: 'cropped' },
  { title: 'Kayaks at June Lake', author: 'Carol M. Highsmith, Library of Congress', license: 'Public domain', url: 'https://www.loc.gov/item/2013633180/', file: 'Kayaks_at_June_Lake,_a_census-designated_place_in_Mono_County,_California_LCCN2013633180.tif', edit: 'cropped' },
]
