import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'

/** Words darken one after another as the block moves up the screen. */
export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = text.split(' ')
  if (reduce) return <p className={className}>{text}</p>
  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <Word key={i} progress={scrollYProgress} from={i / words.length} to={(i + 1.5) / words.length}>
          {word}
        </Word>
      ))}
    </p>
  )
}

function Word({ children, progress, from, to }: { children: string; progress: MotionValue<number>; from: number; to: number }) {
  const opacity = useTransform(progress, [from, Math.min(to, 1)], [0.18, 1])
  return (
    <>
      <motion.span style={{ opacity }}>{children}</motion.span>{' '}
    </>
  )
}
