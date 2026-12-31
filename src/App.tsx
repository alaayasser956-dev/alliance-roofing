import { useRef } from 'react'
import { Phone, Plus } from 'lucide-react'
import { MotionConfig, motion, useScroll, useTransform } from 'motion/react'
import logoLight from '@/assets/logo-light.svg'
import chimneys from '@/assets/photo/chimneys.webp'
import aerial from '@/assets/photo/aerial.webp'
import dormers from '@/assets/photo/dormers.webp'
import gable from '@/assets/photo/gable.webp'
import ladybower from '@/assets/photo/ladybower.webp'
import rafters from '@/assets/photo/rafters.webp'
import rain from '@/assets/photo/rain.webp'
import roofer from '@/assets/photo/roofer.webp'
import skylights from '@/assets/photo/skylights.webp'
import stack from '@/assets/photo/stack.webp'
import { Hero } from '@/components/hero'
import { Jobs } from '@/components/jobs'
import { QuoteForm } from '@/components/quote-form'
import { Rain } from '@/components/rain'
import { Reviews } from '@/components/reviews'
import { Services } from '@/components/services'
import { ButtonLink } from '@/components/ui/button-link'
import { ScrollWords } from '@/components/ui/scroll-words'
import { ZoomParallax } from '@/components/ui/zoom-parallax'
import { areas, business, faqs, layers, steps } from '@/content'

const year = new Date().getFullYear()

const nav = [
  { label: 'Services', href: '#services' },
  { label: 'Our work', href: '#work' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Questions', href: '#questions' },
  { label: 'Areas', href: '#areas' },
]

const rise = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-12% 0px' },
} as const
const ease = [0.23, 1, 0.32, 1] as const

function Header() {
  return (
    // Sits over the hero and scrolls away with the page.
    <header className="absolute inset-x-0 top-0 z-20 text-white">
      <div className="wrap flex items-center justify-between gap-6 py-5 md:py-7">
        <a href="#" aria-label="Alliance Roofing Services, home">
          <img src={logoLight} alt="Alliance Roofing Services" width={110} height={64} className="h-12 w-auto md:h-16" />
        </a>
        <nav aria-label="Main" className="hidden gap-9 lg:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="py-2 font-medium underline-offset-8 hover:underline">
              {item.label}
            </a>
          ))}
        </nav>
        <a href={business.freephone.href} className="flex items-center gap-2 py-2 font-semibold whitespace-nowrap tabular-nums underline-offset-8 hover:underline">
          <span className="hidden sm:inline">Freephone</span> {business.freephone.label}
        </a>
      </div>
    </header>
  )
}

function About() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="wrap relative z-10 pt-24 md:pt-40">
        <ScrollWords
          className="display max-w-[20ch] text-[clamp(2.3rem,5.6vw,6rem)] leading-[1.04]"
          text="We look at your roof for free, tell you what it needs, and put the price in writing."
        />
        <dl className="mt-14 grid w-fit gap-x-16 gap-y-8 sm:grid-cols-2 md:mt-20">
          <div>
            <dt className="display text-5xl whitespace-nowrap md:text-6xl">20 years</dt>
            <dd className="mt-2 text-lg text-muted">guarantee on flat roofs</dd>
          </div>
          <div>
            <dt className="display text-5xl whitespace-nowrap md:text-6xl">10 years</dt>
            <dd className="mt-2 max-w-[24ch] text-lg text-muted">insurance backed guarantee on repairs</dd>
          </div>
        </dl>
      </div>
      {/* The photo has a pure white sky, so the chimneys stand straight on the page. */}
      <img
        src={chimneys}
        alt="Two brick chimneys with new lead flashing on a slate roof"
        loading="lazy"
        width={2000}
        height={1333}
        className="mt-[-4%] block w-full mix-blend-multiply md:mt-[-18%] lg:mt-[-21%]"
      />
    </section>
  )
}

function Urgent() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])
  return (
    <section ref={ref} className="relative flex min-h-svh items-end overflow-hidden bg-ink text-white">
      <motion.img src={rain} alt="Rain running off the edge of a roof at night" loading="lazy" style={{ y }} className="absolute inset-0 size-full scale-125 object-cover" />
      <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/40 to-ink/10" />
      <Rain className="absolute inset-0 size-full" />
      <div className="wrap relative pt-40 pb-16 md:pb-24">
        <h2 className="display text-[clamp(3.2rem,10.5vw,11rem)] leading-[0.92]">Water coming in?</h2>
        <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-[36ch] text-xl leading-relaxed md:text-2xl md:leading-relaxed">
            Ring now. We offer 24 hour assistance, for a slipped slate or half a roof.
          </p>
          <ButtonLink href={business.mobile.href} className="h-16 px-8 text-xl tabular-nums">
            <Phone aria-hidden className="size-5" /> {business.mobile.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

function Steps() {
  return (
    <section className="wrap py-24 md:py-40">
      <h2 className="display max-w-[14ch] text-5xl md:text-7xl">What happens when you ring</h2>
      <ol className="mt-14 md:mt-20">
        {steps.map((s, i) => (
          <motion.li
            key={s.title}
            {...rise}
            transition={{ duration: 0.7, ease }}
            className="grid items-baseline gap-x-10 gap-y-2 border-t border-ink/20 py-7 md:grid-cols-[5rem_1fr_1fr] md:py-10"
          >
            <span className="text-lg font-semibold text-muted tabular-nums">{i + 1}</span>
            <h3 className="display text-3xl md:text-5xl">{s.title}</h3>
            <p className="max-w-[40ch] text-lg leading-relaxed text-muted md:text-xl">{s.body}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  )
}

function Questions() {
  return (
    <section id="questions" className="wrap grid gap-12 py-24 md:py-40 lg:grid-cols-[5fr_7fr] lg:gap-20">
      <h2 className="display text-5xl md:text-7xl">Before you ring</h2>
      <div>
        {faqs.map((f) => (
          <details key={f.q} className="faq group border-t border-ink/20 last:border-b" name="faq">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-semibold md:text-2xl [&::-webkit-details-marker]:hidden">
              {f.q}
              <Plus aria-hidden className="size-6 shrink-0 transition-transform duration-300 ease-out-strong group-open:rotate-45" />
            </summary>
            <p className="max-w-[56ch] pb-8 text-lg leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function Areas() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])
  return (
    <section ref={ref} id="areas" className="relative overflow-hidden bg-ink text-white">
      <motion.img src={ladybower} alt="Ladybower Reservoir and its bridge, on the edge of Sheffield" loading="lazy" style={{ y }} className="absolute inset-0 size-full scale-120 object-cover" />
      <div className="absolute inset-0 bg-ink/65" />
      <div className="wrap relative py-28 md:py-44">
        <h2 className="display text-5xl md:text-7xl">From Stocksbridge to Dore</h2>
        <p className="mt-10 max-w-[70rem] text-2xl leading-relaxed font-medium md:mt-14 md:text-4xl md:leading-[1.45]">{areas.join(', ')} and everywhere between.</p>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="bg-ink text-white">
      <div className="wrap grid gap-16 py-24 md:py-40 lg:grid-cols-2 lg:gap-24">
        <div>
          <h2 className="display text-[clamp(3.2rem,7vw,7.5rem)] leading-[0.94]">Let’s have a look at it</h2>
          <p className="mt-8 max-w-[38ch] text-xl leading-relaxed text-white/80">Ring Dave, or send a few details and we’ll arrange a free survey.</p>
          <a href={business.mobile.href} className="display mt-10 block text-4xl text-leaf tabular-nums underline-offset-8 hover:underline md:text-5xl">
            {business.mobile.label}
          </a>
          <p className="mt-4 text-lg">
            Freephone{' '}
            <a href={business.freephone.href} className="font-semibold tabular-nums underline underline-offset-4">
              {business.freephone.label}
            </a>
          </p>
        </div>
        <QuoteForm />
      </div>
      <footer className="wrap flex flex-col gap-8 border-t border-white/20 py-10 md:flex-row md:items-center md:justify-between">
        <img src={logoLight} alt="" width={110} height={64} className="h-14 w-auto self-start" loading="lazy" />
        <address className="text-white/80 not-italic">
          <a href={business.map} target="_blank" rel="noreferrer" className="inline-block py-1 underline-offset-4 hover:underline">
            {business.address.join(', ')}
          </a>
          <br />
          <a href={`mailto:${business.email}`} className="inline-block py-1 break-all underline-offset-4 hover:underline">
            {business.email}
          </a>
        </address>
        <p className="text-white/80">© 2014–{year} Alliance Roofing Services</p>
      </footer>
    </section>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <section aria-labelledby="underneath" className="bg-stone">
          <ZoomParallax
            center={{ src: rafters, alt: 'Open roof timbers seen from inside the house' }}
            around={[
              { src: roofer, alt: 'Roofer in a hard hat working along a gable', place: 'h-[34vh] w-[20vw] -left-[29vw] top-[6vh]', scale: 4.4 },
              { src: dormers, alt: 'Shingled roof with three small dormers', place: 'h-[26vh] w-[32vw] left-[8vw] -top-[33vh]', scale: 5 },
              { src: stack, alt: 'Brick chimney against a blue sky', place: 'h-[30vh] w-[15vw] left-[27vw] top-[2vh]', scale: 5.4 },
              { src: skylights, alt: 'Tiled roof with skylights and a chimney', place: 'h-[24vh] w-[28vw] -left-[24vw] -top-[31vh]', scale: 6 },
              { src: aerial, alt: 'Red tiled roof seen from above', place: 'h-[24vh] w-[26vw] left-[10vw] top-[33vh]', scale: 4.8 },
              { src: gable, alt: 'Roofer at the peak of a brick gable', place: 'h-[22vh] w-[14vw] -left-[13vw] top-[33vh]', scale: 6 },
            ]}
          >
            <div className="wrap">
              <h2 id="underneath" className="display max-w-[13ch] text-5xl md:text-8xl">
                Most of a roof is what you can’t see
              </h2>
              <ol className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 md:mt-14 lg:grid-cols-4">
                {layers.map((l) => (
                  <li key={l.title} className="border-t border-white/40 pt-4">
                    <h3 className="text-lg font-semibold md:text-2xl">{l.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-white/85 md:text-lg">{l.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </ZoomParallax>
        </section>
        <Jobs />
        <Urgent />
        <Steps />
        <Reviews />
        <Questions />
        <Areas />
      </main>
      <Contact />
    </MotionConfig>
  )
}
