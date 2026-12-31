import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { gallery } from '@/content'
import { cn } from '@/lib/utils'

const DRIFT = [
  [60, -60],
  [-30, 90],
  [110, -110],
]

export function Gallery() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  return (
    <section id="work" className="wrap py-24 md:py-36">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 className="display text-4xl md:text-6xl">Our work</h2>
        <p className="max-w-[40ch] text-lg leading-relaxed text-muted">
          Photos from our jobs, some mid-build, because that’s where the quality is.
        </p>
      </div>
      <div ref={ref} className="mt-12 grid grid-cols-2 gap-4 md:mt-24 md:grid-cols-3 md:gap-6">
        {gallery.map((column, i) => (
          <Column key={i} progress={scrollYProgress} drift={DRIFT[i]} className={i === 2 ? 'max-md:col-span-2 max-md:grid max-md:grid-cols-3' : undefined}>
            {column.map((photo) => (
              <figure key={photo.caption}>
                <img src={photo.src} alt={photo.alt} loading="lazy" className="w-full rounded-lg object-cover" style={{ aspectRatio: photo.ratio }} />
                <figcaption className="mt-2 text-sm text-muted md:text-base">{photo.caption}</figcaption>
              </figure>
            ))}
          </Column>
        ))}
      </div>
    </section>
  )
}

function Column({ progress, drift, className, children }: { progress: MotionValue<number>; drift: number[]; className?: string; children: React.ReactNode }) {
  const reduce = useReducedMotion()
  const y = useTransform(progress, [0, 1], drift)
  // The drift is scaled down by a CSS variable on phones, where columns are short.
  const transform = useTransform(y, (v) => (reduce ? 'none' : `translateY(calc(${v}px * var(--drift)))`))
  return (
    <motion.div className={cn('flex flex-col gap-4 [--drift:0.15] md:gap-6 md:[--drift:1]', className)} style={{ transform }}>
      {children}
    </motion.div>
  )
}
