import { useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'
import { jobs } from '@/content'

/** The company's own job photos, each in a gable, standing in a row like a street. */
export function Street() {
  const row = useRef<HTMLUListElement>(null)
  const go = (by: number) => row.current?.scrollBy({ left: by * Math.min(row.current.clientWidth * 0.7, 700), behavior: 'smooth' })
  const arrow =
    'grid size-14 cursor-pointer place-items-center rounded-full bg-ink text-white transition-[background-color,transform] duration-150 hover:bg-brand active:scale-95'
  return (
    <section id="work" className="overflow-hidden bg-clay">
      <div className="wrap flex flex-wrap items-end justify-between gap-6 pt-20 md:pt-28">
        <h2 className="display text-[clamp(2.7rem,7vw,7.5rem)]">
          A street of
          <br />
          our own work
        </h2>
        <div className="flex gap-3">
          <button type="button" aria-label="Earlier photos" className={arrow} onClick={() => go(-1)}>
            <ArrowLeft aria-hidden className="size-6" />
          </button>
          <button type="button" aria-label="More photos" className={arrow} onClick={() => go(1)}>
            <ArrowRight aria-hidden className="size-6" />
          </button>
        </div>
      </div>
      <ul
        ref={row}
        tabIndex={0}
        aria-label="Photos of our jobs"
        className="street mt-10 flex bg-[linear-gradient(to_top,var(--color-ink)_4rem,transparent_4rem)] snap-x scroll-px-5 items-end gap-3 overflow-x-auto px-5 pt-4 text-[clamp(0.66rem,1.1vw,1.15rem)] md:scroll-px-10 md:gap-4 md:px-10 2xl:px-[calc((100vw-96rem)/2+2.5rem)]"
      >
        {jobs.map((j, i) => (
          <motion.li
            key={j.caption}
            initial={{ y: '45%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.9, delay: Math.min(i, 4) * 0.07, ease: [0.23, 1, 0.32, 1] }}
            className="shrink-0 snap-start"
            style={{ width: `${j.w}em` }}
          >
            <img
              src={j.src}
              alt={j.alt}
              loading="lazy"
              className="w-full object-cover"
              style={{ height: `${j.h}em`, clipPath: `polygon(0 ${j.w * 0.3}em, 50% 0, 100% ${j.w * 0.3}em, 100% 100%, 0 100%)` }}
            />
            <p className="flex h-16 items-center text-base font-medium text-white">{j.caption}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
