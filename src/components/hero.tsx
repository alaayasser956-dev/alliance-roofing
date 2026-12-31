import { useRef } from 'react'
import { Phone } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import roofs from '@/assets/photo/hero-roofs.webp'
import sky from '@/assets/photo/hero-sky.webp'
import { Rain } from '@/components/rain'
import { ButtonLink } from '@/components/ui/button-link'
import { business } from '@/content'

const ease = [0.23, 1, 0.32, 1] as const

// Sky, headline and rooftops are three layers: on scroll the headline sinks behind the chimneys.
export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const titleY = useTransform(scrollYProgress, [0, 1], ['0svh', reduce ? '0svh' : '62svh'])
  const roofY = useTransform(scrollYProgress, [0, 1], ['0svh', reduce ? '0svh' : '14svh'])

  return (
    <section ref={ref} className="relative h-svh min-h-[40rem] overflow-hidden bg-ink text-white">
      <img src={sky} alt="" className="absolute inset-0 size-full object-cover brightness-[0.62]" />
      <motion.h1
        style={{ y: titleY }}
        className="display absolute inset-x-0 top-[13svh] text-center text-[clamp(4.4rem,21.5vw,9rem)] leading-[0.86] md:top-[14svh] md:text-[clamp(6rem,12.9vw,24rem)]"
      >
        <motion.span className="block" initial={{ opacity: 0, y: '35%' }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease }}>
          <span className="sr-only">Roofers in Sheffield: </span>
          Weather<br className="md:hidden" />proof
        </motion.span>
      </motion.h1>
      <motion.div style={{ y: roofY }} className="absolute inset-0">
        <img
          src={roofs}
          alt="Rooftops and brick chimneys under a heavy grey sky"
          fetchPriority="high"
          className="absolute inset-x-0 bottom-0 h-[90%] w-full object-cover object-[52%_100%] md:top-[calc(14svh-7.3vw)] md:bottom-auto md:h-[max(66.67vw,calc(86svh+7.3vw))]"
        />
        <div className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-ink via-ink/70 to-transparent" />
      </motion.div>
      <Rain className="absolute inset-0 size-full" />

      <motion.div
        className="absolute inset-x-0 bottom-0"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.35, ease }}
      >
        <div className="wrap flex flex-col gap-7 pb-8 md:pb-12 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-[30ch] text-2xl leading-snug font-medium md:text-3xl">
            Sheffield’s family roofers, with over 46 years of keeping the rain out.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#contact">Get a free quote</ButtonLink>
            <ButtonLink href={business.mobile.href} variant="ghost">
              <Phone aria-hidden className="size-4.5" /> {business.mobile.label}
            </ButtonLink>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
