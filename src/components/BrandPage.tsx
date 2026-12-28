import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { work, type CaseStudy } from '../data/work'
import type { Brand, Swatch } from '../data/brands'
import { navigate } from '../lib/router'
import { scrollTo } from '../lib/smooth'
import { Arch, Orb, Tent, Wave } from './BrandArt'
import { Construction, Misuse, Pairs, People, StorePage, Story, Sum } from './BrandKit'
import { Contact } from './Contact'
import { Arrow } from './Header'
import { DRAWN } from './BrandPeople'
import { FILM_PLAY_EVENT, LaunchFilm } from './LaunchFilm'
import { AutoVideo } from './Media'
import { plain, Rich } from './Rich'
import '../styles/brand.css'

const ease = [0.22, 1, 0.36, 1] as const
const V = '/work/vizhabook-brand'
const K = '/work/kuralio-brand'

/** A brand identity project. The page is set in the brand's own type and colour; the portfolio only frames it. */
export function BrandPage({ item, brand }: { item: CaseStudy; brand: Brand }) {
  const next = work[(work.findIndex((w) => w.slug === item.slug) + 1) % work.length]
  useEffect(() => {
    document.title = `${plain(item.title)} — Sivadarshan`
    return () => {
      document.title = 'Sivadarshan — Product Designer, CRO Strategist & Product Manager'
    }
  }, [item])

  return (
    <div className={`bp bp--${brand.world}`} style={{ ['--accent' as string]: item.tone[1] }}>
      <Hero item={item} brand={brand} />

      {item.film && (
        <section className="bp-film" id="cs-film" aria-label={item.film.title}>
          <div className="bp-wrap">
            <LaunchFilm film={item.film} />
          </div>
        </section>
      )}

      <Story story={brand.story} />

      <section className="bp-sec bp-idea">
        <div className="bp-wrap">
          <Up>
            <h2 className="bp-h bp-h--xl">{brand.idea.title}</h2>
          </Up>
          <div className="bp-idea__row">
            <Up className="bp-idea__mark">
              <Construction brand={brand} />
            </Up>
            <div>
              <Up>
                <p className="bp-p bp-p--lg">{brand.idea.body}</p>
              </Up>
              <dl className="bp-parts">
                {brand.idea.parts.map((x, i) => (
                  <Up key={x.title} delay={i * 0.08}>
                    <dt>{x.title}</dt>
                    <dd>{x.body}</dd>
                  </Up>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="bp-sec bp-logo">
        <div className="bp-wrap">
          <Head title={brand.logo.title} body={brand.logo.body} />
          <Sum brand={brand} />
          <div className="bp-logos">
            <Up className="bp-tile bp-tile--light bp-tile--wide">
              <Lockup world={brand.world} tone="dark" />
            </Up>
            <Up className="bp-tile bp-tile--icon" delay={0.08}>
              <img className="bp-appicon" src={brand.logo.icon} alt={`${item.name} app icon`} />
            </Up>
            <Up className="bp-tile bp-tile--mono">
              <img src={brand.logo.mono} alt={`${item.name} symbol in one colour`} />
            </Up>
            <Up className="bp-tile bp-tile--deep bp-tile--wide" delay={0.08}>
              <Lockup world={brand.world} tone="light" />
            </Up>
          </div>
          <div className="bp-rules">
            <Up>
              <span className="bp-clear" aria-hidden>
                <img src={brand.logo.mark} alt="" />
              </span>
              <p>{brand.logo.clear}</p>
            </Up>
            <Up delay={0.08}>
              <span className="bp-sizes" aria-hidden>
                {[88, 56, 32, 20].map((s) => (
                  <img key={s} src={brand.logo.icon} alt="" style={{ height: s }} />
                ))}
              </span>
              <p>{brand.logo.min}</p>
            </Up>
          </div>
          <Misuse brand={brand} />
        </div>
      </section>

      <section className="bp-sec bp-colour">
        <div className="bp-wrap">
          <Head title={brand.palette.title} body={brand.palette.body} />
        </div>
        <Palette swatches={brand.palette.swatches} />
        <Pairs pairs={brand.palette.pairs} ratio={ratio} />
      </section>

      <Type brand={brand} />

      {brand.people && <People people={brand.people} />}

      <Signature brand={brand} />

      {brand.store && <StorePage store={brand.store} />}

      <section className="bp-sec bp-use">
        <div className="bp-wrap">
          <Head title={brand.use.title} body={brand.use.body} />
          {brand.world === 'vizhabook' ? <VizhaUse /> : <KuralioUse />}
        </div>
      </section>

      <div className="bp-pattern" aria-hidden />

      <section className="bp-sec bp-voice">
        <div className="bp-wrap">
          <Up>
            <h2 className="bp-h">{brand.voice.title}</h2>
          </Up>
          <ul>
            {brand.voice.pairs.map((x) => (
              <li key={x.say}>
                <Up>
                  <p className="bp-voice__say">{x.say}</p>
                  <p className="bp-voice__not">
                    not <s>{x.not}</s>
                  </p>
                </Up>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="cs-contact">
        <Contact variant="product" label={`Want a brand like ${item.name}?`} />
      </div>

      <div className="container cs-next">
        <span className="rule" />
        <a
          href={`/work/${next.slug}`}
          className="cs-next__link"
          onClick={(e) => {
            e.preventDefault()
            navigate(`/work/${next.slug}`)
          }}
        >
          <span className="label">Next · {next.kicker}</span>
          <span className="cs-next__title">
            <Rich text={next.title} fancy />
          </span>
          <span className="btn-wrap">
            <span className="btn btn--ink">
              View project <Arrow />
            </span>
          </span>
        </a>
      </div>
    </div>
  )
}

/** Rises into place the first time it is seen. */
export function Up({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 1.1, ease, delay }}
    >
      {children}
    </motion.div>
  )
}

export function Head({ title, body }: { title: string; body: string }) {
  return (
    <Up className="bp-head">
      <h2 className="bp-h">{title}</h2>
      <p className="bp-p">{body}</p>
    </Up>
  )
}

/** Symbol and name together. Kuralio's name is a drawing; VizhaBook's is set in Geist SemiBold. */
function Lockup({ world, tone }: { world: Brand['world']; tone: 'light' | 'dark' }) {
  if (world === 'kuralio') return <img className="bp-lockup" src={`${K}/lockup-${tone}.svg`} alt="Kuralio logo" />
  return (
    <span className={`bp-lockup bp-lockup--vizha is-${tone}`} role="img" aria-label="VizhaBook logo">
      <img src={`${V}/${tone === 'light' ? 'mark' : 'icon'}.svg`} alt="" />
      <span aria-hidden>VizhaBook</span>
    </span>
  )
}

function Hero({ item, brand }: { item: CaseStudy; brand: Brand }) {
  const ref = useRef<HTMLElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const artY = useTransform(scrollYProgress, [0, 1], ['0%', still ? '0%' : '14%'])
  const logoY = useTransform(scrollYProgress, [0, 1], ['0%', still ? '0%' : '-30%'])
  const vizha = brand.world === 'vizhabook'
  return (
    <header className="bp-hero" ref={ref}>
      <motion.div className="bp-hero__art" style={{ y: artY }}>
        {vizha ? <Tent /> : <Orb />}
      </motion.div>
      <span className="bp-hero__veil" aria-hidden />

      <div className="bp-wrap bp-hero__in">
        <a
          className="bp-back"
          href="/#work"
          onClick={(e) => {
            e.preventDefault()
            navigate('/', '#work')
          }}
        >
          <span className="cs-back__arrow">
            <Arrow />
          </span>
          All work
        </a>

        <motion.h1 className="bp-hero__logo" style={{ y: logoY }}>
          <span className="sr-only">{plain(item.title)}</span>
          <motion.img
            className="bp-hero__mark"
            src={brand.logo.mark}
            alt=""
            initial={{ opacity: 0, scale: 0.86, filter: 'blur(14px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.6, ease, delay: 0.35 }}
          />
          <motion.span
            className="bp-hero__name"
            aria-hidden
            initial={{ opacity: 0, y: 40, filter: 'blur(14px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.4, ease, delay: 0.75 }}
          >
            {vizha ? 'VizhaBook' : <img src={`${K}/wordmark-light.svg`} alt="" />}
          </motion.span>
          <motion.span
            className="bp-hero__line"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease, delay: 1.1 }}
          >
            <Rich text={brand.line} />
          </motion.span>
        </motion.h1>

        <motion.div className="bp-hero__foot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 1.4 }}>
          <dl>
            {item.meta.map((m) => (
              <div key={m.label}>
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
          <div className="bp-hero__cta">
            {item.film && (
              <button
                type="button"
                className="bp-btn bp-btn--fill"
                onClick={() => {
                  scrollTo('#cs-film')
                  window.dispatchEvent(new Event(FILM_PLAY_EVENT))
                }}
              >
                Watch the film
              </button>
            )}
            {item.facts.primary && (
              <a className="bp-btn" href={item.facts.primary.href} target="_blank" rel="noopener noreferrer">
                {item.facts.primary.label} <Arrow />
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </header>
  )
}

/* ───────── Colour ───────── */
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
const lum = (hex: string) => {
  const [r, g, b] = rgb(hex).map((v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const ratio = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}

/** Bars sized by how much of the brand each colour covers. Press one to copy its hex value. */
function Palette({ swatches }: { swatches: Swatch[] }) {
  const [copied, setCopied] = useState('')
  useEffect(() => {
    if (!copied) return
    const id = window.setTimeout(() => setCopied(''), 1600)
    return () => window.clearTimeout(id)
  }, [copied])
  return (
    <div className="bp-pal">
      {swatches.map((s) => {
        const white = ratio(s.hex, '#FFFFFF')
        const black = ratio(s.hex, '#141014')
        const on = white >= black ? '#ffffff' : '#141014'
        return (
          <button
            key={s.hex}
            type="button"
            className="bp-sw"
            style={{ background: s.hex, color: on, flexGrow: s.share }}
            onClick={() => navigator.clipboard?.writeText(s.hex).then(() => setCopied(s.hex), () => {})}
            aria-label={`${s.name}, ${s.hex}. ${s.role}. Copy hex value`}
          >
            <span className="bp-sw__name">{s.name}</span>
            <span className="bp-sw__info">
              <span>{s.role}</span>
              <b>{copied === s.hex ? 'Copied' : s.hex}</b>
              <small>RGB {rgb(s.hex).join(' ')}</small>
              <small>
                {on === '#ffffff' ? 'White' : 'Dark'} text {Math.max(white, black).toFixed(1)}:1
              </small>
            </span>
          </button>
        )
      })}
      <span className="sr-only" role="status">
        {copied && `${copied} copied`}
      </span>
    </div>
  )
}

/* ───────── Type ───────── */
function Type({ brand }: { brand: Brand }) {
  const { type } = brand
  const [i, setI] = useState(0)
  const script = type.scripts?.[i]
  return (
    <section className="bp-sec bp-type">
      <div className="bp-wrap">
        <Head title={type.title} body={type.body} />
        {type.scripts && script ? (
          <Up className="bp-scripts">
            <p className="bp-scripts__word" lang={script.lang} key={script.lang}>
              {script.word}
            </p>
            <div className="bp-scripts__pick" role="group" aria-label="Language">
              {type.scripts.map((s, k) => (
                <button key={s.lang} type="button" aria-pressed={k === i} onClick={() => setI(k)} onPointerEnter={(e) => e.pointerType === 'mouse' && setI(k)}>
                  {s.name}
                </button>
              ))}
            </div>
          </Up>
        ) : (
          <Up className="bp-aa">
            <span>Ask</span>
            <em>why.</em>
          </Up>
        )}
        <div className="bp-faces">
          <Up className="bp-face bp-face--display">
            <p className="bp-face__sample">{type.display.sample}</p>
            <p className="bp-face__abc" aria-hidden>ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789 ₹$€&?!</p>
            <p className="bp-face__meta"><b>{type.display.name}</b> {type.display.note}</p>
          </Up>
          <Up className="bp-face bp-face--text" delay={0.08}>
            <p className="bp-face__sample">{type.text.sample}</p>
            <p className="bp-face__abc" aria-hidden>ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789 ₹$€&?!</p>
            <p className="bp-face__meta"><b>{type.text.name}</b> {type.text.note}</p>
          </Up>
        </div>
      </div>
    </section>
  )
}

/* ───────── Signature element ───────── */
function Signature({ brand }: { brand: Brand }) {
  const ref = useRef<HTMLElement>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <section className="bp-sig" ref={ref}>
      {brand.world === 'vizhabook' ? <Tent lit={seen} /> : (
        <>
          <Orb />
          <Wave />
        </>
      )}
      <div className="bp-wrap bp-sig__text">
        <Up>
          <h2 className="bp-h">{brand.signature.title}</h2>
          <p className="bp-p">{brand.signature.body}</p>
        </Up>
      </div>
    </section>
  )
}

/* ───────── In use ───────── */
const Phone = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`bp-phone ${className}`}>
    <div>{children}</div>
  </div>
)

function VizhaUse() {
  return (
    <div className="bp-grid">
      <Up className="bp-cell bp-cell--a">
        <Tent />
        <div className="bp-banner">
          <Lockup world="vizhabook" tone="light" />
          <p>Every item. Every rupee.<br />In one app.</p>
        </div>
        <div className="bp-banner__cast" aria-hidden>
          {(['founder', 'mother', 'daughter', 'worker'] as const).map((who) => {
            const Figure = DRAWN[who]
            return <svg key={who} viewBox="0 60 300 340"><Figure /></svg>
          })}
        </div>
        <Tag>Shop banner, proposal</Tag>
      </Up>
      <Up className="bp-cell bp-cell--b" delay={0.08}>
        <Arch />
        <div className="bp-archtext">
          <img src={`${V}/mark.svg`} alt="" />
          <p>The items go out.<br />Then they come home.</p>
        </div>
        <Tag>Proposal</Tag>
      </Up>
      <Up className="bp-cell bp-cell--c">
        <div className="bp-card bp-card--back"><img src={`${V}/mark.svg`} alt="" /></div>
        <div className="bp-card bp-card--front">
          <Lockup world="vizhabook" tone="dark" />
          <p>The app for tent houses<br />and function rental shops</p>
        </div>
        <Tag>Proposal</Tag>
      </Up>
      <Up className="bp-cell bp-cell--d" delay={0.08}>
        <img className="bp-bill" src={`${V}/shop-1.webp`} alt="A bill made with VizhaBook, in plum" loading="lazy" />
        <Tag>Real bill, sample shop</Tag>
      </Up>
    </div>
  )
}

function KuralioUse() {
  return (
    <div className="bp-grid">
      <Up className="bp-cell bp-cell--a">
        <p className="bp-board">Know the <em>why</em> behind every customer answer.</p>
        <img className="bp-board__logo" src={`${K}/lockup-mono.svg`} alt="Kuralio logo in white" />
        <Orb />
        <Tag>Proposal</Tag>
      </Up>
      <Up className="bp-cell bp-cell--b" delay={0.08}>
        <Phone className="is-video"><AutoVideo src="/work/kuralio/mobile-try.mp4" /></Phone>
        <Tag>Real product</Tag>
      </Up>
      <Up className="bp-cell bp-cell--c">
        <div className="bp-card bp-card--back"><img src={`${K}/mark-mono.svg`} alt="" /></div>
        <div className="bp-card bp-card--front">
          <Lockup world="kuralio" tone="dark" />
          <p>Voice surveys for research<br />and product teams</p>
        </div>
        <Tag>Proposal</Tag>
      </Up>
      <Up className="bp-cell bp-cell--d" delay={0.08}>
        <p className="bp-quote">
          “The dashboard is <mark className="is-good">really clear</mark>, but <mark className="is-bad">search never finds my files</mark>.”
        </p>
        <Tag>Highlight system</Tag>
      </Up>
    </div>
  )
}

const Tag = ({ children }: { children: ReactNode }) => <span className="bp-tag">{children}</span>
