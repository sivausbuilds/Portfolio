import { useId, useRef } from 'react'
import type { Brand } from '../data/brands'
import { scrollTo } from '../lib/smooth'
import { ARCH } from './BrandArt'
import { DRAWN } from './BrandPeople'
import { Head, Up } from './BrandPage'
import { FILM_PLAY_EVENT } from './LaunchFilm'

/* The working parts of a brand book: film story, logo build, misuse, pairings, people and the store page. */

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
const playFrom = (at: number) => {
  scrollTo('#cs-film')
  window.dispatchEvent(new CustomEvent(FILM_PLAY_EVENT, { detail: at }))
}

/** Stills from the launch film. The two that carry the idea are large. Press any of them to play from there. */
export function Story({ story }: { story: Brand['story'] }) {
  return (
    <section className="bp-sec bp-story">
      <div className="bp-wrap">
        <Head title={story.title} body={story.body} />
        <ol>
          {story.frames.map((f, i) => (
            <li key={f.at} className={f.big ? 'is-big' : ''}>
              <Up delay={(i % 3) * 0.07}>
                <button type="button" onClick={() => playFrom(f.at)} aria-label={`Play the film from ${clock(f.at)}: ${f.note}`}>
                  <span className="bp-story__pic">
                    <img src={f.src} alt="" width="960" height="540" loading="lazy" />
                  </span>
                  <span className="bp-story__cap">
                    <span>{f.note}</span>
                    <time>{clock(f.at)}</time>
                  </span>
                </button>
              </Up>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/** The mark with the lines it was built on. */
export function Construction({ brand }: { brand: Brand }) {
  const vizha = brand.world === 'vizhabook'
  return (
    <div className="bp-build" aria-hidden>
      <img src={brand.logo.mark} alt="" />
      {vizha ? (
        <svg viewBox="44 30 424 420">
          <path d="M256 -20V500M64 20V470M448 20V470M10 112H502M10 322H502M10 432H502" />
          <path d="M256 112L64 322M256 112L448 322" />
          <circle cx="256" cy="86" r="22" />
          <circle cx="256" cy="112" r="3" className="is-dot" />
        </svg>
      ) : (
        <svg viewBox="0 0 379.2 361.4">
          <path d="M-50 181H430M127.6 -40V400M0 -40V400M379.2 -40V400M-50 0H430M-50 361.4H430" />
          <circle cx="127.6" cy="181" r="73.500" />
          <circle cx="266" cy="181" r="3" className="is-dot" />
        </svg>
      )}
    </div>
  )
}

/** Lamp + roof + book = the logo. */
export function Sum({ brand }: { brand: Brand }) {
  const { sum } = brand.logo
  return (
    <Up className="bp-sum">
      {sum.map((p) => (
        <figure key={p.name}>
          <span>
            <img src={p.src} alt="" style={{ height: `${p.size}%` }} />
          </span>
          <figcaption>{p.name}</figcaption>
        </figure>
      ))}
    </Up>
  )
}

const WRONG = [
  { how: 'stretch', note: 'Don’t stretch it.' },
  { how: 'tilt', note: 'Don’t tilt it.' },
  { how: 'hue', note: 'Don’t change its colours.' },
  { how: 'fade', note: 'Don’t place it where it fades.' },
  { how: 'busy', note: 'Don’t put it on a busy picture.' },
  { how: 'box', note: 'Don’t add outlines or glows.' },
]
export function Misuse({ brand }: { brand: Brand }) {
  return (
    <ul className="bp-wrong">
      {WRONG.map((w, i) => (
        <li key={w.how}>
          <Up delay={(i % 3) * 0.06}>
            <span className={`is-${w.how}`}>
              <img src={brand.logo.mark} alt="" loading="lazy" />
            </span>
            <p>{w.note}</p>
          </Up>
        </li>
      ))}
    </ul>
  )
}

/** Text and ground that are allowed together, with the contrast worked out from the two colours. */
export function Pairs({ pairs, ratio }: { pairs: Brand['palette']['pairs']; ratio: (a: string, b: string) => number }) {
  return (
    <ul className="bp-pairs">
      {pairs.map((p) => (
        <li key={p.ground + p.text} style={{ background: p.ground, color: p.text }}>
          <b>{p.words}</b>
          <span>
            {p.use}
            <small>{ratio(p.ground, p.text).toFixed(1)}:1</small>
          </span>
        </li>
      ))}
    </ul>
  )
}

export function People({ people }: { people: NonNullable<Brand['people']> }) {
  const id = useId()
  return (
    <section className="bp-sec bp-people">
      <div className="bp-wrap">
        <Head title={people.title} body={people.body} />
        <ul>
          {people.cast.map((p, i) => {
            const Figure = DRAWN[p.who]
            const plum = i % 2 === 0
            return (
              <li key={p.who}>
                <Up delay={i * 0.08}>
                  <svg viewBox="-12 -4 1024 1400" aria-hidden>
                    <clipPath id={`${id}${i}`}>
                      <path d={ARCH[0]} />
                    </clipPath>
                    <g clipPath={`url(#${id}${i})`}>
                      <path d="M0 0H1000V1400H0Z" fill={plum ? '#7a1440' : '#e8b95a'} />
                      <circle cx="500" cy="760" r="450" fill={plum ? '#a02a5e' : '#f8dd9c'} />
                      <g transform="translate(20 116) scale(3.2)">
                        <Figure />
                      </g>
                    </g>
                    <path d={ARCH[0]} fill="none" stroke={plum ? '#d9a441' : '#8c1c4d'} strokeWidth="14" />
                  </svg>
                  <h3>{p.title}</h3>
                  <p>{p.after}</p>
                </Up>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/** The Google Play page as designed: feature graphic, then every screenshot in a rail you can swipe. */
export function StorePage({ store }: { store: NonNullable<Brand['store']> }) {
  const rail = useRef<HTMLUListElement>(null)
  const move = (dir: number) => {
    const el = rail.current
    const card = el?.children[1] as HTMLElement | undefined
    if (el && card) el.scrollBy({ left: dir * card.offsetWidth * 2, behavior: 'smooth' })
  }
  return (
    <section className="bp-sec bp-store">
      <div className="bp-wrap">
        <Head title={store.title} body={store.body} />
        <Up className="bp-store__top">
          <figure className="is-feature">
            <img src={store.feature} alt="Google Play feature graphic: VizhaBook. Every item. Every rupee. In one app." width="1024" height="500" loading="lazy" />
            <figcaption>Feature graphic, 1024 × 500</figcaption>
          </figure>
          <figure className="is-icon">
            <span>
              <img src={store.icon} alt="VizhaBook store icon" width="512" height="512" loading="lazy" />
            </span>
            <figcaption>Store icon, 512 × 512</figcaption>
          </figure>
        </Up>
        <div className="bp-store__bar">
          <p>{store.shots.length} screenshots, 1080 × 1920</p>
          <div>
            <button type="button" onClick={() => move(-1)} aria-label="Previous screenshots"><Chevron /></button>
            <button type="button" onClick={() => move(1)} aria-label="Next screenshots"><Chevron /></button>
          </div>
        </div>
      </div>
      <ul className="bp-rail" ref={rail} tabIndex={0} aria-label="Google Play screenshots">
        {store.shots.map((s) => (
          <li key={s.src}>
            <img src={s.src} alt={s.alt} width="810" height="1440" loading="lazy" draggable={false} />
          </li>
        ))}
      </ul>
    </section>
  )
}

const Chevron = () => (
  <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="m9 5 7 7-7 7" />
  </svg>
)
