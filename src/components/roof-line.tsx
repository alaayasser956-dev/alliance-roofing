import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { cn } from '@/lib/utils'

/** The green roofline from the logo, drawn from left to right as it scrolls into view. */
export function RoofLine({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.95', 'end 0.4'] })
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1])
  // The chimney goes up once the line has passed underneath it.
  const chimney = useTransform(scrollYProgress, [0.62, 0.8], [0, 1])
  const chimneyOpacity = useTransform(scrollYProgress, [0.61, 0.62], [0, 1])
  return (
    <div ref={ref} className={cn('w-full', className)}>
      <svg aria-hidden viewBox="0 0 1440 170" fill="none" className="block w-full">
        <motion.path
          d="M850 86V24"
          stroke="var(--color-leaf)"
          strokeWidth="26"
          style={{ pathLength: reduce ? 1 : chimney, opacity: reduce ? 1 : chimneyOpacity }}
        />
        <motion.path
        d="M0 150H560L760 34L960 150H1440"
        stroke="var(--color-leaf)"
        strokeWidth="18"
        strokeLinejoin="miter"
        style={{ pathLength: reduce ? 1 : pathLength }}
      />
      </svg>
    </div>
  )
}
