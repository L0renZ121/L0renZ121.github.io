import { useEffect } from 'react'

/** Scroll progress, active nav link, cursor spotlight and magnetic buttons. */
export function usePremiumEffects() {
  useEffect(() => {
    const shell = document.querySelector<HTMLElement>('.site-shell')
    if (!shell) return
    const controller = new AbortController()
    const { signal } = controller
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      shell.style.setProperty('--progress', String(max > 0 ? window.scrollY / max : 0))
      shell.classList.toggle('is-scrolled', window.scrollY > 12)
      let current = ''
      shell.querySelectorAll<HTMLElement>('main section[id]').forEach((section) => {
        if (section.getBoundingClientRect().top < window.innerHeight * 0.4) current = `#${section.id}`
      })
      shell.querySelectorAll('.main-nav a').forEach((link) => link.classList.toggle('is-current', link.getAttribute('href') === current))
    }
    window.addEventListener('scroll', onScroll, { passive: true, signal })
    onScroll()

    let magnet: HTMLElement | null = null
    shell.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') return
      const target = event.target as Element
      const card = target.closest<HTMLElement>('.project-card, .skill-group, .contact-inner')
      if (card) {
        const box = card.getBoundingClientRect()
        card.style.setProperty('--mx', `${event.clientX - box.left}px`)
        card.style.setProperty('--my', `${event.clientY - box.top}px`)
      }
      if (calm) return
      const button = target.closest<HTMLElement>('.button, .contact-cta')
      if (magnet && magnet !== button) magnet.style.translate = ''
      magnet = button
      if (button) {
        const box = button.getBoundingClientRect()
        button.style.translate = `${(event.clientX - box.left - box.width / 2) * 0.12}px ${(event.clientY - box.top - box.height / 2) * 0.2}px`
      }
    }, { signal })
    shell.addEventListener('pointerleave', () => { if (magnet) magnet.style.translate = '' }, { signal })

    return () => controller.abort()
  }, [])
}
