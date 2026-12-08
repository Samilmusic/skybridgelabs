import { useEffect, useRef } from 'react'

type Vec = [number, number, number]

type Props = {
  /** Index of the pylon to highlight (0–3), or -1 for none */
  active: number
  className?: string
  onPylonHover?: (i: number) => void
}

const PYLONS = [-4.6, -1.55, 1.55, 4.6]
const HEIGHTS = [3.1, 3.9, 3.9, 3.1]
const HALF_W = 0.62
const CABLES = 7

/**
 * A cable-stayed bridge rendered in perspective on a 2D canvas. Pulses of light
 * travel along the deck and up the stays to represent data moving between layers.
 * Pointer position steers the camera; reduced-motion users get a single still frame.
 */
export default function BridgeCanvas({ active, className = '', onPylonHover }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const activeRef = useRef(active)
  const hoverCb = useRef(onPylonHover)
  activeRef.current = active
  hoverCb.current = onPylonHover

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let W = 0, H = 0, dpr = 1
    let raf = 0
    let visible = true
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
    const projectedTops: [number, number][] = []

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = r.width; H = r.height
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !reduce) loop() })
    io.observe(canvas)

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      pointer.tx = ((e.clientX - r.left) / r.width) * 2 - 1
      pointer.ty = ((e.clientY - r.top) / r.height) * 2 - 1
      if (hoverCb.current && projectedTops.length) {
        const mx = e.clientX - r.left
        let best = -1, bestD = 70
        projectedTops.forEach(([px], i) => { const d = Math.abs(px - mx); if (d < bestD) { bestD = d; best = i } })
        if (best >= 0 && e.clientY - r.top < H * 0.85) hoverCb.current(best)
      }
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    // Static geometry: pylons, stays and deck
    type Seg = { a: Vec; b: Vec; pylon: number; kind: 'stay' | 'leg' | 'deck' | 'rib' }
    const segs: Seg[] = []
    PYLONS.forEach((px, i) => {
      const top: Vec = [px, HEIGHTS[i], 0]
      segs.push({ a: [px, -0.9, -HALF_W], b: top, pylon: i, kind: 'leg' })
      segs.push({ a: [px, -0.9, HALF_W], b: top, pylon: i, kind: 'leg' })
      for (let k = 1; k <= CABLES; k++) {
        const off = k * 0.21
        for (const side of [-1, 1]) for (const z of [-HALF_W, HALF_W]) segs.push({ a: [px + side * off, 0, z], b: [px, HEIGHTS[i] - k * 0.12, 0], pylon: i, kind: 'stay' })
      }
    })
    for (const z of [-HALF_W, HALF_W]) segs.push({ a: [-7.6, 0, z], b: [7.6, 0, z], pylon: -1, kind: 'deck' })
    for (let x = -7.6; x <= 7.61; x += 0.4) segs.push({ a: [x, 0, -HALF_W], b: [x, 0, HALF_W], pylon: -1, kind: 'rib' })

    // Moving pulses
    const pulses = Array.from({ length: 34 }, (_, n) => ({ seg: n % 3 === 0 ? -1 : Math.floor(Math.random() * segs.length), t: Math.random(), speed: 0.0025 + Math.random() * 0.004, z: Math.random() > 0.5 ? HALF_W : -HALF_W }))

    const project = (p: Vec, yaw: number, pitch: number): [number, number, number] => {
      let [x, y, z] = p
      const cy = Math.cos(yaw), sy = Math.sin(yaw)
      ;[x, z] = [x * cy - z * sy, x * sy + z * cy]
      const cp = Math.cos(pitch), sp = Math.sin(pitch)
      ;[y, z] = [y * cp - z * sp, y * sp + z * cp]
      const dist = 15
      const f = Math.min(W, H * 1.9) * 1.05
      const s = f / (dist + z)
      return [W / 2 + x * s, H * 0.6 - y * s, s]
    }

    let t0 = performance.now()
    const draw = (now: number) => {
      const dt = Math.min(48, now - t0); t0 = now
      pointer.x += (pointer.tx - pointer.x) * 0.04
      pointer.y += (pointer.ty - pointer.y) * 0.04
      const time = reduce ? 0 : now / 1000
      const yaw = -0.38 + pointer.x * 0.22 + Math.sin(time * 0.12) * 0.05
      const pitch = 0.2 + pointer.y * 0.06
      ctx.clearRect(0, 0, W, H)

      // Reflection field: dotted water plane
      ctx.fillStyle = 'rgba(196,123,148,0.16)'
      for (let gx = -9; gx <= 9; gx += 0.6) for (let gz = -4; gz <= 4; gz += 0.6) {
        const [sx, sy, s] = project([gx, -0.9 - Math.sin(gx * 0.8 + time) * 0.04, gz], yaw, pitch)
        const r = Math.max(0.4, s * 0.012)
        ctx.fillRect(sx, sy, r, r)
      }

      const act = activeRef.current
      for (const sg of segs) {
        const [ax, ay, as] = project(sg.a, yaw, pitch)
        const [bx, by] = project(sg.b, yaw, pitch)
        const depth = Math.min(1, Math.max(0.25, (as - 40) / 60))
        const hi = sg.pylon === act
        let color: string, width: number
        if (sg.kind === 'leg') { color = hi ? `rgba(248,244,240,${0.95 * depth})` : `rgba(216,211,213,${0.55 * depth})`; width = hi ? 2.4 : 1.8 }
        else if (sg.kind === 'stay') { color = hi ? `rgba(227,184,199,${0.85 * depth})` : `rgba(196,123,148,${0.32 * depth})`; width = hi ? 1.1 : 0.7 }
        else if (sg.kind === 'deck') { color = `rgba(248,244,240,${0.7 * depth})`; width = 1.6 }
        else { color = `rgba(196,123,148,${0.16 * depth})`; width = 0.6 }
        ctx.strokeStyle = color; ctx.lineWidth = width
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke()
      }

      projectedTops.length = 0
      PYLONS.forEach((px, i) => {
        const [sx, sy] = project([px, HEIGHTS[i] + 0.05, 0], yaw, pitch)
        projectedTops.push([sx, sy])
        const hi = i === act
        ctx.beginPath(); ctx.arc(sx, sy, hi ? 4.5 : 3, 0, Math.PI * 2)
        ctx.fillStyle = hi ? '#F8F4F0' : 'rgba(196,123,148,0.9)'; ctx.fill()
        if (hi) {
          const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, 46)
          g.addColorStop(0, 'rgba(196,123,148,0.45)'); g.addColorStop(1, 'rgba(196,123,148,0)')
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx, sy, 46, 0, Math.PI * 2); ctx.fill()
        }
      })

      for (const p of pulses) {
        if (!reduce) p.t += p.speed * (dt / 16)
        if (p.t > 1) { p.t = 0; p.seg = Math.random() < 0.35 ? -1 : Math.floor(Math.random() * segs.length); p.z = Math.random() > 0.5 ? HALF_W : -HALF_W }
        let pt: Vec
        if (p.seg === -1) pt = [-7.6 + p.t * 15.2, 0, p.z]
        else {
          const s = segs[p.seg]
          if (s.kind === 'rib') continue
          pt = [s.a[0] + (s.b[0] - s.a[0]) * p.t, s.a[1] + (s.b[1] - s.a[1]) * p.t, s.a[2] + (s.b[2] - s.a[2]) * p.t]
        }
        const [sx, sy, sc] = project(pt, yaw, pitch)
        const r = Math.max(1, sc * 0.03)
        const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, r * 4)
        g.addColorStop(0, 'rgba(255,236,243,0.95)'); g.addColorStop(1, 'rgba(196,123,148,0)')
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx, sy, r * 4, 0, Math.PI * 2); ctx.fill()
      }
    }

    const loop = () => {
      cancelAnimationFrame(raf)
      const tick = (now: number) => { draw(now); if (visible) raf = requestAnimationFrame(tick) }
      raf = requestAnimationFrame(tick)
    }
    if (reduce) {
      draw(performance.now())
      const id = window.setInterval(() => draw(performance.now()), 250) // keeps highlight in sync without animating
      return () => { clearInterval(id); ro.disconnect(); io.disconnect(); window.removeEventListener('pointermove', onMove) }
    }
    loop()
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener('pointermove', onMove) }
  }, [])

  return <canvas ref={canvasRef} className={`block h-full w-full ${className}`} aria-hidden="true" />
}
