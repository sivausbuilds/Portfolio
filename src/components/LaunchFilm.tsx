import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { Film } from '../data/work'
import { LiquidGlass } from './LiquidGlass'
import { scrollTo } from '../lib/smooth'

const ease = [0.22, 1, 0.36, 1] as const
const TALL = '(max-width: 720px)'
export const FILM_PLAY_EVENT = 'film:play'

/** Set by the home page card: the next film that mounts scrolls into view and plays with sound. */
let pendingPlay = false
export const requestFilmPlay = () => {
  pendingPlay = true
}

const fmt = (s: number) => {
  if (!Number.isFinite(s)) return '0:00'
  const m = Math.floor(s / 60)
  return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}`
}

/**
 * Launch film with sound. Nothing plays until the visitor asks: a liquid-glass play button
 * starts it with audio on. Desktop gets the 16:9 cut, phones the tall cut. The controls fade
 * away while it plays, it pauses when scrolled away or when the tab is hidden, and the
 * keyboard works (space / K play, M mute, F full screen, ← → seek).
 */
export function LaunchFilm({ film }: { film: Film }) {
  const wrap = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const hideTimer = useRef<number | undefined>(undefined)
  const [tall, setTall] = useState(() => typeof window !== 'undefined' && window.matchMedia(TALL).matches)
  const [started, setStarted] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [ui, setUi] = useState(true)
  const [full, setFull] = useState(false)

  // a still from the wide film was pressed: show that cut, even on a phone
  const [wide, setWide] = useState(false)
  const startAt = useRef<number | null>(null)
  const upright = tall && !!film.mobile && !wide
  const cut = upright && film.mobile ? film.mobile : film.desktop

  useEffect(() => {
    const mq = window.matchMedia(TALL)
    const on = () => setTall(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  // switching cut (rotate / resize) starts over from the poster
  useEffect(() => {
    setStarted(false)
    setPlaying(false)
    setTime(0)
  }, [cut.src])

  const peek = useCallback(() => {
    setUi(true)
    window.clearTimeout(hideTimer.current)
    hideTimer.current = window.setTimeout(() => {
      if (video.current && !video.current.paused) setUi(false)
    }, 2200)
  }, [])

  const play = useCallback(() => {
    const v = video.current
    if (!v) return
    v.muted = false
    setMuted(false)
    setStarted(true)
    if (v.ended) v.currentTime = 0
    v.play().catch(() => {
      // a browser that refuses sound still gets the film
      v.muted = true
      setMuted(true)
      v.play().catch(() => {})
    })
    peek()
  }, [peek])

  const toggle = useCallback(() => {
    const v = video.current
    if (!v) return
    if (v.paused) play()
    else v.pause()
  }, [play])

  const toggleMute = () => {
    const v = video.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
    peek()
  }

  const toggleFull = () => {
    const el = wrap.current
    const v = video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null
    if (!el || !v) return
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    else if (el.requestFullscreen) el.requestFullscreen().catch(() => {})
    else v.webkitEnterFullscreen?.() // iPhone
  }

  const seek = (t: number) => {
    const v = video.current
    if (!v || !duration) return
    v.currentTime = Math.max(0, Math.min(duration, t))
    setTime(v.currentTime)
    peek()
  }

  // pause when scrolled away or the tab is hidden: the sound never follows the visitor
  useEffect(() => {
    const v = video.current
    const el = wrap.current
    if (!v || !el) return
    const io = new IntersectionObserver(([e]) => !e.isIntersecting && !v.paused && !document.fullscreenElement && v.pause(), { threshold: 0.2 })
    io.observe(el)
    const vis = () => document.hidden && v.pause()
    const fs = () => setFull(!!document.fullscreenElement)
    document.addEventListener('visibilitychange', vis)
    document.addEventListener('fullscreenchange', fs)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', vis)
      document.removeEventListener('fullscreenchange', fs)
    }
  }, [cut.src])

  // "Watch the launch film" in the page hero. A number in `detail` starts it from that second
  useEffect(() => {
    const on = (e: Event) => {
      const at = (e as CustomEvent<number | null>).detail
      if (typeof at === 'number') {
        if (upright) {
          startAt.current = at
          setWide(true)
          return
        }
        if (video.current) video.current.currentTime = at
      }
      play()
    }
    window.addEventListener(FILM_PLAY_EVENT, on)
    return () => window.removeEventListener(FILM_PLAY_EVENT, on)
  }, [play, upright])

  // the wide cut has replaced the phone cut: carry on from the chosen second
  useEffect(() => {
    if (startAt.current === null || !video.current) return
    video.current.currentTime = startAt.current
    startAt.current = null
    play()
  }, [cut.src, play])

  useEffect(() => () => window.clearTimeout(hideTimer.current), [])

  // arrived from the home page card's play button
  useEffect(() => {
    if (!pendingPlay) return
    pendingPlay = false
    const id = window.setTimeout(() => {
      scrollTo('#cs-film')
      play()
    }, 650)
    return () => window.clearTimeout(id)
  }, [play])

  const onKey = (e: React.KeyboardEvent) => {
    if ((e.target as HTMLElement).tagName === 'INPUT' && !['k', 'm', 'f'].includes(e.key)) return
    const k = e.key.toLowerCase()
    if (k === ' ' || k === 'k') (e.preventDefault(), toggle())
    else if (k === 'm') toggleMute()
    else if (k === 'f') toggleFull()
    else if (k === 'arrowright') (e.preventDefault(), seek(time + 5))
    else if (k === 'arrowleft') (e.preventDefault(), seek(time - 5))
  }

  const showBar = started && (ui || !playing)
  const pct = duration ? (time / duration) * 100 : 0

  return (
    <div
      ref={wrap}
      className={`film ${upright ? 'film--tall' : ''} ${full ? 'is-full' : ''} ${started && playing && !ui ? 'is-idle' : ''}`}
      tabIndex={0}
      role="region"
      aria-label={`${film.title}, video with sound`}
      onKeyDown={onKey}
      onPointerMove={started ? peek : undefined}
      onFocus={started ? peek : undefined}
    >
      <video
        key={cut.src}
        ref={video}
        className="film__video"
        src={cut.src}
        poster={cut.poster}
        playsInline
        preload="none"
        onClick={started ? toggle : play}
        onPlay={() => setPlaying(true)}
        onPause={() => (setPlaying(false), setUi(true))}
        onEnded={() => (setPlaying(false), setUi(true))}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
      />

      {/* before the first play: poster, title and one big glass play button */}
      <AnimatePresence>
        {!started && (
          <motion.button
            type="button"
            className="film__cover"
            onClick={play}
            aria-label={`Play ${film.title} with sound, ${cut.length}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.4 } }}
          >
            <span className="film__shade" aria-hidden />
            <LiquidGlass as="span" className="film__chip" interactive={false} refract={false}>
              <i className="film__live" aria-hidden /> {film.kicker}
            </LiquidGlass>
            <span className="film__playwrap">
              <motion.span
                className="film__playinner"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, ease, delay: 0.2 }}
              >
                <span className="film__pulse" aria-hidden />
                <LiquidGlass as="span" className="film__play">
                  <PlayIcon />
                </LiquidGlass>
              </motion.span>
            </span>
            <LiquidGlass as="span" className="film__cta" interactive={false} refract={false}>
              <strong>{film.title}</strong>
              <span>
                {cut.length} · <SoundIcon on /> Sound on
              </span>
            </LiquidGlass>
          </motion.button>
        )}
      </AnimatePresence>

      {/* paused mid-film: a calmer play button in the centre */}
      <AnimatePresence>
        {started && !playing && (
          <motion.button
            type="button"
            className="film__resume"
            onClick={play}
            aria-label={duration > 0 && time >= duration - 0.2 ? 'Play again' : 'Play'}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.35, ease }}
          >
            <LiquidGlass as="span" className="film__play film__play--sm">
              {duration > 0 && time >= duration - 0.2 ? <ReplayIcon /> : <PlayIcon />}
            </LiquidGlass>
          </motion.button>
        )}
      </AnimatePresence>

      {/* controls: one glass pill that fades out while the film plays */}
      <AnimatePresence>
        {showBar && (
          <motion.div
            className="film__barwrap"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.35, ease }}
          >
            <LiquidGlass className="film__bar" interactive={false}>
              <button type="button" className="film__btn" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'}>
                {playing ? <PauseIcon /> : <PlayIcon />}
              </button>
              <span className="film__time">{fmt(time)}</span>
              <input
                className="film__range"
                type="range"
                min={0}
                max={duration || 0}
                step={0.1}
                value={time}
                onChange={(e) => seek(Number(e.target.value))}
                aria-label="Seek"
                style={{ ['--p' as string]: `${pct}%` }}
              />
              <span className="film__time">{fmt(duration)}</span>
              <button type="button" className="film__btn" onClick={toggleMute} aria-label={muted ? 'Turn sound on' : 'Mute'}>
                <SoundIcon on={!muted} />
              </button>
              <button type="button" className="film__btn" onClick={toggleFull} aria-label={full ? 'Exit full screen' : 'Full screen'}>
                <FullIcon exit={full} />
              </button>
            </LiquidGlass>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden>
    <path d="M8 5.6v12.8a1 1 0 0 0 1.5.86l10.2-6.4a1 1 0 0 0 0-1.72L9.5 4.74A1 1 0 0 0 8 5.6Z" fill="currentColor" />
  </svg>
)
const PauseIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden>
    <rect x="6.5" y="5" width="4" height="14" rx="1.4" fill="currentColor" />
    <rect x="13.5" y="5" width="4" height="14" rx="1.4" fill="currentColor" />
  </svg>
)
const ReplayIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 12a8 8 0 1 0 2.4-5.7" />
    <path d="M4 4v4.5h4.5" />
  </svg>
)
function SoundIcon({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="film__ico">
      <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z" fill="currentColor" stroke="none" />
      {on ? (
        <>
          <path d="M15.5 9a4.2 4.2 0 0 1 0 6" />
          <path d="M18 6.5a7.8 7.8 0 0 1 0 11" />
        </>
      ) : (
        <path d="m16 9.5 5 5m0-5-5 5" />
      )}
    </svg>
  )
}
function FullIcon({ exit }: { exit: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {exit ? <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" /> : <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />}
    </svg>
  )
}
