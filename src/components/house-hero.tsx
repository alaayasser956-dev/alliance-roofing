import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'motion/react'
import poster from '@/assets/house.webp'
import { ButtonLink } from '@/components/ui/button-link'
import { layers } from '@/content'
import type { HouseScene, SceneState, View } from '@/house/scene'
import { cn } from '@/lib/utils'

const POSTER_BOX = [18, 13.5] as const // metres shown by house.webp

/* Camera keys by scroll progress. Wide screens put the words beside the house, tall ones underneath. */
const base = { az: 29, el: 9.5, mh: 19, mw: 12.4, ty: 4.7, sx: 0, sy: 0 }
const wide: [number, View][] = [
  [0, { ...base, mh: 17.6, sy: 0.16 }],
  [0.14, { ...base, mh: 16, sx: 0.2, sy: 0.05 }],
  [0.32, { ...base, el: 13, mh: 18.8, ty: 8.1, sx: 0.2, sy: 0.015 }],
  [0.72, { ...base, az: 18, el: 11, mh: 18.8, ty: 8.1, sx: 0.2, sy: 0.015 }],
  [0.88, { ...base, az: 32, el: 16, mh: 13.4, ty: 5, sx: 0.2, sy: 0.02 }],
  [1, { ...base, az: 32, el: 16, mh: 13.4, ty: 5, sx: 0.2, sy: 0.02 }],
]
const tall: [number, View][] = [
  [0, { ...base, mh: 29, mw: 12.2, sy: 0.15 }],
  [0.14, { ...base, mw: 12.2, sy: -0.1 }],
  [0.32, { ...base, el: 13, mh: 26, mw: 12.4, ty: 8.3, sy: -0.13 }],
  [0.72, { ...base, az: 18, el: 11, mh: 26, mw: 12.4, ty: 8.3, sy: -0.13 }],
  [0.88, { ...base, az: 32, el: 16, mw: 12, sy: -0.1 }],
  [1, { ...base, az: 32, el: 16, mw: 12, sy: -0.1 }],
]

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a))
const smooth = (t: number) => t * t * (3 - 2 * t)

function viewAt(keys: [number, View][], p: number): View {
  const i = Math.max(0, keys.findIndex(([at]) => at >= p) - 1)
  const [a, from] = keys[i]
  const [b, to] = keys[Math.min(i + 1, keys.length - 1)]
  const t = smooth(b > a ? clamp((p - a) / (b - a)) : 0)
  return Object.fromEntries((Object.keys(from) as (keyof View)[]).map((k) => [k, from[k] + (to[k] - from[k]) * t])) as View
}

const LAYERS_FROM = 0.27
const LAYERS_TO = 0.75
/** Which layer is being talked about at scroll progress p: -1 before, 0 to 4, 5 after. */
const layerAt = (p: number) => (p < LAYERS_FROM ? -1 : p >= LAYERS_TO ? 5 : Math.floor(((p - LAYERS_FROM) / (LAYERS_TO - LAYERS_FROM)) * 5))

export function HouseHero() {
  const root = useRef<HTMLElement>(null)
  const holder = useRef<HTMLDivElement>(null)
  const scene = useRef<HouseScene>(undefined)
  const progress = useRef(0)
  const wake = useRef(() => {})
  const reduce = useReducedMotion()
  const [ready, setReady] = useState(false)
  const [layer, setLayer] = useState(-1)
  const [finish, setFinish] = useState<'slate' | 'clay'>('slate')
  const { scrollYProgress } = useScroll({ target: root, offset: ['start start', 'end end'] })

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    progress.current = p
    setLayer(layerAt(p))
    wake.current()
  })

  const background = useTransform(scrollYProgress, [0.08, 0.26, 0.76, 0.9], ['#13619c', '#0b2a44', '#0b2a44', '#13619c'])
  const introOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0])
  const introY = useTransform(scrollYProgress, [0, 0.1], ['0%', '-60%'])
  const introEvents = useTransform(scrollYProgress, (p) => (p < 0.05 ? 'auto' : 'none'))

  useEffect(() => {
    const el = holder.current!
    let disposed = false
    let cleanup = () => {}

    const start = async () => {
      const { createHouseScene } = await import('@/house/scene')
      if (disposed) return
      const canvas = document.createElement('canvas')
      canvas.className = 'absolute inset-0 size-full'
      canvas.setAttribute('aria-hidden', 'true')
      const low = matchMedia('(max-width: 820px), (pointer: coarse)').matches
      const state: SceneState = { view: { ...wide[0][1] }, explode: 0, dark: 0, rain: reduce ? 0 : 1, dims: [1, 1, 1, 1, 1, 1] }
      let house: HouseScene
      try {
        house = createHouseScene(canvas, { low, state })
      } catch {
        return // no WebGL: the picture stays
      }
      scene.current = house
      el.append(canvas)

      let turn = 0
      let speed = 0
      let held = false
      let visible = true
      let last = 0
      let id = 0
      let drawn = 0

      const frame = (now: number) => {
        id = 0
        const dt = last ? Math.min((now - last) / 1000, 0.1) : 0
        last = now
        const p = progress.current
        const box = el.getBoundingClientRect()
        const view = viewAt(box.width / box.height < 1 ? tall : wide, p)
        if (!held) {
          turn += speed
          speed *= 0.93
        }
        state.view = { ...view, az: view.az + turn }
        state.explode = p < 0.5 ? smooth(span(p, 0.14, 0.32)) : 1 - smooth(span(p, 0.75, 0.88))
        state.dark = smooth(span(p, 0.08, 0.26)) * (1 - smooth(span(p, 0.76, 0.9)))
        state.rain = reduce ? 0 : 1 - span(p, 0.06, 0.16)
        const at = layerAt(p)
        const ease = 1 - Math.exp(-dt * 9)
        let settling = false
        state.dims.forEach((v, i) => {
          const goal = at < 0 || at > 4 || i === at + 1 ? 1 : 0.3
          state.dims[i] = Math.abs(goal - v) < 0.004 ? goal : v + (goal - v) * ease
          if (state.dims[i] !== goal) settling = true
        })
        house.render(dt)
        if (++drawn === 2) setReady(true)
        if (visible && (drawn < 3 || state.rain > 0.01 || held || Math.abs(speed) > 0.01 || settling || house.busy)) next()
        else last = 0
      }
      const next = () => {
        if (!id && visible) id = requestAnimationFrame(frame)
      }
      wake.current = next

      const sizes = new ResizeObserver(([e]) => {
        house.resize(e.contentRect.width, e.contentRect.height)
        next()
      })
      sizes.observe(el)
      const seen = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting
        next()
      })
      seen.observe(el)

      let x = 0
      const down = (e: PointerEvent) => {
        held = true
        x = e.clientX
        speed = 0
        el.setPointerCapture(e.pointerId)
        next()
      }
      const move = (e: PointerEvent) => {
        if (!held) return
        speed = -(e.clientX - x) * 0.28
        x = e.clientX
        turn += speed
      }
      const up = () => {
        held = false
        next()
      }
      el.addEventListener('pointerdown', down)
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerup', up)
      el.addEventListener('pointercancel', up)

      cleanup = () => {
        cancelAnimationFrame(id)
        wake.current = () => {}
        scene.current = undefined
        sizes.disconnect()
        seen.disconnect()
        el.removeEventListener('pointerdown', down)
        el.removeEventListener('pointermove', move)
        el.removeEventListener('pointerup', up)
        el.removeEventListener('pointercancel', up)
        house.dispose()
        canvas.remove()
      }
    }

    // Let the words and the picture paint before the 3D code loads.
    const timer = setTimeout(start, 250)
    return () => {
      disposed = true
      clearTimeout(timer)
      cleanup()
    }
  }, [reduce])

  const pick = (to: 'slate' | 'clay') => {
    setFinish(to)
    scene.current?.setFinish(to, !!reduce)
    wake.current()
  }

  return (
    <section ref={root} id="roof" className="relative h-[620vh]">
      <motion.div style={{ background }} className="sticky top-0 h-svh overflow-hidden text-white">
        <motion.h1
          style={{ opacity: introOpacity, y: introY }}
          className="display pointer-events-none absolute inset-x-0 top-[15svh] text-center text-[min(21vw,11.5svh)] leading-[0.92] landscape:top-[16svh] landscape:text-[min(10.1vw,24svh)]"
        >
          Rain <span className="portrait:block">stops </span>here.
        </motion.h1>

        <div ref={holder} className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing" style={{ containerType: 'size' }}>
          <Poster view={wide[0][1]} hidden={ready} className="portrait:hidden" />
          <Poster view={tall[0][1]} hidden={ready} className="landscape:hidden" />
        </div>

        <motion.div
          style={{ opacity: introOpacity, pointerEvents: introEvents }}
          className="wrap absolute inset-x-0 bottom-5 flex flex-col gap-5 md:bottom-10 lg:flex-row lg:items-end lg:justify-end xl:justify-between"
        >
          <p className="-mb-2 text-center font-medium lg:hidden">Family roofers in Sheffield</p>
          <p className="max-w-[17rem] text-lg leading-snug font-medium max-xl:hidden xl:text-xl">
            Family roofers in Sheffield, with over 46 years’ experience.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 max-lg:justify-center">
            <ButtonLink href="#quote">Get a free survey</ButtonLink>
            <span className="text-base font-medium max-xl:hidden">Drag the house, or scroll</span>
          </div>
        </motion.div>

        <ol
          className={cn(
            'wrap pointer-events-none absolute inset-x-0 transition-opacity duration-300 max-lg:bottom-[9svh] lg:top-1/2 lg:-translate-y-1/2',
            layer < 0 || layer > 4 ? 'opacity-0' : 'opacity-100',
          )}
        >
          {layers.map((l, i) => (
            <li key={l.title} className={cn('lg:mb-3', i !== layer && 'max-lg:hidden')}>
              <h2 className={cn('display text-[clamp(2.6rem,4.6vw,5rem)] transition-colors duration-300', i === layer ? 'text-leaf' : 'text-white/35')}>
                {l.title}
              </h2>
              <div className={cn('grid transition-[grid-template-rows] duration-400 ease-out-strong', i === layer ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
                <p className="max-w-sm overflow-hidden text-xl leading-snug">
                  <span className="block pt-2 pb-3">{l.body}</span>
                </p>
              </div>
            </li>
          ))}
        </ol>

        <Finish show={layer > 4} finish={finish} onPick={pick} />
      </motion.div>
    </section>
  )
}

function Finish({ show, finish, onPick }: { show: boolean; finish: 'slate' | 'clay'; onPick: (to: 'slate' | 'clay') => void }) {
  return (
    <div
      inert={!show}
      className={cn(
        'wrap pointer-events-none absolute inset-x-0 transition-opacity delay-150 duration-400 max-lg:bottom-[17svh] lg:top-1/2 lg:-translate-y-1/2',
        show ? 'opacity-100' : 'opacity-0',
      )}
    >
      <h2 className="display text-[clamp(2.9rem,6.4vw,7rem)]">
        Slate <br className="max-lg:hidden" />
        or tile?
      </h2>
      <div role="group" aria-label="Roof covering" className={cn('mt-6 flex gap-3 lg:mt-8', show && 'pointer-events-auto')}>
        {(['slate', 'clay'] as const).map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={finish === f}
            onClick={() => onPick(f)}
            className={cn(
              'h-14 cursor-pointer rounded-full px-7 text-lg font-semibold transition-[background-color,color,transform] duration-150 active:scale-[0.97]',
              finish === f ? 'bg-leaf text-ink' : 'bg-white/15 text-white hover:bg-white/25',
            )}
          >
            {f === 'slate' ? 'Natural slate' : 'Clay tile'}
          </button>
        ))}
      </div>
    </div>
  )
}

/** A render of the same house in the same place, shown until the 3D is ready or if it can’t run. */
function Poster({ view, hidden, className }: { view: View; hidden: boolean; className: string }) {
  const metre = `min(100cqh / ${view.mh}, 100cqw / ${view.mw})`
  return (
    <img
      src={poster}
      alt="Red brick house with a slate roof"
      draggable={false}
      className={cn('absolute max-w-none -translate-x-1/2 -translate-y-1/2 transition-opacity delay-100 duration-300 select-none', hidden && 'opacity-0', className)}
      style={{
        width: `calc(${metre} * ${POSTER_BOX[0]})`,
        height: `calc(${metre} * ${POSTER_BOX[1]})`,
        left: `${50 + view.sx * 100}%`,
        top: `${50 + view.sy * 100}%`,
      }}
    />
  )
}
