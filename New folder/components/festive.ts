import { useEffect } from 'react'
import './festive.css'

/** Holiday layer: runs 1 Dec to 6 Jan (visitor's clock), then switches itself off. */
export function useFestiveEffects() {
  useEffect(() => {
    const now = new Date()
    const month = now.getMonth()
    const day = now.getDate()
    if (!(month === 11 || (month === 0 && day <= 6))) return
    const shell = document.querySelector<HTMLElement>('.site-shell')
    const header = shell?.querySelector<HTMLElement>('.site-header')
    if (!shell || !header) return

    const lights = document.createElement('div')
    lights.className = 'festive-lights'
    lights.setAttribute('aria-hidden', 'true')
    lights.innerHTML = '<i></i>'.repeat(32)
    header.appendChild(lights)

    const greeting = document.createElement('div')
    greeting.className = 'festive-greeting'
    greeting.textContent = month === 11 && day <= 26 ? '✦ Merry Christmas' : '✦ Happy New Year 2027'
    shell.appendChild(greeting)

    const cleanupDom = () => { lights.remove(); greeting.remove() }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return cleanupDom

    const canvas = document.createElement('canvas')
    canvas.className = 'festive-canvas'
    canvas.setAttribute('aria-hidden', 'true')
    shell.appendChild(canvas)
    const ctx = canvas.getContext('2d')
    if (!ctx) return () => { canvas.remove(); cleanupDom() }

    let width = 0
    let height = 0
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const flakes = Array.from({ length: window.innerWidth < 680 ? 35 : 80 }, () => ({
      x: Math.random() * width, y: Math.random() * height,
      r: Math.random() * 2 + 0.6, speed: Math.random() * 0.5 + 0.25, phase: Math.random() * 6.3,
    }))
    let sparks: { x: number; y: number; vx: number; vy: number; life: number }[] = []
    let nextBurst = 3500
    let frame = 0
    let last = performance.now()

    const draw = (time: number) => {
      const step = Math.min((time - last) / 16.7, 3)
      nextBurst -= time - last
      last = time
      ctx.clearRect(0, 0, width, height)
      const dark = shell.dataset.theme !== 'light'

      ctx.fillStyle = dark ? '#f2f0ea' : '#a88c5c'
      for (const flake of flakes) {
        flake.y += flake.speed * step
        flake.x += Math.sin(time / 1400 + flake.phase) * 0.25 * step
        if (flake.y > height + 4) { flake.y = -4; flake.x = Math.random() * width }
        ctx.globalAlpha = 0.2 + flake.r / 6
        ctx.beginPath()
        ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2)
        ctx.fill()
      }

      if (nextBurst <= 0) {
        nextBurst = 5000 + Math.random() * 4000
        const x = width * (0.12 + Math.random() * 0.76)
        const y = height * (0.14 + Math.random() * 0.3)
        for (let n = 0; n < 44; n++) {
          const angle = (n / 44) * Math.PI * 2
          const power = 1.2 + Math.random() * 2
          sparks.push({ x, y, vx: Math.cos(angle) * power, vy: Math.sin(angle) * power, life: 1 })
        }
      }

      ctx.strokeStyle = dark ? '#e6cb98' : '#9a7a44'
      ctx.lineWidth = 1.4
      for (const spark of sparks) {
        spark.vx *= 0.975
        spark.vy = spark.vy * 0.975 + 0.025 * step
        spark.x += spark.vx * step
        spark.y += spark.vy * step
        spark.life -= 0.012 * step
        ctx.globalAlpha = Math.max(spark.life, 0) * 0.75
        ctx.beginPath()
        ctx.moveTo(spark.x, spark.y)
        ctx.lineTo(spark.x - spark.vx * 4, spark.y - spark.vy * 4)
        ctx.stroke()
      }
      sparks = sparks.filter((spark) => spark.life > 0)
      frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      canvas.remove()
      cleanupDom()
    }
  }, [])
}
