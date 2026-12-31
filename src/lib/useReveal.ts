import { useEffect } from 'react'

const targets = 'main > section:not(#top) h2, #stay form, #accommodations ul.grid > li, #dining dl, #marina figure, #explore article, #about figure'

/** Lets blocks rise in once as they are scrolled to. Without this effect everything is simply visible. */
export function useReveal() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const waiting = [...document.querySelectorAll<HTMLElement>(targets)].filter((el) => el.getBoundingClientRect().top > innerHeight)
    const observer = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        const el = e.target as HTMLElement
        el.style.animationDelay = `${Math.min(i, 3) * 80}ms`
        el.dataset.reveal = 'in'
        observer.unobserve(el)
      })
    }, { rootMargin: '0px 0px -8% 0px' })
    waiting.forEach((el) => { el.dataset.reveal = 'wait'; observer.observe(el) })
    return () => {
      observer.disconnect()
      waiting.forEach((el) => delete el.dataset.reveal)
    }
  }, [])
}
