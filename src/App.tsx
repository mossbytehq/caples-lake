import { useCallback, useState } from 'react'
import { Accommodations } from './components/Accommodations'
import { About, Dining, Explore, Marina } from './components/Explore'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero, SeasonNotice } from './components/Hero'
import { RequestStay } from './components/RequestStay'
import { StayFinder } from './components/StayFinder'
import type { Season } from './data/resort'
import { useReveal } from './lib/useReveal'
import { patchStay, seasonOf, today, type Stay } from './lib/stay'

const initial = (): Stay => ({
  season: seasonOf(today()) ?? (today() < '2027-05-27' ? 'summer' : 'winter'),
  checkIn: '', checkOut: '', guests: 2, dogs: 0, preference: 'any', unitId: '', shortGap: false, notes: '',
})

export default function App() {
  const [stay, setStay] = useState(initial)
  const patch = useCallback((p: Partial<Stay>) => setStay((s) => patchStay(s, p)), [])
  useReveal()
  const setSeason = (season: Season) => patch({ season })
  const choose = (unitId: string) => {
    patch({ unitId })
    document.getElementById('request')?.scrollIntoView()
    document.getElementById('request-unit')?.focus({ preventScroll: true })
  }
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-white focus:p-3">Skip to content</a>
      <p className="bg-mist px-4 py-2 text-center text-[0.95rem] font-medium leading-snug text-ink">Independent website redesign concept by MossByte Agency. Not the official Caples Lake Resort website.</p>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero season={stay.season} setSeason={setSeason} />
        <SeasonNotice season={stay.season} />
        <StayFinder stay={stay} patch={patch} choose={choose} />
        <Accommodations season={stay.season} setSeason={setSeason} choose={choose} />
        <Dining />
        <Marina />
        <Explore />
        <About />
        <RequestStay stay={stay} patch={patch} />
      </main>
      <Footer />
    </>
  )
}
