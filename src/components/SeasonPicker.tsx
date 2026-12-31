import { useEffect, useState } from 'react'
import type { Season } from '../data/resort'
import { datesHoldSeason, formatDate, type Stay } from '../lib/stay'
import { Segmented } from './ui'

/** Season toggle. Chosen dates decide the season, so a clash is explained instead of resolved silently. */
export function SeasonPicker({ name, legend, labels, stay, patch, dark }: {
  name: string; legend: string; labels: Record<Season, string>; stay: Stay; patch: (p: Partial<Stay>) => void; dark?: boolean
}) {
  const [wanted, setWanted] = useState<Season | null>(null)
  useEffect(() => setWanted(null), [stay.checkIn, stay.checkOut])
  const held = wanted !== null && datesHoldSeason(stay, wanted)

  const pick = (season: Season) => {
    if (datesHoldSeason(stay, season)) { setWanted(season); return }
    setWanted(null)
    patch({ season })
  }
  const clear = () => {
    patch({ checkIn: '', checkOut: '', season: wanted! })
    requestAnimationFrame(() => document.querySelector<HTMLInputElement>(`input[name="${name}"][value="${wanted}"]`)?.focus({ preventScroll: true }))
  }

  return (
    <div className="min-w-0">
      <Segmented dark={dark} hideLegend={dark} legend={legend} name={name} value={stay.season} onChange={pick}
        options={[{ value: 'winter', label: labels.winter }, { value: 'summer', label: labels.summer }]} />
      <div role="status">
        {held && (
          <div className="rise mt-3 rounded-lg border border-forest bg-snow p-4 text-[0.98rem] leading-normal text-ink">
            <p>Your check-in, {formatDate(stay.checkIn)}, is in the {stay.season} season, so rates and rules stay on {stay.season}. Clear your dates to look at {wanted}.</p>
            <button type="button" onClick={clear} className="link mt-1 min-h-11 text-left text-forest focus-visible:!outline-lake-deep">Clear dates and show {wanted}</button>
          </div>
        )}
      </div>
    </div>
  )
}
