import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'

export interface Choice { value: string; label: string; detail?: string }
export interface ChoiceGroup { label?: string; choices: Choice[] }

/** Select-only combobox, following the ARIA Authoring Practices keyboard pattern. */
export function Select({ id, label, value, groups, onChange }: {
  id: string; label: string; value: string; groups: ChoiceGroup[]; onChange: (value: string) => void
}) {
  const uid = useId()
  const flat = groups.flatMap((g) => g.choices)
  const selected = Math.max(0, flat.findIndex((c) => c.value === value))
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(selected)
  const [place, setPlace] = useState({ up: false, max: 400 })
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const typed = useRef({ text: '', at: 0 })
  const optionId = (i: number) => `${uid}-option-${i}`

  useEffect(() => {
    const box = list.current
    const option = open && box?.querySelector<HTMLElement>('[data-active=true]')
    if (!box || !option) return
    // Scroll the list only, never the page.
    const top = option.offsetTop
    if (top < box.scrollTop + 8) box.scrollTop = active === 0 ? 0 : top - 40
    else if (top + option.offsetHeight > box.scrollTop + box.clientHeight - 8) box.scrollTop = top + option.offsetHeight - box.clientHeight + 8
  }, [open, active])

  // Blur covers keyboard users; this covers presses while the button is not focused.
  useEffect(() => {
    if (!open) return
    const onPress = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('pointerdown', onPress)
    return () => document.removeEventListener('pointerdown', onPress)
  }, [open])

  const show = () => {
    const r = button.current!.getBoundingClientRect()
    const below = innerHeight - r.bottom - 20
    const above = r.top - 72 - 20 // 72px sticky header
    const up = below < 240 && above > below
    setPlace({ up, max: Math.max(200, Math.min(400, up ? above : below)) })
    setActive(selected)
    setOpen(true)
  }
  const pick = (i: number) => { onChange(flat[i].value); setOpen(false) }

  const onKeyDown = (e: KeyboardEvent) => {
    const last = flat.length - 1
    const letter = e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey
    if (letter) {
      e.preventDefault()
      const now = Date.now()
      typed.current = { text: (now - typed.current.at < 700 ? typed.current.text : '') + e.key.toLowerCase(), at: now }
      const i = flat.findIndex((c) => c.label.toLowerCase().startsWith(typed.current.text))
      if (!open) show()
      if (i >= 0) setActive(i)
      return
    }
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); show() }
      return
    }
    if (e.key === 'Tab') { pick(active); return }
    const moves: Record<string, () => void> = {
      ArrowDown: () => setActive(Math.min(active + 1, last)),
      ArrowUp: () => setActive(Math.max(active - 1, 0)),
      Home: () => setActive(0),
      End: () => setActive(last),
      Enter: () => pick(active),
      ' ': () => pick(active),
      Escape: () => setOpen(false),
    }
    if (moves[e.key]) { e.preventDefault(); e.stopPropagation(); moves[e.key]() }
  }

  let index = -1
  return (
    <div ref={root} className="relative">
      <label id={`${uid}-label`} className="label" htmlFor={id}>{label}</label>
      <div className="relative">
        <button
          ref={button} id={id} type="button" role="combobox" aria-haspopup="listbox"
          aria-expanded={open} aria-controls={`${uid}-list`} aria-labelledby={`${uid}-label`}
          aria-activedescendant={open ? optionId(active) : undefined}
          onClick={() => { button.current?.focus(); if (open) setOpen(false); else show() }}
          onKeyDown={onKeyDown} onBlur={() => setOpen(false)}
          className={`field flex items-center justify-between gap-3 px-4 text-left transition-colors hover:border-forest ${open ? '!border-forest' : ''}`}
        >
          <span className="min-w-0 truncate">{flat[selected].label}</span>
          <svg viewBox="0 0 16 16" aria-hidden="true" className={`h-4 w-4 shrink-0 text-forest transition-[rotate] duration-300 ${open ? 'rotate-180' : ''}`}>
            <path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div
          ref={list} id={`${uid}-list`} role="listbox" aria-labelledby={`${uid}-label`}
          onMouseDown={(e) => e.preventDefault()}
          style={{ maxHeight: place.max }}
          className={`absolute inset-x-0 z-30 slim-scroll overflow-y-auto overscroll-contain rounded-xl border border-forest/25 bg-white p-2 shadow-[0_18px_40px_-12px_rgb(28_58_23/0.35)] transition-[opacity,translate,visibility] duration-200 ease-out ${place.up ? 'bottom-full mb-2' : 'top-full mt-2'} ${
            open ? 'visible translate-y-0 opacity-100' : `invisible opacity-0 ${place.up ? 'translate-y-2' : '-translate-y-2'}`
          }`}
        >
          {groups.map((g, gi) => (
            <div key={g.label ?? gi} role={g.label ? 'group' : 'presentation'} aria-label={g.label}>
              {g.label && <p aria-hidden="true" className="mt-1.5 border-t border-ink/10 px-3 pb-1 pt-3 font-serif text-xl leading-tight text-forest">{g.label}</p>}
              {g.choices.map((c) => {
                index += 1
                const i = index
                const isSelected = i === selected
                return (
                  <div
                    key={c.value} id={optionId(i)} role="option" aria-selected={isSelected} data-active={i === active}
                    onMouseMove={() => { if (i !== active) setActive(i) }} onClick={() => pick(i)}
                    className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-3 py-2 leading-tight transition-colors duration-150 ${
                      isSelected ? 'bg-forest text-snow' : i === active ? 'bg-lake-pale' : ''
                    } ${isSelected && i === active ? 'ring-2 ring-inset ring-snow/60' : ''}`}
                  >
                    <span className="min-w-0 flex-1 font-medium">{c.label}</span>
                    {c.detail && <span className={`shrink-0 text-[0.95rem] ${isSelected ? '' : 'text-soft'}`}>{c.detail}</span>}
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
