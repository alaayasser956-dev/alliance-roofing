import { Phone } from 'lucide-react'
import { MotionConfig, motion } from 'motion/react'
import hero from '@/assets/hero.webp'
import logo from '@/assets/logo.svg'
import { Gallery } from '@/components/gallery'
import { QuoteForm } from '@/components/quote-form'
import { RoofBuild } from '@/components/roof-build'
import { RoofLine } from '@/components/roof-line'
import { ApertureHero } from '@/components/ui/aperture-hero'
import { ButtonLink } from '@/components/ui/button-link'
import { ScrollWords } from '@/components/ui/scroll-words'
import { StackingCards } from '@/components/ui/stacking-cards'
import { areas, business, guarantees, reviews, services } from '@/content'

const year = new Date().getFullYear()

const nav = [
  { label: 'Services', href: '#services' },
  { label: 'Flat roofs', href: '#flat-roofs' },
  { label: 'Our work', href: '#work' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Areas', href: '#areas' },
]

function Header() {
  return (
    // Overlays the hero's first screen and scrolls away with the page.
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="wrap flex items-center justify-between gap-6 py-5">
        <a href="#" aria-label="Alliance Roofing Services, home">
          <img src={logo} alt="Alliance Roofing Services" width={118} height={68} className="h-14 w-auto md:h-17" />
        </a>
        <nav aria-label="Main" className="hidden gap-8 lg:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="py-2 font-medium underline-offset-8 hover:underline">
              {item.label}
            </a>
          ))}
        </nav>
        <a href={business.mobile.href} className="flex items-center gap-2 py-2 text-lg font-bold whitespace-nowrap tabular-nums hover:text-brand">
          <Phone aria-hidden className="size-5 text-brand" />
          {business.mobile.label}
        </a>
      </div>
    </header>
  )
}

function Areas() {
  const block = (name: string, list: string[], className: string) => (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-15% 0px' }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
    >
      <h3 className="text-2xl font-bold">{name}</h3>
      <p className="mt-2 text-lg leading-relaxed text-muted">{list.join(', ')}</p>
    </motion.div>
  )
  return (
    <section id="areas" className="wrap py-24 md:py-36">
      {/* On wide screens the districts sit where they are on the map. */}
      <div className="grid gap-x-12 gap-y-10 lg:grid-cols-3 lg:gap-y-20">
        <h2 className="display text-4xl md:text-6xl">All over Sheffield</h2>
        {block('North', areas.north, '')}
        {block('West', areas.west, 'lg:col-start-1 lg:row-start-2')}
        {block('Central', areas.central, 'lg:col-start-2 lg:row-start-2')}
        {block('East', areas.east, 'lg:col-start-3 lg:row-start-2')}
        {block('South', areas.south, 'lg:col-start-2 lg:row-start-3')}
      </div>
    </section>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <ApertureHero
          titleStart="46 years"
          titleEnd="on the roof"
          image={{ src: hero, alt: 'Brick house with a clay tiled roof under a blue sky', width: 1280, height: 1260 }}
          intro={
            <div className="flex flex-col items-center gap-6 text-center">
              <p className="max-w-[44ch] text-lg leading-relaxed text-muted md:text-xl">
                Family run roofers in Sheffield. Flat roofs, new roofs and honest repairs.
              </p>
              <ButtonLink href="#contact">Get a free quote</ButtonLink>
            </div>
          }
        >
          <div className="max-w-xl">
            <p className="display text-[clamp(2.5rem,4.6vw,4.25rem)]">From one slate to a complete new roof</p>
            <p className="mt-5 max-w-[40ch] text-lg leading-relaxed font-medium">
              We survey for free, put a fixed price in writing and leave the place tidy.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink variant="dark" href={business.mobile.href}>
                <Phone aria-hidden className="size-5" /> Call {business.mobile.label}
              </ButtonLink>
              <ButtonLink href="#services" variant="outline">
                See what we do
              </ButtonLink>
            </div>
          </div>
        </ApertureHero>

        <section className="wrap py-28 md:py-44">
          <figure>
            <blockquote>
              <ScrollWords
                className="display max-w-[22ch] text-[clamp(2.1rem,5vw,4.5rem)] leading-[1.08]"
                text="“If you get the wrong one they can do more damage than good … You have to rely on honesty.”"
              />
            </blockquote>
            <figcaption className="mt-8 text-lg text-muted">
              Stephen Ridsdale, on finding a good roofer. He found us.
            </figcaption>
          </figure>
        </section>

        <RoofBuild />

        <section id="services" className="pt-24 md:pt-36">
          <div className="wrap">
            <h2 className="display max-w-[16ch] text-4xl md:text-6xl">No job too big or too small</h2>
            <StackingCards items={services} className="mt-12" />
          </div>
        </section>

        <section className="wrap pt-24 md:pt-28" aria-labelledby="guarantees">
          <h2 id="guarantees" className="text-2xl font-bold">
            What you get in writing
          </h2>
          <dl className="mt-6">
            {guarantees.map((g) => (
              <motion.div
                key={g.figure}
                className="grid items-baseline gap-2 border-t border-line py-6 md:grid-cols-2 md:py-8"
                initial={{ opacity: 0, x: -32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-15% 0px' }}
                transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              >
                <dt className="display text-5xl text-brand md:text-7xl">{g.figure}</dt>
                <dd className="text-xl leading-relaxed md:text-2xl">{g.text}</dd>
              </motion.div>
            ))}
          </dl>
        </section>

        <Gallery />

        <section id="reviews" className="bg-mist py-24 md:py-36">
          <div className="wrap grid gap-12 lg:grid-cols-[4fr_7fr] lg:gap-20">
            <div className="self-start lg:sticky lg:top-24">
              <h2 className="display text-4xl md:text-6xl">What Sheffield says</h2>
              <p className="mt-5 max-w-[34ch] text-lg leading-relaxed text-muted">From our Google reviews.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink variant="dark" href={business.reviews} target="_blank" rel="noreferrer">
                  Read them all
                </ButtonLink>
                <ButtonLink variant="outline" href={business.writeReview} target="_blank" rel="noreferrer">
                  Write a review
                </ButtonLink>
              </div>
            </div>
            <ul>
              {reviews.map((r) => (
                <li key={r.name} className="border-t border-foreground/15 py-10 first:border-t-0 first:pt-0 md:py-14">
                  <blockquote className="text-2xl leading-snug font-medium text-pretty md:text-3xl">“{r.text}”</blockquote>
                  <p className="mt-5 text-lg">
                    <span className="font-bold">{r.name}</span>
                    <span className="block text-muted">{r.job}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Areas />

        <section id="contact" className="overflow-x-clip">
          <RoofLine className="relative z-10 mb-[-1.32%]" />
          <div className="bg-brand pt-20 pb-20 text-white md:pt-28 md:pb-28">
            <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
              <div>
                <h2 className="display text-5xl md:text-7xl">Tell us about your roof</h2>
                <p className="mt-6 max-w-[40ch] text-xl leading-relaxed">
                  Ring Dave, or send a few details and we’ll arrange a free survey.
                </p>
                <a href={business.mobile.href} className="mt-10 block text-4xl font-bold tabular-nums underline-offset-8 hover:underline md:text-5xl">
                  {business.mobile.label}
                </a>
                <p className="mt-4 text-xl">
                  Freephone{' '}
                  <a href={business.freephone.href} className="font-bold tabular-nums underline-offset-4 hover:underline">
                    {business.freephone.label}
                  </a>
                </p>
                <div className="mt-10 grid gap-6 text-lg leading-relaxed sm:grid-cols-2">
                  <address className="not-italic">
                    {business.address.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                    <a href={business.map} target="_blank" rel="noreferrer" className="mt-1 inline-block underline underline-offset-4">
                      Open in Maps
                    </a>
                  </address>
                </div>
              </div>
              <QuoteForm />
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <img src={logo} alt="" width={118} height={68} className="h-14 w-auto self-start" loading="lazy" />
        <a href={`mailto:${business.email}`} className="font-medium break-all underline-offset-4 hover:underline">
          {business.email}
        </a>
        <p className="text-muted">© 2014–{year} Alliance Roofing Services</p>
      </footer>
    </MotionConfig>
  )
}
