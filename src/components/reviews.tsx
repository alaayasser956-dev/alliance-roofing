import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import villa from '@/assets/photo/villa.webp'
import { business, reviews } from '@/content'

export function Reviews() {
  const [at, setAt] = useState(0)
  const r = reviews[at]
  const go = (by: number) => setAt((at + by + reviews.length) % reviews.length)
  const arrow = 'grid size-13 cursor-pointer place-items-center border border-ink/30 transition-[border-color,transform] duration-150 hover:border-ink active:scale-95'
  return (
    <section id="reviews" className="bg-stone lg:grid lg:min-h-svh lg:grid-cols-[38fr_62fr]">
      <div className="relative h-80 lg:h-auto">
        <img src={villa} alt="Victorian brick house with a steep slate gable" loading="lazy" className="absolute inset-0 size-full object-cover object-[50%_18%]" />
      </div>
      <div className="flex flex-col justify-between gap-12 px-5 py-16 md:px-10 md:py-24 lg:px-[6vw]">
        <h2 className="text-xl font-semibold">What Sheffield says</h2>
        <div className="grid min-h-[24rem] items-center md:min-h-[22rem]" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12, transition: { duration: 0.15 } }}
              transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
            >
              <blockquote className="display text-[clamp(1.7rem,3.3vw,3.4rem)] leading-[1.14] text-balance">“{r.text}”</blockquote>
              <figcaption className="mt-8 text-lg">
                <span className="block font-semibold">{r.name}</span>
                <span className="text-muted">{r.job}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" className={arrow} aria-label="Previous review" onClick={() => go(-1)}>
            <ArrowLeft aria-hidden className="size-5" />
          </button>
          <button type="button" className={arrow} aria-label="Next review" onClick={() => go(1)}>
            <ArrowRight aria-hidden className="size-5" />
          </button>
          <a href={business.reviews} target="_blank" rel="noreferrer" className="ml-3 py-3 font-semibold underline underline-offset-6">
            Read them all on Google
          </a>
        </div>
      </div>
    </section>
  )
}
