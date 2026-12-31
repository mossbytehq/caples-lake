import type { ReactNode } from 'react'

export function Photo({ name, sizes, alt, widths, ratio, className = '', eager }: {
  name: string; sizes: string; alt: string; widths: [number, number]; ratio: [number, number]; className?: string; eager?: boolean
}) {
  const src = (w: number) => `${import.meta.env.BASE_URL}images/${name}-${w}.webp`
  return (
    <img
      src={src(widths[1])}
      srcSet={widths.map((w) => `${src(w)} ${w}w`).join(', ')}
      sizes={sizes}
      width={ratio[0]}
      height={ratio[1]}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={className}
    />
  )
}

export function Caption({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`text-sm leading-snug ${className}`}>{children}</p>
}

export function Segmented<T extends string | number>({ legend, name, value, options, onChange, hideLegend, dark }: {
  legend: string; name: string; value: T; options: { value: T; label: string }[]; onChange: (v: T) => void; hideLegend?: boolean; dark?: boolean
}) {
  return (
    <fieldset className="min-w-0">
      <legend className={hideLegend ? 'sr-only' : 'label'}>{legend}</legend>
      <div className={`relative flex w-full rounded-lg border p-1 ${dark ? 'border-snow/40' : 'border-soft/60 bg-white text-ink'}`}>
        <span
          aria-hidden="true"
          className={`absolute inset-y-1 left-1 rounded-md transition-[translate] duration-300 ease-out ${dark ? 'bg-snow' : 'bg-forest'}`}
          style={{ width: `calc((100% - 0.5rem) / ${options.length})`, translate: `${options.findIndex((o) => o.value === value) * 100}%` }}
        />
        {options.map((o) => (
          <label
            key={o.value}
            className={`relative flex min-h-10 min-w-0 flex-1 basis-0 cursor-pointer items-center justify-center rounded-md px-1.5 text-center text-[0.95rem] font-semibold leading-tight transition-colors duration-300 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 ${
              dark
                ? 'text-snow has-[:focus-visible]:outline-snow has-[:checked]:text-forest'
                : 'text-ink has-[:focus-visible]:outline-lake-deep has-[:checked]:text-snow'
            }`}
          >
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="absolute inset-0 cursor-pointer opacity-0"
            />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function Disclosure({ summary, children, className = '', summaryClass = 'font-semibold text-forest' }: {
  summary: ReactNode; children: ReactNode; className?: string; summaryClass?: string
}) {
  return (
    <details className={`group/d ${className}`}>
      <summary className={`flex min-h-11 list-none items-center justify-between gap-3 rounded [&::-webkit-details-marker]:hidden ${summaryClass}`}>
        <span>{summary}</span>
        <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4 shrink-0 transition-[rotate] duration-300 group-open/d:rotate-180">
          <path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      {children}
    </details>
  )
}

export function Stepper({ label, value, min, max, onChange }: {
  label: string; value: number; min: number; max: number; onChange: (n: number) => void
}) {
  const btn = 'grid h-11 w-11 shrink-0 place-items-center rounded-md text-xl font-semibold text-forest transition-[background-color,scale] duration-200 hover:bg-mist active:scale-90 disabled:opacity-35 disabled:hover:bg-transparent'
  return (
    <div role="group" aria-label={label}>
      <span className="label" aria-hidden="true">{label}</span>
      <div className="flex min-h-12 items-center justify-between rounded-lg border border-soft/60 bg-white px-0.5">
        <button type="button" className={btn} aria-label={`Fewer ${label.toLowerCase()}`} disabled={value <= min} onClick={() => onChange(value - 1)}>−</button>
        <output className="font-semibold tabular-nums" aria-live="polite"><span key={value} className="swap">{value}</span></output>
        <button type="button" className={btn} aria-label={`More ${label.toLowerCase()}`} disabled={value >= max} onClick={() => onChange(value + 1)}>+</button>
      </div>
    </div>
  )
}
