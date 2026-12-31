import { useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { cn } from '@/lib/utils'

interface Picture {
  src: string
  alt: string
  /** Position and size of the picture before the zoom. */
  place: string
  /** How far it has grown by the end. Bigger reads as nearer. */
  scale: number
}

function Around({ picture, progress }: { picture: Picture; progress: MotionValue<number> }) {
  const scale = useTransform(progress, [0, 0.72], [1, picture.scale])
  return (
    <motion.div style={{ scale }} className="absolute inset-0 grid place-items-center">
      <img src={picture.src} alt={picture.alt} loading="lazy" className={cn('relative object-cover', picture.place)} />
    </motion.div>
  )
}

// The camera pushes through a ring of photos into the middle one until it fills the screen.
// Same idea as Zoom Parallax (21st.dev/@shaban/components/zoom-parallax), written for this page.
export function ZoomParallax({ center, around, children }: { center: { src: string; alt: string }; around: Picture[]; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  // The middle picture is a full screen layer behind a closing window, so it stays sharp and never overshoots.
  const clipPath = useTransform(scrollYProgress, [0, 0.72], ['inset(33% 33% 33% 33%)', 'inset(0% 0% 0% 0%)'])
  const inner = useTransform(scrollYProgress, [0, 0.72], [1.25, 1])
  const shade = useTransform(scrollYProgress, [0.6, 0.8], [0, 1])
  const copyY = useTransform(scrollYProgress, [0.66, 0.84], [60, 0])

  if (reduce) {
    return (
      <div className="relative">
        <img src={center.src} alt={center.alt} className="absolute inset-0 size-full object-cover" />
        <div className="relative bg-ink/75 py-28 text-white">{children}</div>
      </div>
    )
  }

  return (
    <div ref={ref} className="relative h-[320svh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        {around.map((p) => (
          <Around key={p.src} picture={p} progress={scrollYProgress} />
        ))}
        <motion.div style={{ clipPath }} className="absolute inset-0">
          <motion.img src={center.src} alt={center.alt} loading="lazy" style={{ scale: inner }} className="size-full object-cover" />
          <motion.div style={{ opacity: shade }} className="absolute inset-0 bg-linear-to-t from-ink via-ink/75 to-ink/25" />
        </motion.div>
        <motion.div style={{ opacity: shade, y: copyY }} className="absolute inset-0 flex items-end pb-14 text-white md:pb-20">
          {children}
        </motion.div>
      </div>
    </div>
  )
}
