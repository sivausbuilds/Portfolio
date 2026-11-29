import { motion } from 'motion/react'
import { mbrDaily, mbrShare } from '../data/mbr'

const ease = [0.22, 1, 0.36, 1] as const
const reveal = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-10% 0px' }, transition: { duration: 1, ease } }

/** Small line chart: x = index, y scaled to [lo, hi]. Shaded range optional. */
function Line({
  values,
  lo,
  hi,
  labels,
  shade,
  base,
  color,
  height = 150,
}: {
  values: number[]
  lo: number
  hi: number
  labels: [number, string][]
  shade?: [number, number, string]
  base?: [number, string]
  color: string
  height?: number
}) {
  const W = 800
  const H = height
  const x = (i: number) => (i / (values.length - 1)) * W
  const y = (v: number) => H - ((v - lo) / (hi - lo)) * H
  const d = values.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')
  return (
    <motion.div
      className="lc-wrap"
      initial={{ clipPath: 'inset(0% 100% 0% 0%)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true }}
      transition={{ duration: 1.8, ease }}
    >
    <svg className="lc" viewBox={`0 -14 ${W} ${H + 40}`} preserveAspectRatio="none" role="img">
      {shade && (
        <g>
          <rect x={x(shade[0])} y={-14} width={x(shade[1]) - x(shade[0])} height={H + 14} className="lc__shade" />
          <text x={x(shade[1]) - 6} y={0} textAnchor="end" className="lc__shadelabel">{shade[2]}</text>
        </g>
      )}
      {base && (
        <g>
          <line x1={0} x2={W} y1={y(base[0])} y2={y(base[0])} className="lc__base" />
        </g>
      )}
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={2.2}
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
      />
      {labels.map(([i, t]) => (
        <text key={t} x={x(i)} y={H + 22} className="lc__x" textAnchor={i === 0 ? 'start' : i === values.length - 1 ? 'end' : 'middle'}>
          {t}
        </text>
      ))}
    </svg>
    </motion.div>
  )
}

/** Revenue per day and ad spend per day, March–April, with the outage shaded. */
export function DailyChart() {
  const n = mbrDaily.length
  const o0 = mbrDaily.findIndex((p) => p.d === '23 Apr')
  const labels: [number, string][] = [[0, '1 Mar'], [mbrDaily.findIndex((p) => p.d === '01 Apr'), '1 Apr'], [n - 1, '30 Apr']]
  return (
    <motion.figure className="chart cs-wide" {...reveal}>
      <div className="chart__panel">
        <div className="chart__head">
          <span className="label">Revenue per day</span>
          <span className="chart__key">Index, March average = 100</span>
        </div>
        <Line values={mbrDaily.map((p) => p.rev)} lo={55} hi={130} labels={labels} shade={[o0, n - 1, 'Ad outage']} base={[100, 'March average']} color="#2f6b56" />
      </div>
      <div className="chart__panel">
        <div className="chart__head">
          <span className="label">Ad spend per day</span>
          <span className="chart__key">Index, normal pace = 100</span>
        </div>
        <Line values={mbrDaily.map((p) => p.ad)} lo={0} hi={160} labels={labels} shade={[o0, n - 1, 'Spend fell 97%']} base={[100, 'Normal pace']} color="#b5453a" height={110} />
      </div>
      <figcaption className="chart__cap">Revenue held above March until 22 April, then fell with the ads. Spend stopped at the same month-to-date total as on 29 March, the clue behind H1.</figcaption>
    </motion.figure>
  )
}

/** Our share of category purchases by week. */
export function ShareChart() {
  const v = mbrShare.map((p) => p.v)
  return (
    <motion.figure className="chart chart--half" {...reveal}>
      <div className="chart__panel">
        <div className="chart__head">
          <span className="label">Our share of category purchases</span>
          <span className="chart__key">{v[0].toFixed(1)}% → {v[v.length - 1].toFixed(1)}%</span>
        </div>
        <Line values={v} lo={4.5} hi={7} labels={[[0, mbrShare[0].w], [v.length - 1, mbrShare[v.length - 1].w]]} color="#7a5a3a" height={110} />
      </div>
      <figcaption className="chart__cap">Market demand rose 8%, so the loss was ours, not the category’s.</figcaption>
    </motion.figure>
  )
}

/** Before → after metric deltas, as paired bars scaled to the larger value. */
export function Deltas({ items }: { items: { label: string; a: number; b: number; unit: string; good: boolean; note: string }[] }) {
  const f = (v: number, u: string) => (u === 'x' ? v.toFixed(2) : u === '%' ? `${v.toFixed(1)}%` : v.toFixed(0))
  return (
    <div className="deltas cs-wide">
      {items.map((it, i) => {
        const m = Math.max(it.a, it.b)
        return (
          <motion.div key={it.label} className="delta" {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }}>
            <span className="delta__head">
              <span className="label">{it.label}</span>
              <span className={`delta__chg ${it.good ? 'is-good' : 'is-bad'}`}>{it.note}</span>
            </span>
            <span className="delta__row"><em>Mar</em><span className="delta__bar delta__bar--from" style={{ width: `${(it.a / m) * 100}%` }} /><b>{f(it.a, it.unit)}</b></span>
            <span className="delta__row">
              <em>Apr</em>
              <motion.span className={`delta__bar ${it.good ? 'is-good' : 'is-bad'}`} initial={{ width: 0 }} whileInView={{ width: `${(it.b / m) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1.2, ease, delay: 0.2 + i * 0.08 }} />
              <b>{f(it.b, it.unit)}</b>
            </span>
          </motion.div>
        )
      })}
    </div>
  )
}

/** May scenarios against the +15% target. */
export function Scenarios() {
  const rows = [
    { name: 'Downside', v: -4.1, note: 'No restock in May' },
    { name: 'Base', v: 12.1, note: 'Restock by 10 May' },
    { name: 'Committed', v: 13.3, note: 'Waste ads cut', key: true },
    { name: 'Upside', v: 18.4, note: 'Restock by 1 May' },
  ]
  const lo = -8
  const hi = 22
  const pos = (v: number) => ((v - lo) / (hi - lo)) * 100
  return (
    <motion.div className="scen cs-wide" {...reveal}>
      <div className="scen__axis">
        <span className="scen__target" style={{ left: `${pos(15)}%` }}><i>Target +15%</i></span>
        <span className="scen__zero" style={{ left: `${pos(0)}%` }}><i>April</i></span>
      </div>
      {rows.map((r) => (
        <div key={r.name} className={`scen__row ${r.key ? 'is-key' : ''}`}>
          <span className="scen__name">
            {r.name}
            <em>{r.note}</em>
          </span>
          <span className="scen__track">
            <motion.span
              className={`scen__bar ${r.v < 0 ? 'is-neg' : ''}`}
              style={{ left: `${pos(Math.min(0, r.v))}%` }}
              initial={{ width: 0 }}
              whileInView={{ width: `${Math.abs(pos(r.v) - pos(0))}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease }}
            />
            <span className="scen__val" style={{ left: `${pos(Math.max(0, r.v))}%` }}>
              {r.v > 0 ? '+' : ''}
              {r.v.toFixed(1)}%
            </span>
          </span>
        </div>
      ))}
    </motion.div>
  )
}

/** Ad budget split, April vs May plan, same total. */
export function BudgetSplit() {
  const buckets = [
    { name: 'In-stock products', a: 31.7, m: 37.9, roas: '4.3', c: '#2f6b56' },
    { name: 'Mislabelled ads (H3)', a: 37.3, m: 36.1, roas: '0.4', c: '#b5453a' },
    { name: 'Stock-gated heroes', a: 17.3, m: 16.6, roas: '3.6', c: '#c9a77a' },
    { name: 'Brand ads', a: 13.6, m: 9.4, roas: '2.0', c: '#7b8985' },
  ]
  const Bar = ({ k, label }: { k: 'a' | 'm'; label: string }) => (
    <div className="bud__row">
      <span className="bud__label">{label}</span>
      <span className="bud__bar">
        {buckets.map((b, i) => (
          <motion.i
            key={b.name}
            style={{ background: b.c }}
            initial={{ flexGrow: 0.0001 }}
            whileInView={{ flexGrow: b[k] }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease, delay: i * 0.08 }}
            title={`${b.name}: ${b[k]}%`}
          >
            <span>{Math.round(b[k])}%</span>
          </motion.i>
        ))}
      </span>
    </div>
  )
  return (
    <motion.div className="bud cs-wide" {...reveal}>
      <Bar k="a" label="April" />
      <Bar k="m" label="May plan" />
      <ul className="bud__key">
        {buckets.map((b) => (
          <li key={b.name}>
            <i style={{ background: b.c }} /> {b.name} <em>ROAS {b.roas}</em>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}
