import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/smooth'

/* The living pieces of each brand: tent and lamps for VizhaBook, orb and wave for Kuralio. */

/** Strings of lamps from the top of the tent to its sides: start %, how far down the side, how many lamps. Same curve as the product. */
const STRINGS = [
  [34, 12, 9],
  [20, 31, 9],
  [9, 58, 10],
].flatMap(([from, down, many], s) =>
  [0, 1].map((right) => {
    const x = (v: number) => (right ? 100 - v : v)
    const mid = [from * 0.42, down * 0.72]
    return {
      d: `M${x(from)} -2 Q${x(mid[0])} ${mid[1]} ${x(-2)} ${down}`,
      lamps: Array.from({ length: many }, (_, i) => {
        const t = (i + 0.7) / many
        const q = (a: number, b: number, c: number) => (1 - t) ** 2 * a + 2 * t * (1 - t) * b + t * t * c
        return { x: x(q(from, mid[0], -2)), y: q(-2, mid[1], down), wait: 0.3 + t * 1.2 + s * 0.3 }
      }),
    }
  }),
)

export function Tent({ lit = true }: { lit?: boolean }) {
  return (
    <div className={`tent ${lit ? 'is-lit' : ''}`} aria-hidden>
      <picture>
        <source media="(max-width: 760px)" srcSet="/work/vizhabook-brand/tent-tall.webp" />
        <img src="/work/vizhabook-brand/tent.webp" alt="" />
      </picture>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        {STRINGS.map((s) => (
          <path key={s.d} d={s.d} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      {STRINGS.flatMap((s) => s.lamps).map((l) => (
        <i key={`${l.x}-${l.y}`} style={{ left: `${l.x}%`, top: `${l.y}%`, ['--wait' as string]: `${l.wait}s` }} />
      ))}
    </div>
  )
}

export function Orb({ className = '' }: { className?: string }) {
  return (
    <div className={`orb ${className}`} aria-hidden>
      <img src="/work/kuralio-brand/orb.webp" alt="" />
    </div>
  )
}

/** A row of voice bars. It breathes on its own and swells under the pointer. */
export function Wave({ bars = 64 }: { bars?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const items = [...el.children] as HTMLElement[]
    const draw = (t: number, at: number, heat: number) =>
      items.forEach((b, i) => {
        const u = i / (items.length - 1)
        const env = Math.sin(Math.PI * u) ** 1.4
        const voice = Math.abs(Math.sin(i * 0.9 + t * 2.1) * 0.55 + Math.sin(i * 0.37 - t * 1.3) * 0.45)
        const near = Math.exp(-(((u - at) / 0.09) ** 2)) * heat
        b.style.transform = `scaleY(${Math.min(1, 0.05 + env * voice * 0.62 + near * 0.6)})`
      })
    draw(0.6, 0.5, 0)
    if (prefersReducedMotion()) return
    let raf = 0
    let at = 0.5
    let goal = 0.5
    let heat = 0
    let hot = 0
    const loop = (ms: number) => {
      at += (goal - at) * 0.14
      heat += (hot - heat) * 0.08
      draw(ms / 1000, at, heat)
      raf = requestAnimationFrame(loop)
    }
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      if (e.isIntersecting) raf = requestAnimationFrame(loop)
    })
    io.observe(el)
    const host = el.parentElement ?? el
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      goal = (e.clientX - r.left) / r.width
      hot = 1
    }
    const leave = () => (hot = 0)
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerleave', leave)
    }
  }, [])
  return (
    <div className="wave" ref={ref} aria-hidden>
      {Array.from({ length: bars }, (_, i) => (
        <i key={i} />
      ))}
    </div>
  )
}

/** The arch of a wedding stage: scalloped sides that rise to a point. `inset` draws it again, smaller, as a line. */
const arch = (inset = 0) => {
  const W = 1000
  const H = 2200
  const mid = W / 2
  const foot = 520 + inset * 0.2
  const tip = 6 + inset * 1.35
  const n = 4
  const pts = Array.from({ length: n + 1 }, (_, i) => {
    const a = (i / (n + 0.55)) * (Math.PI / 2)
    return [mid - (mid - inset) * Math.cos(a), foot - (foot - tip - 60) * Math.sin(a)]
  })
  let left = ''
  let right = ''
  for (let i = 1; i <= n; i++) {
    const [ax, ay] = pts[i - 1]
    const [bx, by] = pts[i]
    const r = Math.hypot(bx - ax, by - ay) * 0.56
    left += `A${r} ${r} 0 0 1 ${bx} ${by}`
    right = `A${r} ${r} 0 0 1 ${W - ax} ${ay}` + right
  }
  const [ex, ey] = pts[n]
  const d = mid - ex
  return `M${inset} ${H}V${foot}${left}C${ex + d * 0.1} ${ey - 62} ${mid - d * 0.2} ${tip + 46} ${mid} ${tip}C${mid + d * 0.2} ${tip + 46} ${W - ex - d * 0.1} ${ey - 62} ${W - ex} ${ey}${right}V${H}Z`
}
export const ARCH = [0, 30, 46].map(arch)

export function Arch() {
  return (
    <svg className="arch" viewBox="0 0 1000 2200" preserveAspectRatio="xMidYMin slice" aria-hidden>
      <defs>
        <linearGradient id="arch-p" x1="0" y1="0" x2="0.4" y2="1">
          <stop stopColor="#8f1c4e" />
          <stop offset="0.5" stopColor="#74123c" />
          <stop offset="1" stopColor="#3f0820" />
        </linearGradient>
        <linearGradient id="arch-g" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#f8e7c0" />
          <stop offset="0.45" stopColor="#d9a441" />
          <stop offset="0.7" stopColor="#f3d894" />
          <stop offset="1" stopColor="#c08a2e" />
        </linearGradient>
      </defs>
      <path d={ARCH[0]} fill="url(#arch-p)" />
      <path d={ARCH[1]} fill="none" stroke="url(#arch-g)" strokeWidth="5" />
      <path d={ARCH[2]} fill="none" stroke="url(#arch-g)" strokeWidth="1.5" />
    </svg>
  )
}
