import * as THREE from 'three'
import { buildHouse } from './buildHouse'
import { D, EAVE_Z, N, VERGE_X, W, roofY, type RoofMaterial } from './dims'
import { contactShadowTexture } from './textures'

/** `mh` and `mw` are the metres that must stay in view; `sx`/`sy` slide the picture as a fraction of the screen. */
export type View = { az: number; el: number; mh: number; mw: number; ty: number; sx: number; sy: number }

export type SceneState = {
  view: View
  /** 0 = closed roof, 1 = five floating layers */
  explode: number
  /** 0 = daylight, 1 = low light with bright edges */
  dark: number
  /** 0 to 1 */
  rain: number
  /** brightness of [body, rafters, membrane, battens, cover, ridge] */
  dims: number[]
}

const FOV = 20
const HALF = Math.tan(THREE.MathUtils.degToRad(FOV / 2))
const mix = THREE.MathUtils.lerp
const PLANE = 24

/** A studio drawn from light panels, so no HDRI file has to load. */
function studio(renderer: THREE.WebGLRenderer) {
  const room = new THREE.Scene()
  room.background = new THREE.Color('#8d9095')
  const panel = (power: number, at: [number, number, number], size: [number, number], color = '#ffffff') => {
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide, toneMapped: false })
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(...size), mat)
    mesh.position.set(...at)
    mesh.lookAt(0, 0, 0)
    room.add(mesh)
  }
  panel(5, [-6, 9, 8], [10, 7], '#fff8ee')
  panel(2.6, [10, 5, 5], [4, 10], '#f3f6ff')
  panel(2.4, [0, 12, -3], [16, 6])
  panel(1.8, [-10, 3, -6], [5, 8])
  panel(0.5, [0, -6, 0.01], [20, 20], '#ddd8d0')
  const pmrem = new THREE.PMREMGenerator(renderer)
  const target = pmrem.fromScene(room, 0, 0.1, 100)
  pmrem.dispose()
  room.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      o.geometry.dispose()
      o.material.dispose()
    }
  })
  return target
}

/** Rain that falls past the house but ends where the roof is, with a small splash. */
function makeRain(count: number) {
  const pos = new Float32Array(count * 6)
  const splash = new Float32Array(count * 3)
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  const dots = new THREE.BufferGeometry()
  dots.setAttribute('position', new THREE.BufferAttribute(splash, 3))
  const mat = new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.5, depthWrite: false })
  const dotMat = new THREE.PointsMaterial({ color: '#ffffff', transparent: true, opacity: 0.85, size: 0.06, depthWrite: false })
  const group = new THREE.Group()
  const lines = new THREE.LineSegments(geo, mat)
  const points = new THREE.Points(dots, dotMat)
  lines.frustumCulled = points.frustumCulled = false
  group.add(lines, points)

  const TOP = 19
  const drops = Array.from({ length: count }, () => ({ x: 0, y: 0, z: 0, v: 0, len: 0, floor: 0, rest: 0 }))
  const reset = (d: (typeof drops)[number], first: boolean) => {
    d.x = (Math.random() - 0.5) * 34
    d.z = (Math.random() - 0.5) * 16
    d.y = first ? Math.random() * TOP : TOP + Math.random() * 3
    d.v = 17 + Math.random() * 8
    d.len = 0.35 + Math.random() * 0.55
    d.rest = 0
    d.floor = Math.abs(d.x) < VERGE_X && Math.abs(d.z) < EAVE_Z ? roofY(d.z, N.ridge) + 0.03 : 0
  }
  drops.forEach((d) => reset(d, true))

  return {
    group,
    set opacity(v: number) {
      mat.opacity = 0.5 * v
      dotMat.opacity = 0.85 * v
      group.visible = v > 0.01
    },
    step(dt: number) {
      drops.forEach((d, i) => {
        if (d.rest > 0) {
          d.rest -= dt
          splash[i * 3 + 1] += dt * 0.9
          if (d.rest <= 0) reset(d, false)
        } else {
          d.y -= d.v * dt
          if (d.y <= d.floor) {
            d.rest = 0.12
            d.y = -50
            splash.set([d.x, d.floor, d.z], i * 3)
          } else splash[i * 3 + 1] = -50
        }
        const tail = d.y < -10 ? d.y : Math.max(d.y, d.floor)
        pos.set([d.x, tail, d.z, d.x, d.y < -10 ? d.y : d.y + d.len, d.z], i * 6)
      })
      geo.attributes.position.needsUpdate = true
      dots.attributes.position.needsUpdate = true
    },
    dispose() {
      geo.dispose()
      dots.dispose()
      mat.dispose()
      dotMat.dispose()
    },
  }
}

export type SceneOptions = {
  low: boolean
  state: SceneState
  finishes?: RoofMaterial[]
  brick?: string
  worn?: boolean
  extension?: boolean
  ground?: boolean
}

export function createHouseScene(canvas: HTMLCanvasElement, opts: SceneOptions) {
  const { state, low } = opts
  const finishes = opts.finishes ?? ['slate', 'clay']
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
  renderer.toneMapping = THREE.NeutralToneMapping
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  renderer.shadowMap.autoUpdate = false
  renderer.localClippingEnabled = true
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, low ? 1.5 : 2))

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(FOV)
  const env = studio(renderer)
  scene.environment = env.texture

  const house = buildHouse({
    finishes,
    condition: opts.worn ? 'worn' : 'new',
    low,
    brick: opts.brick ?? '#d8937c',
    extension: opts.extension ?? false,
  })
  scene.add(house.root)

  const key = new THREE.DirectionalLight('#fff6ea')
  key.position.set(-9, 17, 15)
  key.castShadow = true
  key.shadow.mapSize.setScalar(low ? 1024 : 2048)
  key.shadow.radius = low ? 2 : 3
  key.shadow.bias = -0.0002
  key.shadow.normalBias = 0.018
  Object.assign(key.shadow.camera, { left: -11, right: 11, top: 13, bottom: -9, near: 4, far: 44 })
  key.shadow.camera.updateProjectionMatrix()
  const rim = new THREE.DirectionalLight('#eef3ff')
  rim.position.set(14, 10, -12)
  const rimLeft = new THREE.DirectionalLight('#eef3ff')
  rimLeft.position.set(-14, 7, -9)
  scene.add(key, rim, rimLeft)

  const rects = [[-W / 2, W / 2, -D / 2, D / 2]]
  if (opts.extension) rects.push([W / 2, W / 2 + 3.1, -2.4, 2.1])
  const shadowTex = contactShadowTexture(rects, PLANE)
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(PLANE, PLANE),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, toneMapped: false, color: '#000' }),
  )
  floor.rotation.x = -Math.PI / 2
  floor.position.y = -0.004
  floor.renderOrder = -2
  floor.visible = opts.ground ?? true
  scene.add(floor)

  const rain = makeRain(low ? 260 : 620)
  scene.add(rain.group)

  let width = 1
  let height = 1
  let lifted = -1
  let shown = finishes[0]
  let sweep: { from: RoofMaterial; to: RoofMaterial; t: number } | undefined

  return {
    canvas,
    resize(w: number, h: number) {
      width = w
      height = h
      renderer.setSize(w, h, false)
    },
    setFinish(to: RoofMaterial, instant = false) {
      if (to === shown) return
      sweep = { from: shown, to, t: instant ? 1 : 0 }
      shown = to
    },
    get busy() {
      return !!sweep
    },
    render(dt: number) {
      if (sweep) {
        sweep.t = Math.min(1, sweep.t + dt / 1.2)
        const t = sweep.t
        house.setFinish(sweep.from, sweep.to, t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)
        if (t >= 1) {
          house.setFinish(sweep.to, sweep.to, 1)
          sweep = undefined
        }
        renderer.shadowMap.needsUpdate = true
      }
      if (lifted !== state.explode) {
        lifted = state.explode
        house.setExplode(lifted)
        renderer.shadowMap.needsUpdate = true
      }
      house.dims.forEach((d, i) => (d.value = state.dims[i]))
      const d = state.dark
      scene.environmentIntensity = mix(0.74, 0.4, d)
      key.intensity = mix(2.9, 2.6, d)
      key.shadow.intensity = mix(0.86, 0.72, lifted)
      rim.intensity = mix(0.5, 3.2, d)
      rimLeft.intensity = mix(0, 1.5, d)

      rain.opacity = state.rain
      if (state.rain > 0.01 && dt > 0) rain.step(Math.min(dt, 0.05))

      const v = state.view
      const aspect = width / height
      const dist = Math.max(v.mh, v.mw / aspect) / 2 / HALF
      const az = THREE.MathUtils.degToRad(v.az)
      const el = THREE.MathUtils.degToRad(v.el)
      camera.position.set(dist * Math.sin(az) * Math.cos(el), v.ty + dist * Math.sin(el), dist * Math.cos(az) * Math.cos(el))
      camera.lookAt(0, v.ty, 0)
      camera.aspect = aspect
      camera.near = Math.max(1, dist - 24)
      camera.far = dist + 40
      camera.setViewOffset(width, height, -v.sx * width, -v.sy * height, width, height)
      renderer.render(scene, camera)
    },
    dispose() {
      house.dispose()
      rain.dispose()
      env.dispose()
      shadowTex.dispose()
      floor.geometry.dispose()
      floor.material.dispose()
      key.shadow.dispose()
      renderer.dispose()
    },
  }
}

export type HouseScene = ReturnType<typeof createHouseScene>
