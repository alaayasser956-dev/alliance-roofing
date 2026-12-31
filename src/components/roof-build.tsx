import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { buildSteps } from '@/content'
import { cn } from '@/lib/utils'

// Isometric projection: x runs down-right, y runs down-left, z is up.
const pt = (x: number, y: number, z: number) => `${((x - y) * 0.866).toFixed(1)},${((x + y) * 0.5 - z).toFixed(1)}`

interface BoxProps {
  x: number
  y: number
  z: number
  w: number
  d: number
  h: number
  top: string
  left: string
  right: string
}

function Box({ x, y, z, w, d, h, top, left, right }: BoxProps) {
  const t = z + h
  return (
    <g strokeLinejoin="round" strokeWidth="0.75">
      <polygon points={`${pt(x, y + d, z)} ${pt(x + w, y + d, z)} ${pt(x + w, y + d, t)} ${pt(x, y + d, t)}`} fill={left} stroke={left} />
      <polygon points={`${pt(x + w, y, z)} ${pt(x + w, y + d, z)} ${pt(x + w, y + d, t)} ${pt(x + w, y, t)}`} fill={right} stroke={right} />
      <polygon points={`${pt(x, y, t)} ${pt(x + w, y, t)} ${pt(x + w, y + d, t)} ${pt(x, y + d, t)}`} fill={top} stroke={top} />
    </g>
  )
}

const W = 340
const D = 260
const JOISTS = [0, 65, 130, 195, 246]

function Layer({ progress, index, children }: { progress: MotionValue<number>; index: number; children: React.ReactNode }) {
  const from = index * 0.25 - 0.06
  const to = index * 0.25 + 0.12
  const y = useTransform(progress, [from, to], [index === 0 ? 0 : -190, 0], { ease: (t) => 1 - (1 - t) ** 3 })
  const opacity = useTransform(progress, [from, from + 0.07], [index === 0 ? 1 : 0, 1])
  return <motion.g style={{ y, opacity }}>{children}</motion.g>
}

function RoofDrawing({ progress }: { progress: MotionValue<number> }) {
  return (
    <svg
      viewBox="-250 -120 570 480"
      role="img"
      aria-label="Drawing of a flat roof going together: joists and insulation, boards, fibreglass laminate, then a sealed topcoat"
      className="h-full w-full overflow-visible"
    >
      <defs>
        <pattern id="osb" width="26" height="18" patternUnits="userSpaceOnUse" patternTransform="skewX(-30)">
          <path d="M2 4h9M14 9h8M5 14h6M18 2l5 3M1 10l5 2M12 16h7" stroke="#b98f50" strokeWidth="1.4" fill="none" />
        </pattern>
        <pattern id="matting" width="14" height="12" patternUnits="userSpaceOnUse">
          <path d="M1 3l6 2M8 9l5-3M3 11l3-4M10 1l3 3" stroke="#ffffff" strokeWidth="0.9" fill="none" />
        </pattern>
        <pattern id="wool" width="16" height="10" patternUnits="userSpaceOnUse">
          <path d="M1 4q3-3 6 0t6 0M4 9q3-3 6 0" stroke="#b9a04e" strokeWidth="1" fill="none" />
        </pattern>
        <linearGradient id="gloss" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#54697a" />
          <stop offset="0.45" stopColor="#2b3e4e" />
          <stop offset="1" stopColor="#1b2b38" />
        </linearGradient>
      </defs>

      {/* Brick wall head the roof sits on */}
      <Box x={-4} y={-4} z={-74} w={W + 8} d={D + 8} h={74} top="#e2d6cd" left="#b0644c" right="#96503b" />
      {[-60, -45, -30, -15].map((z) => (
        <polyline key={z} points={`${pt(-4, D + 4, z)} ${pt(W + 4, D + 4, z)} ${pt(W + 4, -4, z)}`} fill="none" stroke="#d9b9ab" strokeWidth="1.2" />
      ))}

      <Layer progress={progress} index={0}>
        {JOISTS.map((y, i) => (
          <g key={y}>
            <Box x={0} y={y} z={0} w={W} d={14} h={30} top="#dcb67c" left="#c59a5b" right="#a97f44" />
            {i < JOISTS.length - 1 && (
              <>
                <Box x={2} y={y + 14} z={0} w={W - 4} d={JOISTS[i + 1] - y - 14} h={22} top="#dcc87e" left="#cbb566" right="#b9a251" />
                <polygon
                  points={`${pt(2, y + 14, 22)} ${pt(W - 2, y + 14, 22)} ${pt(W - 2, JOISTS[i + 1], 22)} ${pt(2, JOISTS[i + 1], 22)}`}
                  fill="url(#wool)"
                />
              </>
            )}
          </g>
        ))}
        <Box x={0} y={246} z={0} w={W} d={14} h={30} top="#dcb67c" left="#c59a5b" right="#a97f44" />
      </Layer>

      <Layer progress={progress} index={1}>
        <Box x={-4} y={-4} z={30} w={W + 8} d={D + 8} h={11} top="#e3c38d" left="#c9a263" right="#ad8648" />
        <polygon points={`${pt(-4, -4, 41)} ${pt(W + 4, -4, 41)} ${pt(W + 4, D + 4, 41)} ${pt(-4, D + 4, 41)}`} fill="url(#osb)" />
        {/* Blue joint tape, as in the job photos */}
        <g stroke="#2674c9" strokeWidth="6">
          <polyline fill="none" points={`${pt(112, -4, 41)} ${pt(112, D + 4, 41)}`} />
          <polyline fill="none" points={`${pt(226, -4, 41)} ${pt(226, D + 4, 41)}`} />
          <polyline fill="none" points={`${pt(-4, 128, 41)} ${pt(W + 4, 128, 41)}`} />
        </g>
      </Layer>

      <Layer progress={progress} index={2}>
        <Box x={-4} y={-4} z={42} w={W + 8} d={D + 8} h={4} top="#a9cdbd" left="#8cb5a4" right="#76a08f" />
        <polygon points={`${pt(-4, -4, 46)} ${pt(W + 4, -4, 46)} ${pt(W + 4, D + 4, 46)} ${pt(-4, D + 4, 46)}`} fill="url(#matting)" />
      </Layer>

      <Layer progress={progress} index={3}>
        {/* Drip edge, then the glossy topcoat */}
        <Box x={-10} y={-10} z={28} w={W + 20} d={D + 20} h={22} top="#dfe7ec" left="#f4f7f9" right="#cfdae2" />
        <Box x={-6} y={-6} z={50} w={W + 12} d={D + 12} h={4} top="url(#gloss)" left="#22323f" right="#182631" />
        <polygon points={`${pt(30, 20, 54)} ${pt(120, 20, 54)} ${pt(40, D - 10, 54)} ${pt(0, D - 10, 54)}`} fill="#ffffff" opacity="0.1" />
      </Layer>
    </svg>
  )
}

export function RoofBuild() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const done = useTransform(() => 1)
  const [active, setActive] = useState(0)
  // A step becomes current just as its layer starts to drop.
  useMotionValueEvent(scrollYProgress, 'change', (v) => setActive(Math.max(0, Math.min(3, Math.floor((v + 0.05) * 4)))))

  const heading = (
    <>
      <h2 className="display text-4xl md:text-5xl">What goes into a flat roof</h2>
      <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-muted">
        You can’t see most of it once we’ve gone, so here it is, with photos from our own jobs.
      </p>
    </>
  )

  if (reduce) {
    return (
      <section id="flat-roofs" className="bg-mist py-20">
        <div className="wrap">
          {heading}
          <div className="mx-auto mt-10 max-w-xl">
            <RoofDrawing progress={done} />
          </div>
          <ol className="mt-12 grid gap-8 md:grid-cols-4">
            {buildSteps.map((step) => (
              <li key={step.title}>
                <img src={step.photo.src} alt={step.photo.alt} loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
                <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    )
  }

  return (
    <section id="flat-roofs" className="bg-mist">
      <div ref={ref} className="relative h-[420svh]">
        <div className="sticky top-0 flex h-svh items-center overflow-hidden">
          <div className="wrap grid items-center gap-4 lg:grid-cols-[5fr_7fr] lg:gap-12">
            <div>
              {heading}
              <ol className="mt-6 grid lg:mt-10 lg:block">
                {buildSteps.map((step, i) => {
                  const on = i === active
                  return (
                    // On phones only the current step shows; on desktop the list stays and the current one opens.
                    <li
                      key={step.title}
                      aria-current={on ? 'step' : undefined}
                      className={cn(
                        'col-start-1 row-start-1 transition-opacity duration-300 lg:border-t lg:border-foreground/15 lg:py-4 lg:opacity-100 lg:last:border-b',
                        on ? 'opacity-100' : 'opacity-0',
                      )}
                    >
                      <h3 className={cn('text-xl font-bold transition-colors duration-300 lg:text-2xl', on ? 'text-foreground' : 'text-foreground/60')}>
                        <span className="mr-3 text-brand tabular-nums">{i + 1}</span>
                        {step.title}
                      </h3>
                      <div
                        className={cn(
                          'grid transition-[grid-template-rows,opacity] duration-400 ease-out-strong',
                          on ? 'lg:grid-rows-[1fr] lg:opacity-100' : 'lg:grid-rows-[0fr] lg:opacity-0',
                        )}
                      >
                        <p className="max-w-[46ch] overflow-hidden leading-relaxed text-muted lg:text-lg">
                          <span className="block pt-2">{step.body}</span>
                        </p>
                      </div>
                    </li>
                  )
                })}
              </ol>
            </div>
            <div className="relative h-[42svh] lg:h-[78svh]">
              <RoofDrawing progress={scrollYProgress} />
              <div className="absolute right-0 bottom-0 aspect-[4/5] w-24 overflow-hidden rounded-lg border-4 border-white lg:w-48">
                {buildSteps.map((step, i) => (
                  <img
                    key={step.title}
                    src={step.photo.src}
                    alt={i === active ? step.photo.alt : ''}
                    className="absolute inset-0 size-full object-cover transition-[clip-path] duration-500 ease-out-strong"
                    style={{ clipPath: i <= active ? 'inset(0 0 0 0)' : 'inset(100% 0 0 0)' }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
