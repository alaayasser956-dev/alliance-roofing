import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { RoofEdge } from '@/components/ui/roof-edge'
import { problems } from '@/content'
import { cn } from '@/lib/utils'

export function Problems({ onAsk }: { onAsk: (job: string) => void }) {
  const [at, setAt] = useState(0)
  const p = problems[at]
  return (
    <section
      id="services"
      className="relative overflow-x-clip transition-colors duration-500 ease-out lg:min-h-svh"
      style={{ backgroundColor: p.colour }}
    >
      <RoofEdge colour={p.colour} band="#ffffff" className="[&_path]:transition-[fill] [&_path]:duration-500" />
      {/* The picture stands on the bottom of the section and changes with the answer. */}
      <div className="pointer-events-none absolute -right-[4%] bottom-0 hidden h-[80%] w-[55%] overflow-hidden lg:block">
        <AnimatePresence initial={false}>
          <motion.img
            key={p.title}
            src={p.image.src}
            alt={p.image.alt}
            initial={{ translateX: '35%', opacity: 0 }}
            animate={{ translateX: '0%', opacity: 1 }}
            exit={{ translateY: '30%', opacity: 0, transition: { duration: 0.25, ease: 'easeIn' } }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            className={cn('absolute right-0 bottom-0 size-full origin-bottom-left object-contain object-right-bottom', p.job === 'Skylight' && 'scale-140')}
          />
        </AnimatePresence>
      </div>
      <div className="wrap relative pt-14 pb-20 md:pt-20 lg:pb-24">
        <h2 className="text-2xl font-semibold">What’s wrong with it?</h2>
        <div className="mt-8 lg:w-[52%]">
          {problems.map((x, i) => (
            <div key={x.title}>
              <h3>
                <button
                  type="button"
                  aria-expanded={i === at}
                  aria-controls={`problem-${i}`}
                  onClick={() => setAt(i)}
                  className={cn(
                    'display w-full cursor-pointer py-2.5 text-left text-[clamp(1.65rem,2.8vw,3.1rem)] transition-opacity duration-200',
                    i === at ? 'opacity-100' : 'opacity-55 hover:opacity-100',
                  )}
                >
                  {x.title}
                </button>
              </h3>
              <div
                id={`problem-${i}`}
                inert={i !== at}
                className={cn('grid transition-[grid-template-rows] duration-400 ease-out-strong', i === at ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}
              >
                <div className="overflow-hidden max-lg:-mr-5 md:max-lg:-mr-10">
                  <div className="max-w-md pt-1 pr-5 pb-7">
                    <p className="text-lg leading-relaxed">{x.body}</p>
                    <a
                      href="#quote"
                      onClick={() => onAsk(x.job)}
                      className="group mt-4 inline-flex items-center gap-2 py-1 text-lg font-semibold underline decoration-2 underline-offset-6"
                    >
                      Ask us to look at it
                      <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                  <img src={x.image.src} alt={x.image.alt} loading="lazy" className="mb-6 h-[62vw] w-full object-contain object-right-bottom lg:hidden" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
