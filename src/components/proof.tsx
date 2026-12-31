import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import boarded from '@/assets/jobs/boarded.webp'
import finished from '@/assets/jobs/finished.webp'
import { ImageComparison } from '@/components/ui/image-comparison'

export function Proof() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['18%', '-18%'])
  return (
    <section ref={ref} className="overflow-hidden bg-ink text-white">
      <div className="wrap grid items-center gap-x-[6vw] gap-y-14 py-20 md:py-32 lg:grid-cols-[minmax(0,36rem)_1fr]">
        <div>
          <ImageComparison
            className="aspect-[20/21] w-full rounded-3xl"
            before={{ src: boarded, alt: 'Our flat roof with new boards taped, before the fibreglass', label: 'Boarded' }}
            after={{ src: finished, alt: 'The same roof finished in fibreglass', label: 'Finished' }}
          />
          <p className="mt-4 text-lg text-white/80">One of our own flat roofs. Drag to finish it.</p>
        </div>
        <div>
          <motion.p style={{ y }} className="display text-[clamp(11rem,33vw,34rem)] leading-[0.8] tracking-[-0.06em] text-leaf">
            20
          </motion.p>
          <h2 className="display mt-8 max-w-[14ch] text-[clamp(1.9rem,3.6vw,3.8rem)]">years’ guarantee on every flat roof</h2>
          <p className="mt-6 max-w-md text-xl leading-relaxed">
            In writing. Repairs come with 10 years, insurance backed, so you’re covered whatever happens to us.
          </p>
        </div>
      </div>
    </section>
  )
}
