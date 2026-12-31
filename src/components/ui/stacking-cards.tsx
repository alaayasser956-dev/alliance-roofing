import { useEffect, useRef, useSyncExternalStore } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { cn } from '@/lib/utils'

// Adapted from "Stacking Cards" by @vora-aryan (Prestige UI, MIT License)
// https://21st.dev/@vora-aryan/components/prestige-stacking-cards
// Changed: native scrolling only, project colours, and a plain list on small or short screens.

export interface StackingCardItem {
  label: string
  title: string
  description: string
  meta: { label: string; value: string }[]
  image: { src: string; alt: string }
}

// Height of each card's top row. Covered cards leave exactly this much showing.
const HEAD = 52
const STEP = 0.025
const STACKS = '(min-width: 64rem) and (min-height: 46rem) and (prefers-reduced-motion: no-preference)'

function subscribe(callback: () => void) {
  const query = window.matchMedia(STACKS)
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}

export function StackingCards({ items, top = 40, className }: { items: StackingCardItem[]; top?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const stacks = useSyncExternalStore(subscribe, () => window.matchMedia(STACKS).matches, () => false)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  // Every card takes the height of the tallest so covered cards line up.
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-stack-card]'))
    const measure = () => {
      cards.forEach((card) => (card.style.minHeight = ''))
      if (!stacks) return
      const tallest = Math.max(...cards.map((card) => card.offsetHeight))
      cards.forEach((card) => (card.style.minHeight = `${tallest}px`))
    }
    measure()
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure)
    return () => window.removeEventListener('resize', measure)
  }, [stacks])

  const bring = (index: number) => {
    const slot = ref.current?.children[index] as HTMLElement | undefined
    if (!ref.current || !slot) return
    window.scrollTo({ top: window.scrollY + ref.current.getBoundingClientRect().top + index * slot.offsetHeight, behavior: 'smooth' })
  }

  return (
    <div ref={ref} className={cn('relative', !stacks && 'flex flex-col gap-6', className)}>
      {items.map((item, index) => (
        <Slot key={item.label} item={item} index={index} count={items.length} top={top} progress={scrollYProgress} stacks={stacks} onBring={bring} />
      ))}
    </div>
  )
}

interface SlotProps {
  item: StackingCardItem
  index: number
  count: number
  top: number
  progress: MotionValue<number>
  stacks: boolean
  onBring: (index: number) => void
}

function Slot({ item, index, count, top, progress, stacks, onBring }: SlotProps) {
  const ref = useRef<HTMLDivElement>(null)
  const last = count - 1
  const start = Math.min(index / last, 0.999)
  const scale = useTransform(progress, [start, 1], [1, 1 - (last - index) * STEP])
  const { scrollYProgress: arrival } = useScroll({ target: ref, offset: ['start end', 'start start'] })
  const zoom = useTransform(arrival, [0, 1], [1.25, 1])

  return (
    <div
      ref={ref}
      className={cn(stacks && 'pointer-events-none sticky top-0 h-svh')}
      style={stacks ? { paddingTop: top + index * HEAD } : undefined}
    >
      <motion.article
        data-stack-card
        className="pointer-events-auto flex origin-top flex-col overflow-clip rounded-xl border border-line bg-white"
        style={stacks ? { scale } : undefined}
      >
        {stacks && (
          <button
            type="button"
            tabIndex={-1}
            aria-hidden
            onClick={() => onBring(index)}
            className="shrink-0 cursor-pointer border-b border-line px-8 text-left font-semibold transition-colors hover:text-brand"
            style={{ height: HEAD }}
          >
            {item.label}
          </button>
        )}
        <div className="grid flex-1 md:grid-cols-[5fr_7fr]">
          <div className="flex flex-col p-6 lg:p-8">
            {!stacks && <p className="mb-3 font-semibold text-brand">{item.label}</p>}
            <h3 className="display text-3xl leading-[1.08] lg:text-4xl">{item.title}</h3>
            <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-muted">{item.description}</p>
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 md:mt-auto md:pt-10">
              {item.meta.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-sm text-muted">{fact.label}</dt>
                  <dd className="mt-1 font-semibold">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative aspect-[16/10] overflow-clip bg-mist md:aspect-auto md:min-h-96">
            <motion.img
              src={item.image.src}
              alt={item.image.alt}
              loading="lazy"
              className="absolute inset-0 size-full object-cover"
              style={stacks ? { scale: zoom } : undefined}
            />
          </div>
        </div>
      </motion.article>
    </div>
  )
}
