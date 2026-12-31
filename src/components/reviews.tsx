import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import rooftops from '@/assets/cut/rooftops.webp'
import { business, reviews } from '@/content'
import { cn } from '@/lib/utils'

export function Reviews() {
  const [at, setAt] = useState(0)
  const r = reviews[at]
  return (
    <section id="reviews" className="relative overflow-hidden bg-brand text-white">
      <div className="wrap pt-20 md:pt-28">
        <div className="grid min-h-[19rem] items-start md:min-h-[27rem]" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.blockquote
              key={r.name}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16, transition: { duration: 0.15 } }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              className="display max-w-[25ch] text-[clamp(1.75rem,4.5vw,4.9rem)] leading-[1.1]"
            >
              “{r.text}”
            </motion.blockquote>
          </AnimatePresence>
        </div>
        <div className="mt-10 flex gap-x-9 gap-y-1 max-lg:flex-col lg:justify-between" role="group" aria-label="Choose a review">
          {reviews.map((x, i) => (
            <button
              key={x.name}
              type="button"
              aria-pressed={i === at}
              onClick={() => setAt(i)}
              className={cn('cursor-pointer py-2.5 text-left transition-colors duration-200', i === at ? 'text-leaf' : 'text-white/80 hover:text-white')}
            >
              <span className="block text-lg font-semibold">{x.name}</span>
              <span className="text-base max-lg:hidden">{x.job}</span>
            </button>
          ))}
        </div>
        <a href={business.reviews} target="_blank" rel="noreferrer" className="mt-8 inline-block py-2 text-lg font-semibold underline decoration-2 underline-offset-6">
          Read them all on Google
        </a>
      </div>
      <img src={rooftops} alt="" loading="lazy" className="-mb-px mt-4 h-56 w-full object-cover object-[60%_0%] md:-mt-10 md:h-[33vw]" />
    </section>
  )
}
