import { useState } from 'react'
import { motion } from 'motion/react'
import { services } from '@/content'

function Entry({ index, onActive }: { index: number; onActive: (i: number) => void }) {
  const s = services[index]
  return (
    <motion.li
      onViewportEnter={() => onActive(index)}
      viewport={{ margin: '-50% 0px -50% 0px' }}
      className="flex flex-col justify-center py-10 lg:min-h-[86svh] lg:py-0"
    >
      <img
        src={s.image.src}
        alt={s.image.alt}
        loading="lazy"
        style={{ objectPosition: s.image.position }}
        className="mb-7 aspect-[4/3] w-full object-cover lg:hidden"
      />
      <h3 className="display text-4xl md:text-6xl">{s.title}</h3>
      <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-white/80 md:text-xl md:leading-relaxed">{s.body}</p>
      <ul className="mt-7 max-w-md">
        {s.points.map((p) => (
          <li key={p} className="border-t border-white/20 py-3 text-lg font-medium">
            {p}
          </li>
        ))}
      </ul>
    </motion.li>
  )
}

// Desktop: the photo holds still on the left and wipes to the next one as each service reaches the middle.
export function Services() {
  const [active, setActive] = useState(0)
  return (
    <section id="services" className="bg-ink text-white">
      <div className="lg:grid lg:grid-cols-[54fr_46fr]">
        <div className="hidden lg:block">
          <div className="sticky top-0 h-svh overflow-hidden">
            {services.map((s, i) => (
              <motion.img
                key={s.title}
                src={s.image.src}
                alt={i === active ? s.image.alt : ''}
                aria-hidden={i !== active}
                initial={false}
                animate={{ clipPath: i <= active ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)', scale: i <= active ? 1 : 1.12 }}
                transition={{ duration: 0.9, ease: [0.77, 0, 0.175, 1] }}
                style={{ objectPosition: s.image.position }}
                className="absolute inset-0 size-full object-cover"
              />
            ))}
          </div>
        </div>
        <div className="px-5 py-20 md:px-10 lg:px-[5vw] lg:py-0">
          <h2 className="text-xl font-semibold text-leaf lg:pt-28">What we do</h2>
          <ul>
            {services.map((s, i) => (
              <Entry key={s.title} index={i} onActive={setActive} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
