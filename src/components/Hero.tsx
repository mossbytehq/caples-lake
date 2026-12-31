import type { Season } from '../data/resort'
import { contact } from '../data/resort'
import type { Stay } from '../lib/stay'
import { SeasonPicker } from './SeasonPicker'
import { Caption, Photo } from './ui'

const views = {
  winter: { name: 'lake-winter', ratio: [2400, 1350] as [number, number], pos: 'object-[42%_50%]', alt: 'Frozen, snow-covered Caples Lake framed by pines, with Round Top catching low sun', caption: 'Caples Lake in January, seen from Highway 88' },
  summer: { name: 'lake-summer', ratio: [2400, 880] as [number, number], pos: 'object-[48%_50%]', alt: 'Deep blue Caples Lake below the snow-streaked peaks of the Carson Range', caption: 'Caples Lake in early summer, seen from Highway 88' },
}

export function Hero({ stay, patch }: { stay: Stay; patch: (p: Partial<Stay>) => void }) {
  const season = stay.season
  return (
    <section id="top" className="on-dark relative isolate flex min-h-[min(46rem,calc(100svh-7rem))] flex-col justify-end overflow-hidden bg-forest-deep text-snow">
      {(['winter', 'summer'] as const).map((key) => (
        <div key={key} aria-hidden={season !== key} className={`absolute inset-x-0 bottom-0 -top-[14%] -z-10 transition-opacity duration-700 ${season === key ? 'opacity-100' : 'opacity-0'}`}>
          <Photo {...views[key]} widths={[1200, 2400]} sizes="(max-aspect-ratio: 1/1) 180vw, 100vw" eager={key === 'winter'} className={`h-full w-full object-cover ${views[key].pos}`} />
        </div>
      ))}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#11240d]/90 via-[#11240d]/45 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#11240d]/65 via-[#11240d]/25 to-transparent" />
      <div className="hero-in wrap pb-8 pt-40 sm:pb-10">
        <h1 className="max-w-[13ch] text-[clamp(2.9rem,1.8rem+4.4vw,5.5rem)] leading-[0.97] tracking-[-0.025em]">
          Your escape to the California Alps.
        </h1>
        <p className="mt-5 max-w-[34rem] text-lg leading-relaxed sm:text-xl">
          Rustic cabins, lodge rooms and a lakeside restaurant on Highway 88, run by a family who live here.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#stay" className="btn btn-ivory">Find your stay</a>
          <a href="#explore" className="btn btn-line">Explore the resort</a>
        </div>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-5 border-t border-snow/35 pt-5">
          <div className="w-80 max-w-full">
            <SeasonPicker dark name="hero-season" legend="See the lake in" labels={{ winter: 'Winter', summer: 'Summer' }} stay={stay} patch={patch} />
          </div>
          <Caption>{views[season].caption}. <a href="#credits" className="underline underline-offset-4">Photo credits</a></Caption>
        </div>
      </div>
    </section>
  )
}

export function SeasonNotice({ season }: { season: Season }) {
  const winter = season === 'winter'
  return (
    <section aria-label="Season notice" className="on-dark bg-forest text-snow">
      <div key={season} className="swap wrap grid gap-x-12 gap-y-7 py-9 md:grid-cols-[1fr_1fr_auto] md:items-center">
        {winter ? (
          <>
            <Day title="Cabins" when="Open seven days a week" note="Winter 2026/27: cabins 1, 2, 3, 4, 5 and 9" on={[1, 1, 1, 1, 1, 1, 1]} />
            <Day title="Lodge rooms" when="Thursday to Sunday nights" note="Monday checkout" on={[0, 0, 0, 1, 1, 1, 1]} />
          </>
        ) : (
          <>
            <div><p className="font-serif text-2xl">Summer 2027 cabins</p><p className="mt-1">Usually three nights or more. Five in July and August.</p></div>
            <div><p className="font-serif text-2xl">Lodge rooms</p><p className="mt-1">Two nights, three on holiday weekends. Ask which days are open in summer.</p></div>
          </>
        )}
        <div className="md:border-l md:border-snow/30 md:pl-10">
          <p>Driving up?</p>
          <a className="link" href={contact.road} target="_blank" rel="noreferrer">Highway 88 conditions<span className="sr-only"> from Caltrans, opens in a new tab</span></a>
        </div>
      </div>
    </section>
  )
}

function Day({ title, when, note, on }: { title: string; when: string; note: string; on: number[] }) {
  return (
    <div>
      <p className="font-serif text-2xl">{title}</p>
      <p className="mt-1 font-semibold">{when}</p>
      <div aria-hidden="true" className="mt-3 flex max-w-72 gap-1.5">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
          <span key={i} className={`grid h-9 flex-1 place-items-center rounded text-sm font-semibold ${on[i] ? 'bg-snow text-forest' : 'border border-snow/35 text-snow/70'}`}>{d}</span>
        ))}
      </div>
      <p className="mt-2.5 text-[0.95rem]">{note}</p>
    </div>
  )
}
