import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'

// Light rain over the hero. Stops drawing when it is off screen.
export function Rain({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || reduce) return
    let frame = 0
    let last = 0
    let w = 0
    let h = 0
    let drops: { x: number; y: number; z: number }[] = []

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      drops = Array.from({ length: Math.round((w * h) / 7000) }, () => ({ x: Math.random() * (w + 80), y: Math.random() * h, z: 0.35 + Math.random() * 0.65 }))
    }
    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      ctx.clearRect(0, 0, w, h)
      for (const d of drops) {
        const speed = 950 * d.z
        d.y += speed * dt
        d.x -= speed * 0.1 * dt
        if (d.y > h) {
          d.y = -40
          d.x = Math.random() * (w + 80)
        }
        const len = 26 * d.z
        ctx.strokeStyle = `rgba(214,228,232,${0.34 * d.z})`
        ctx.lineWidth = d.z
        ctx.beginPath()
        ctx.moveTo(d.x, d.y)
        ctx.lineTo(d.x - len * 0.1, d.y + len)
        ctx.stroke()
      }
      frame = requestAnimationFrame(draw)
    }
    size()
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) {
        last = performance.now()
        frame = requestAnimationFrame(draw)
      }
    })
    seen.observe(canvas)
    window.addEventListener('resize', size)
    return () => {
      cancelAnimationFrame(frame)
      seen.disconnect()
      window.removeEventListener('resize', size)
    }
  }, [reduce])

  return <canvas ref={ref} aria-hidden className={className} />
}
