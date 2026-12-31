import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  cubicBezier,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react'

// Adapted from "Aperture Scroll Hero" by @deliverwebsite
// https://21st.dev/@deliverwebsite/components/aperture-scroll-hero
// Changed: the window is a gable (from the logo) instead of a rounded box, and it opens onto a photo.

const OPEN_BY = 0.7
const OPEN_EASE = cubicBezier(0.6, 0, 0.3, 1)
// The house fills this share of the photo, measured from the bottom. The rest is sky.
const HOUSE_SHARE = 0.4

interface Box {
  left: number
  right: number
  top: number
  bottom: number
  width: number
  height: number
}

export interface ApertureHeroProps {
  titleStart: string
  titleEnd: string
  image: { src: string; alt: string; width: number; height: number }
  /** Shown under the headline before scrolling. */
  intro: ReactNode
  /** Shown over the photo once it is open. */
  children: ReactNode
}

export function ApertureHero({ titleStart, titleEnd, image, intro, children }: ApertureHeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const slotRef = useRef<HTMLSpanElement>(null)
  const reduce = useReducedMotion()
  const slot = useMotionValue<Box | null>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const openness = useTransform(scrollYProgress, [0, OPEN_BY], [0, 1], { ease: OPEN_EASE })

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const measure = () => {
      const s = stage.getBoundingClientRect()
      const h = slotRef.current?.getBoundingClientRect()
      if (!h) return
      slot.set({
        left: h.left - s.left,
        right: h.right - s.left,
        top: h.top - s.top,
        bottom: h.bottom - s.top,
        width: s.width,
        height: s.height,
      })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(stage)
    if (slotRef.current?.parentElement) observer.observe(slotRef.current.parentElement)
    return () => observer.disconnect()
  }, [slot, reduce])

  // Five points: two feet, two eaves and the ridge. They travel out to the corners of the stage.
  const clipPath = useTransform(() => {
    const b = slot.get()
    const o = openness.get()
    if (!b) return 'inset(50%)'
    const mix = (from: number, to: number) => `${(from + (to - from) * o).toFixed(1)}px`
    const eave = b.top + (b.bottom - b.top) * 0.45
    return `polygon(${mix(b.left, 0)} ${mix(b.bottom, b.height)}, ${mix(b.left, 0)} ${mix(eave, 0)}, ${mix((b.left + b.right) / 2, b.width / 2)} ${mix(b.top, 0)}, ${mix(b.right, b.width)} ${mix(eave, 0)}, ${mix(b.right, b.width)} ${mix(b.bottom, b.height)})`
  })

  // While shut, the photo is shrunk so the whole house sits inside the window.
  const photo = useTransform(() => {
    const b = slot.get()
    const o = openness.get()
    if (!b) return 'none'
    const house = Math.max(b.width / image.width, b.height / image.height) * image.height * HOUSE_SHARE
    const scale = ((b.bottom - b.top) * 1.12) / house
    const y = b.bottom - b.height + 4
    const x = (b.left + b.right) / 2 - b.width / 2
    return `translate(${x * (1 - o)}px, ${y * (1 - o)}px) scale(${scale + (1 - scale) * o})`
  })

  const startX = useTransform(openness, [0, 1], ['0vw', '-40vw'])
  const endX = useTransform(openness, [0, 1], ['0vw', '40vw'])
  const titleOpacity = useTransform(openness, [0, 0.5], [1, 0])
  const pitchOpacity = useTransform(scrollYProgress, [0.52, 0.7], [0, 1])
  const pitchY = useTransform(scrollYProgress, [0.52, 0.7], [28, 0])
  const [open, setOpen] = useState(false)
  useMotionValueEvent(scrollYProgress, 'change', (v) => setOpen(v > 0.55))

  const title = 'display text-center text-[clamp(3rem,6.6vw,6.5rem)]'
  const img = (
    <img
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      fetchPriority="high"
      className="h-full w-full object-cover object-[62%_100%]"
    />
  )

  if (reduce) {
    return (
      <section>
        <div className="wrap flex flex-col items-center pt-36 pb-16">
          <h1 className={title}>
            {titleStart} {titleEnd}
          </h1>
          <div className="mt-8">{intro}</div>
        </div>
        <div className="relative h-[90svh]">
          <div className="absolute inset-0">{img}</div>
          <div className="wrap relative pt-14">{children}</div>
        </div>
      </section>
    )
  }

  return (
    <section ref={sectionRef} className="relative h-[260svh]">
      <div ref={stageRef} className="sticky top-0 h-svh overflow-hidden">
        <div className="flex h-full flex-col items-center justify-center px-5 pt-24 pb-6 lg:pt-20 lg:pb-[10svh]">
          <h1 className={`${title} flex flex-col items-center gap-4 lg:flex-row lg:gap-8`}>
            <motion.span className="whitespace-nowrap" style={{ x: startX, opacity: titleOpacity }}>
              {titleStart}
            </motion.span>
            <span ref={slotRef} aria-hidden className="h-[min(11rem,22svh)] w-[min(15rem,30svh)] shrink-0 lg:h-[14vw] lg:max-h-56 lg:w-[17vw] lg:max-w-72" />
            <motion.span className="whitespace-nowrap" style={{ x: endX, opacity: titleOpacity }}>
              {titleEnd}
            </motion.span>
          </h1>
          <motion.div inert={open} className="mt-6 lg:mt-10" style={{ opacity: titleOpacity }}>
            {intro}
          </motion.div>
        </div>
        <motion.div className="pointer-events-none absolute inset-0" style={{ clipPath }}>
          <motion.div className="h-full w-full origin-bottom" style={{ transform: photo }}>
            {img}
          </motion.div>
        </motion.div>
        <motion.div
          inert={!open}
          className="absolute inset-x-0 top-0"
          style={{ opacity: pitchOpacity, y: pitchY }}
        >
          <div className="wrap pt-[clamp(2rem,8svh,5rem)]">{children}</div>
        </motion.div>
      </div>
    </section>
  )
}
