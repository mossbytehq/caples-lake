import { useEffect, useRef, useState } from 'react'
import { contact, units } from '../data/resort'
import { evaluate, formatDate, nightsOf, type Stay } from '../lib/stay'
import { Select } from './Select'
import { StayFields } from './StayFields'

export function RequestStay({ stay, patch }: { stay: Stay; patch: (p: Partial<Stay>) => void }) {
  const [reviewing, setReviewing] = useState(false)
  const [error, setError] = useState(false)
  const review = useRef<HTMLDivElement>(null)
  const form = useRef<HTMLFormElement>(null)
  const moved = useRef(false)
  useEffect(() => {
    if (!moved.current) return
    ;(reviewing ? review.current : form.current)?.focus({ preventScroll: true })
    document.getElementById('request')?.scrollIntoView()
  }, [reviewing])
  const show = (on: boolean) => { moved.current = true; setReviewing(on) }

  const unit = units.find((u) => u.id === stay.unitId)
  const nights = nightsOf(stay).length
  // The chosen unit wins over the finder's cabin/room preference here.
  const result = unit && evaluate(unit, { ...stay, preference: 'any' })
  const rates = unit && (stay.season === 'winter'
    ? unit.winterRates && `$${unit.winterRates.weekday} Mon to Thu, $${unit.winterRates.weekend} Fri to Sun, $${unit.winterRates.holiday} holidays`
    : unit.summerRates && `$${unit.summerRates.weekday} Mon to Thu, $${unit.summerRates.weekend} Fri to Sun, $${unit.summerRates.peak} July 1 to September 6`)
  const fallback = stay.preference === 'cabin' ? 'Any suitable cabin' : stay.preference === 'room' ? 'Any lodge room' : 'Open to suggestions'

  const rows: [string, string][] = [
    ['Dates', nights ? `${formatDate(stay.checkIn)} to ${formatDate(stay.checkOut)}, ${nights} ${nights === 1 ? 'night' : 'nights'}` : ''],
    ['Guests', String(stay.guests)],
    ['Dogs', stay.dogs ? `${stay.dogs}, at $25 per night each` : 'None'],
    ['Prefers', unit?.name ?? fallback],
    ['Shorter gap', stay.shortGap ? 'Yes, happy to hear about one' : 'Not requested'],
    ['Notes', stay.notes.trim() || 'None'],
    ['Published rate', unit ? (rates ? `${rates}, per night before tax and fees` : 'Request current rate') : 'Depends on the cabin or room'],
  ]

  return (
    <section id="request" className="on-dark band bg-forest text-snow">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <h2>Request a stay</h2>
          <p className="mt-5 max-w-[30rem] text-lg">Put your plans together and see the summary staff would work from. Availability and price are always confirmed by the resort.</p>
          <p className="mt-6 max-w-[30rem] rounded-lg border border-snow/45 p-4"><strong className="font-semibold">This is a demo.</strong> Nothing is sent or saved, no payment is taken, and it does not hold a cabin or room.</p>
          <p className="mt-6">To book for real, contact the resort:</p>
          <p className="mt-1"><a className="link" href={contact.phoneHref}>{contact.phone}</a><br /><a className="link break-words" href={`mailto:${contact.email}`}>{contact.email}</a></p>
        </div>

        <div className="min-w-0 rounded-2xl bg-snow p-5 text-ink sm:p-8 [&_:focus-visible]:outline-lake-deep">
          {reviewing ? (
            <div ref={review} className="rise" tabIndex={-1} aria-labelledby="review-title">
              <h3 id="review-title" className="!text-3xl">Your request summary</h3>
              <dl className="mt-5">
                {rows.map(([k, v]) => <div key={k} className="grid gap-x-4 border-t border-ink/15 py-3 sm:grid-cols-[8.500rem_minmax(0,1fr)]"><dt className="text-soft">{k}</dt><dd className="min-w-0 whitespace-pre-wrap break-words font-medium">{v}</dd></div>)}
              </dl>
              {result && result.reasons.length > 0 && (
                <div className="mt-3 rounded-lg bg-mist p-4">
                  <p className="font-semibold">{result.status === 'no' ? 'This choice may not suit your plans' : 'Worth asking staff'}</p>
                  <ul className="mt-1 grid gap-1">{result.reasons.map((r) => <li key={r}>{r}</li>)}</ul>
                </div>
              )}
              <p className="mt-5 font-semibold text-forest">Demo complete. This request has not been sent and is not a reservation.</p>
              <button type="button" className="btn btn-forest mt-5" onClick={() => show(false)}>Edit details</button>
            </div>
          ) : (
            <form ref={form} className={moved.current ? 'rise' : undefined} tabIndex={-1} noValidate aria-label="Request a stay demo" onSubmit={(e) => {
              e.preventDefault()
              if (!nights) { setError(true); document.getElementById(stay.checkIn ? 'request-out' : 'request-in')?.focus(); return }
              setError(false); show(true)
            }}>
              <div className="grid grid-cols-1 gap-x-4 gap-y-5 min-[380px]:grid-cols-2"><StayFields id="request" stay={stay} patch={(p) => { setError(false); patch(p) }} /></div>
              {error && <p role="alert" className="rise mt-3 font-semibold text-[#8c2f1f]">Choose a check-in and checkout date to see your summary.</p>}
              <div className="mt-5">
                <Select
                  id="request-unit" label="Preferred accommodation" value={stay.unitId} onChange={(unitId) => patch({ unitId })}
                  groups={[
                    { choices: [{ value: '', label: fallback }] },
                    ...(['cabin', 'room'] as const).map((kind) => ({
                      label: kind === 'cabin' ? 'Cabins' : 'Lodge rooms',
                      choices: units.filter((u) => u.kind === kind).map((u) => ({
                        value: u.id, label: u.name, detail: u.maxGuests ? `Up to ${u.maxGuests} guests` : 'Ask the resort',
                      })),
                    })),
                  ]}
                />
              </div>
              <label className="mt-5 flex min-h-11 items-start gap-3 font-semibold">
                <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-forest" checked={stay.shortGap} onChange={(e) => patch({ shortGap: e.target.checked })} />
                <span>I am interested in a shorter gap between bookings</span>
              </label>
              <div className="mt-4">
                <label className="label" htmlFor="request-notes">Notes for staff</label>
                <textarea id="request-notes" rows={4} maxLength={600} className="field py-2.5" value={stay.notes} onChange={(e) => patch({ notes: e.target.value })} aria-describedby="notes-help" />
                <p id="notes-help" className="mt-1.5 text-[0.95rem] text-soft">Access needs, arrival time, flexible dates. Please leave out personal details, as this is a demo.</p>
              </div>
              <button type="submit" className="btn btn-forest mt-6 w-full sm:w-auto">Review my request</button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
