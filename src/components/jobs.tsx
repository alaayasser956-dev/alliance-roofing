import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import boarded from '@/assets/jobs/boarded.webp'
import finished from '@/assets/jobs/finished.webp'
import { ImageComparison } from '@/components/ui/image-comparison'
import { jobs } from '@/content'

// The strip travels sideways as the page scrolls. With reduced motion it is a plain swipeable row.
function JobStrip() {
  const ref = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLUListElement>(null)
  const reduce = useReducedMotion()
  const [travel, setTravel] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -travel])

  useEffect(() => {
    const measure = () => setTravel(Math.max(0, (track.current?.scrollWidth ?? 0) - window.innerWidth))
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  return (
    <div ref={ref} style={reduce ? undefined : { height: `calc(100svh + ${travel}px)` }}>
      <div className={reduce ? 'overflow-x-auto py-16' : 'sticky top-0 flex h-svh flex-col justify-center overflow-hidden'}>
        <h3 className="wrap display text-3xl md:text-5xl">More from our own jobs</h3>
        <motion.ul ref={track} style={reduce ? undefined : { x }} className="mt-10 flex w-max gap-4 px-5 md:gap-6 md:px-10">
          {jobs.map((job) => (
            <li key={job.caption}>
              <img src={job.src} alt={job.alt} className="h-[46svh] max-h-[30rem] w-auto max-w-[82vw] object-cover" />
              <p className="mt-3 text-lg font-medium">{job.caption}</p>
            </li>
          ))}
        </motion.ul>
      </div>
    </div>
  )
}

export function Jobs() {
  return (
    <section id="work">
      <div className="wrap grid items-center gap-10 pt-24 md:pt-36 lg:grid-cols-[5fr_6fr] lg:gap-20">
        <div>
          <h2 className="display text-5xl md:text-7xl">One garden roof, before and after</h2>
          <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-muted md:text-xl md:leading-relaxed">
            Boards go down with a slight fall and the joints are taped. Resin and glass matting bond straight to them, then a topcoat seals it. No seams, and guaranteed for 20 years.
          </p>
          <p className="mt-6 font-semibold">Drag across the photo to compare.</p>
        </div>
        <ImageComparison
          className="aspect-square w-full max-w-[40rem] justify-self-end"
          before={{ src: boarded, alt: 'Roof boarded with blue taped joints, looking over a Sheffield garden', label: 'Boarded' }}
          after={{ src: finished, alt: 'The same roof finished in glossy black fibreglass', label: 'Finished' }}
        />
      </div>
      <JobStrip />
    </section>
  )
}
