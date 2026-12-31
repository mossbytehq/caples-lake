import { addDays, today, type Stay } from '../lib/stay'
import { Stepper } from './ui'

/** Dates, guests and dogs. The finder and the request form edit the same stay. */
export function StayFields({ id, stay, patch }: { id: string; stay: Stay; patch: (p: Partial<Stay>) => void }) {
  const now = today()
  return (
    <>
      <div className="min-w-0">
        <label className="label" htmlFor={`${id}-in`}>Check-in</label>
        <input id={`${id}-in`} type="date" className="field" min={now} max="2027-12-31" value={stay.checkIn} onChange={(e) => patch({ checkIn: e.target.value })} />
      </div>
      <div className="min-w-0">
        <label className="label" htmlFor={`${id}-out`}>Checkout</label>
        <input id={`${id}-out`} type="date" className="field" min={addDays(stay.checkIn || now, 1)} max="2028-01-31" value={stay.checkOut} onChange={(e) => patch({ checkOut: e.target.value })} />
      </div>
      <Stepper label="Guests" value={stay.guests} min={1} max={12} onChange={(guests) => patch({ guests })} />
      <Stepper label="Dogs" value={stay.dogs} min={0} max={4} onChange={(dogs) => patch({ dogs })} />
    </>
  )
}
