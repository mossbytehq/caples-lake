import { useEffect, useState } from 'react'

const links = [['Stay', '#stay'], ['Dining', '#dining'], ['Marina', '#marina'], ['Explore', '#explore'], ['About', '#about']]

export function Header() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      document.getElementById('menu-button')?.focus()
    }
    const wide = matchMedia('(min-width: 64rem)')
    const close = () => setOpen(false)
    addEventListener('keydown', onKey)
    wide.addEventListener('change', close)
    return () => { removeEventListener('keydown', onKey); wide.removeEventListener('change', close) }
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-forest/15 bg-ivory">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-4">
        <a href="#top" className="flex min-w-0 items-center gap-2.5 text-forest">
          <svg viewBox="0 0 40 32" className="h-8 w-10 shrink-0" aria-hidden="true">
            <path d="M2 21 13 6l6 8 6-11 13 18z" fill="currentColor" />
            <path d="M2 25.500h36M8 30h24" stroke="#406b7d" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="font-serif text-[1.3rem] leading-none sm:text-2xl">Caples Lake Resort</span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="py-2 font-medium underline-offset-8 hover:underline">{label}</a>
          ))}
          <a href="#request" className="btn btn-forest">Request a stay</a>
        </nav>
        <button
          id="menu-button" type="button" aria-expanded={open} aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="min-h-11 shrink-0 rounded-full border border-forest/50 px-4 font-semibold text-forest lg:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      <nav id="mobile-menu" aria-label="Main" hidden={!open} className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-forest/15 bg-ivory shadow-lg lg:hidden">
        <div className="wrap grid pb-6 pt-2">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="border-b border-forest/15 py-3.5 font-serif text-2xl">{label}</a>
          ))}
          <a href="#request" onClick={() => setOpen(false)} className="btn btn-forest mt-5">Request a stay</a>
        </div>
      </nav>
    </header>
  )
}
