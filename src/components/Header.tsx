import { useEffect, useState } from 'react'

const links = [['Stay', '#stay'], ['Dining', '#dining'], ['Marina', '#marina'], ['Explore', '#explore'], ['About', '#about']]

const bar = 'absolute left-0 h-0.5 w-full rounded-full bg-current transition-[translate,rotate,scale,opacity] duration-300 ease-in-out'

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
    <header className="sticky top-0 z-40 border-b border-forest/15 bg-snow">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-4">
        <a href="#top" className="flex min-w-0 items-center gap-2.5 text-forest">
          <img src={`${import.meta.env.BASE_URL}images/logo.png`} width="190" height="163" alt="" className="h-[3.75rem] w-auto shrink-0" />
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
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="-mr-2.5 grid h-12 w-12 shrink-0 place-items-center rounded-full text-forest transition-colors hover:bg-mist lg:hidden"
        >
          <span aria-hidden="true" className="relative block h-[18px] w-[26px]">
            <span className={`${bar} top-0 ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`${bar} top-2 ${open ? 'scale-x-0 opacity-0' : ''}`} />
            <span className={`${bar} top-4 ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </span>
        </button>
      </div>
      <nav id="mobile-menu" aria-label="Main" inert={!open} className={`absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-forest/15 bg-snow shadow-lg transition-[opacity,translate,visibility] duration-300 ease-out lg:hidden ${open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-3 opacity-0'}`}>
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
