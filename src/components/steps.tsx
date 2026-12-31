import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { steps } from '@/content'
import { cn } from '@/lib/utils'

/** The logo's roofline draws itself over the four steps, which sit under it like rooms in a house. */
export function Steps() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.95'] })
  const drawn = useTransform(scrollYProgress, [0, 0.7], reduce ? [1, 1] : [0, 1])
  const chimney = useTransform(scrollYProgress, [0.42, 0.55], reduce ? [0, 0] : [120, 0])
  return (
    <section ref={ref} id="how" className="relative overflow-hidden bg-white">
      <div className="wrap pt-20 md:pt-28">
        <h2 className="display text-[clamp(2.7rem,7vw,7.5rem)]">
          One price.
          <br />
          One guarantee.
        </h2>
      </div>
      <div className="relative mt-10 lg:mt-[1vw]">
        <svg aria-hidden viewBox="0 0 1440 420" className="block w-full overflow-visible lg:absolute lg:inset-x-0 lg:top-0">
          <clipPath id="above">
            <path d="M0-300H1440V410L740 60L0 410Z" />
          </clipPath>
          <g clipPath="url(#above)">
            <motion.path d="M1000 70L1064 102V260H1000Z" fill="#9fc53d" style={{ y: chimney }} />
          </g>
          <motion.path
            d="M-60 330H160L700 60Q720 50 740 60L1280 330H1500"
            fill="none"
            stroke="#9fc53d"
            strokeWidth="40"
            style={{ pathLength: drawn }}
          />
        </svg>
        <ol className="wrap grid gap-x-8 gap-y-10 pb-24 max-lg:mt-10 sm:grid-cols-2 lg:grid-cols-4 lg:pt-[18.5vw] lg:pb-28">
          {steps.map((s, i) => (
            <li key={s.title} className={cn((i === 0 || i === 3) && 'lg:pt-[8.5vw]')}>
              <h3 className="display text-[clamp(1.6rem,2.3vw,2.4rem)]">{s.title}</h3>
              <p className="mt-3 max-w-xs text-xl leading-snug">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
