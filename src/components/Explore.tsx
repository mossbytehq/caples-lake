import { useState } from 'react'
import { contact, rentalHours, rentals } from '../data/resort'
import { Caption, Photo, Segmented } from './ui'

const external = { target: '_blank', rel: 'noreferrer' }

const tiles = [
  { title: 'Fishing', text: 'Bring your own boat to the launch, or rent an aluminum fishing boat for up to four people. Summer lodging guests launch free.', photo: { name: 'thimble', widths: [900, 1800], ratio: [1800, 1350] }, alt: 'Caples Lake ringed by forest below snowy Thimble Peak', caption: 'Caples Lake and Thimble Peak', span: 'lg:col-span-7' },
  { title: 'Hiking', text: 'The resort sits in Eldorado National Forest, with trails and high lakes in the peaks around Carson Pass.', photo: { name: 'roundtop-lake', widths: [700, 1400], ratio: [1400, 1050] }, alt: 'Green Round Top Lake seen from above, with Caples Lake in the distance', caption: 'Round Top Lake, with Caples Lake beyond', span: 'lg:col-span-5' },
  { title: 'Winter days', text: 'Kirkwood is one mile west on Highway 88. Come back to the wood-fired sauna, open to all guests when snow allows access.', photo: { name: 'snowshoe', widths: [700, 1400], ratio: [1400, 931] }, alt: 'Snowshoers with packs looking out toward a frozen Caples Lake', caption: 'Snowshoeing at Kirkwood, looking toward Caples Lake', span: 'lg:col-span-5' },
  { title: 'By the water', text: 'In summer, lodge guests share a gas barbecue and a fire pit beside the lake. Wi-Fi stays in the lodge, so evenings are for the view.', photo: { name: 'lake-summer', widths: [1200, 2400], ratio: [2400, 880] }, alt: 'Calm blue water of Caples Lake with snowy peaks behind', caption: 'Caples Lake in early summer', span: 'lg:col-span-7' },
] as const

export function Explore() {
  return (
    <section id="explore" className="band">
      <div className="wrap">
        <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-2">
          <h2>Fish it, hike it, or just look at it</h2>
          <p className="max-w-[34rem] text-lg text-soft">The lake is out front, the national forest is all around, and Kirkwood is a mile west.</p>
        </div>
        <div className="mt-10 grid gap-x-5 gap-y-10 lg:grid-cols-12">
          {tiles.map((t) => (
            <article key={t.title} className={`group min-w-0 ${t.span}`}>
              <div className="overflow-hidden rounded-2xl"><Photo name={t.photo.name} widths={[...t.photo.widths]} ratio={[...t.photo.ratio]} alt={t.alt} sizes="(min-width: 64rem) 55vw, 100vw" className="h-64 w-full object-cover transition-[scale] duration-700 ease-out group-hover:scale-[1.035] sm:h-80 lg:h-[23rem]" /></div>
              <Caption className="mt-2.5 text-soft">{t.caption}</Caption>
              <h3 className="mt-3">{t.title}</h3>
              <p className="mt-1.5 max-w-[36rem]">{t.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Dining() {
  return (
    <section id="dining" className="on-dark relative isolate overflow-hidden bg-[#1c3a17] text-snow">
      <Photo name="dusk" widths={[1000, 2000]} ratio={[2000, 1395]} sizes="100vw" alt="Dusk over Caples Lake, the sky fading from violet to rose behind dark pines" className="absolute inset-0 -z-10 h-full w-full object-cover object-[60%_40%]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#11240d]/90 via-[#11240d]/65 to-[#11240d]/20" />
      <div className="wrap band">
        <h2 className="max-w-[14ch]">Dinner as the light leaves the lake</h2>
        <p className="mt-5 max-w-[34rem] text-lg">The Niccoli family and Chef Peter welcome guests and neighbors to the restaurant, with a more casual menu in the lounge.</p>
        <dl className="mt-9 grid max-w-2xl gap-6 sm:grid-cols-2">
          <div className="border-t border-snow/45 pt-4"><dt className="font-serif text-2xl">Restaurant</dt><dd className="mt-1.5">Thursday to Sunday<br />5:00 to 9:30 pm</dd></div>
          <div className="border-t border-snow/45 pt-4"><dt className="font-serif text-2xl">Lounge</dt><dd className="mt-1.5">Thursday to Sunday<br />3:00 to 9:30 pm, first-come seating</dd></div>
        </dl>
        <p className="mt-6 max-w-[36rem]">Winter 2026/27 hours. Last seating is 8:30 pm. Holidays and storms change the schedule, so call before you drive. Reservations are not required for the dining room, but highly recommended.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a className="btn btn-ivory" href={contact.phoneHref}>Call {contact.phone}</a>
          <a className="btn btn-line" href={contact.dining} {...external}>Official menus<span className="sr-only">, opens in a new tab</span></a>
        </div>
        <Caption className="mt-12">Dusk at Caples Lake. Scenery, not the restaurant itself.</Caption>
      </div>
    </section>
  )
}

export function Marina() {
  const [hours, setHours] = useState<number>(4)
  const i = rentalHours.findIndex((h) => h === hours)
  return (
    <section id="marina" className="bg-snow">
      <div className="grid lg:grid-cols-2">
        <figure className="relative h-80 bg-mist sm:h-[28rem] lg:sticky lg:top-[4.5rem] lg:h-[calc(100svh-4.5rem)]">
          <Photo name="kayaks" widths={[900, 1800]} ratio={[1800, 1200]} sizes="(min-width: 64rem) 90vw, 100vw" alt="Yellow and orange kayaks lined up on a lake beach below bare mountains" className="absolute inset-0 h-full w-full object-cover object-[68%_100%]" />
          <figcaption className="absolute bottom-0 left-0 m-4 max-w-[80%] rounded bg-forest-deep px-3 py-1.5 text-sm leading-snug text-snow">Illustrative photo: June Lake, California. Not Caples Lake Resort.</figcaption>
        </figure>
        <div className="px-[clamp(1.125rem,4vw,4rem)] py-[clamp(4rem,8vw,7rem)] lg:max-w-[40rem]">
          <h2>Take a boat out from the marina</h2>
          <p className="mt-5 text-lg">Kayaks, paddleboards, fishing boats and pontoons, plus a store and a boat launch. Lodging guests get 10% off rentals.</p>
          <div className="mt-8">
            <Segmented legend="How long on the water?" name="hours" value={hours} onChange={setHours} options={rentalHours.map((h) => ({ value: h as number, label: `${h} hr` }))} />
          </div>
          <ul className="mt-5" aria-live="polite">
            {rentals.map((r) => (
              <li key={r.name} className="flex items-baseline justify-between gap-4 border-b border-ink/15 py-3">
                <span className="min-w-0"><span className="font-semibold">{r.name}</span><span className="block text-[0.95rem]">{r.seats}</span></span>
                <span key={hours} className="swap font-serif text-2xl tabular-nums text-forest">${r.prices[i]}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5">Prices are from the resort's published marina guide. Pontoons need a $100 deposit. The marina is seasonal and hours vary with the weather, so check before you come.</p>
          <a className="link mt-4 inline-block" href={contact.marina} {...external}>Official marina guide<span className="sr-only">, opens in a new tab</span></a>
        </div>
      </div>
    </section>
  )
}

export function About() {
  return (
    <section id="about" className="band">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-16">
        <figure>
          <Photo name="creek" widths={[700, 1200]} ratio={[1200, 1600]} sizes="(min-width: 64rem) 42vw, 100vw" alt="Caples Creek running dark between snowbanks under a clear blue sky" className="h-[26rem] w-full rounded-2xl object-cover lg:h-[38rem]" />
          <figcaption className="mt-2.5 text-sm text-soft">Caples Creek, west of the lake</figcaption>
        </figure>
        <div>
          <h2>Mike and Gwen met on this mountain. Now they look after the lake.</h2>
          <div className="mt-7 grid max-w-[38rem] gap-5 text-lg">
            <p>Mike Niccoli grew up in New Mexico and Gwen in Ireland. They met at Kirkwood in 1993 and stayed. Mike spent 35 years overseeing mountain operations there while the couple raised their two children on its slopes.</p>
            <p>When the Voss family entrusted them with Caples Lake Resort, they set out to keep what people love: the rustic character, the family feel and the history. They renovated the lodge and promised to make decisions with the land in mind.</p>
            <p>It is still a small, independent place, off the grid at the edge of the water, and everyone is meant to be met with a smile.</p>
          </div>
          <a href="#request" className="btn btn-forest mt-8">Request a stay</a>
        </div>
      </div>
    </section>
  )
}
