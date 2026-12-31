import { useState } from 'react'
import { Plus } from 'lucide-react'
import { MotionConfig, motion } from 'motion/react'
import logoLight from '@/assets/logo-light.svg'
import pair from '@/assets/cut/pair.webp'
import { HouseHero } from '@/components/house-hero'
import { Problems } from '@/components/problems'
import { Proof } from '@/components/proof'
import { QuoteForm } from '@/components/quote-form'
import { Reviews } from '@/components/reviews'
import { Steps } from '@/components/steps'
import { Street } from '@/components/street'
import { RoofEdge } from '@/components/ui/roof-edge'
import { areas, business, faqs } from '@/content'

const year = new Date().getFullYear()

const nav = [
  { label: 'Services', href: '#services' },
  { label: 'Our work', href: '#work' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Questions', href: '#questions' },
]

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
            <a key={item.href} href={item.href} className="py-2 text-lg font-medium decoration-2 underline-offset-8 hover:underline">
              {item.label}
            </a>
          ))}
        </nav>
        <a href={business.freephone.href} className="py-2 text-lg font-semibold whitespace-nowrap tabular-nums decoration-2 underline-offset-8 hover:underline">
          <span className="hidden sm:inline">Freephone</span> {business.freephone.label}
        </a>
      </div>
    </header>
  )
}

function Questions() {
  return (
    <section id="questions" className="bg-sky">
      <div className="wrap grid gap-x-[6vw] gap-y-10 pt-20 pb-20 md:pt-28 lg:grid-cols-[1fr_1.25fr]">
        <h2 className="display text-[clamp(2.7rem,5.4vw,5.8rem)]">
          Before
          <br />
          you ring
        </h2>
        <div>
          {faqs.map((f, i) => (
            <details key={f.q} name="faq" open={i === 0} className="faq group border-b-2 border-ink/15">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-semibold md:text-2xl [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus aria-hidden className="size-7 shrink-0 transition-transform duration-300 ease-out-strong group-open:rotate-45" />
              </summary>
              <p className="max-w-xl pb-7 text-lg leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <div className="wrap pb-48 md:pb-64">
        <h3 className="text-xl font-semibold md:text-2xl">Where we work</h3>
        <p className="mt-4 max-w-[70rem] text-xl leading-relaxed md:text-2xl md:leading-relaxed">
          {areas.slice(0, -1).join(', ')} and {areas.at(-1)}. Somewhere else nearby? Ring and ask.
        </p>
      </div>
    </section>
  )
}

function Contact({ job, onJob }: { job: string; onJob: (job: string) => void }) {
  return (
    <section id="quote" className="relative bg-leaf">
      <RoofEdge colour="#b2d852" band="#13619c" />
      <div className="wrap grid gap-x-[5vw] lg:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col justify-between pt-12 md:pt-16">
          <div>
            <h2 className="display text-[clamp(2.9rem,6.6vw,7rem)]">
              Want us
              <br />
              up there?
            </h2>
            <p className="mt-6 max-w-md text-xl leading-snug">The survey is free, the price is fixed and there’s no obligation. Ask for Dave.</p>
            <a
              href={business.mobile.href}
              className="display mt-7 inline-block text-[clamp(2rem,4vw,4.2rem)] whitespace-nowrap underline decoration-4 underline-offset-8 transition-colors hover:text-brand"
            >
              {business.mobile.label}
            </a>
          </div>
          <motion.img
            src={pair}
            alt="Two roofers working on a pitched roof"
            loading="lazy"
            width={1300}
            height={1498}
            initial={{ y: '12%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
            className="mt-8 -ml-5 w-[min(100%,40rem)] self-start max-lg:hidden md:-ml-10 2xl:ml-[calc((96rem-100vw)/2-2.5rem)]"
          />
        </div>
        <div className="py-12 md:py-16 lg:pb-28">
          <QuoteForm job={job} onJob={onJob} />
        </div>
      </div>
      <img src={pair} alt="Two roofers working on a pitched roof" loading="lazy" className="w-[86%] max-w-xl lg:hidden" />
    </section>
  )
}

function Footer() {
  return (
    <footer className="overflow-hidden bg-ink text-white">
      <div className="wrap flex flex-wrap justify-between gap-x-16 gap-y-8 pt-16 text-lg">
        <address className="leading-relaxed not-italic">
          <a href={business.map} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
            {business.address.join(', ')}
          </a>
          <br />
          <a href={`mailto:${business.email}`} className="break-all underline underline-offset-4">
            {business.email}
          </a>
        </address>
        <p className="leading-relaxed">
          <a href={business.mobile.href} className="underline-offset-4 hover:underline">{business.mobile.label}</a>
          <br />
          <a href={business.freephone.href} className="underline-offset-4 hover:underline">Freephone {business.freephone.label}</a>
        </p>
        <p className="leading-relaxed">
          <a href={business.writeReview} target="_blank" rel="noreferrer" className="underline underline-offset-4">Leave us a review</a>
          <br />© {year} Alliance Roofing Services
        </p>
      </div>
      <p aria-hidden className="display mt-14 -mb-[2.8vw] text-center text-[22vw] leading-[0.95] tracking-[-0.05em] text-brand select-none">
        Alliance
      </p>
    </footer>
  )
}

export default function App() {
  const [job, setJob] = useState('Not sure')
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <HouseHero />
        <Problems onAsk={setJob} />
        <Proof />
        <Street />
        <Reviews />
        <Steps />
        <Questions />
        <Contact job={job} onJob={setJob} />
      </main>
      <Footer />
    </MotionConfig>
  )
}
