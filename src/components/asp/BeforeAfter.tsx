'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { trackEvent } from '@/components/AnalyticsScripts'

/* ─────────────────────────────────────────────────────────────
 * Confronto a tendina: sotto il film, sopra il girato ritagliato
 * fino alla linea. Si trascina ovunque nel riquadro (mouse e touch),
 * da tastiera con le frecce sulla maniglia.
 * ───────────────────────────────────────────────────────────── */

function useWipe(onFirstMove?: () => void) {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState(50)
  const dragging = useRef(false)
  const moved = useRef(false)

  const markMoved = useCallback(() => {
    if (!moved.current) {
      moved.current = true
      onFirstMove?.()
    }
  }, [onFirstMove])

  const update = useCallback(
    (clientX: number) => {
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)))
      markMoved()
    },
    [markMoved],
  )

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    // I controlli dentro il riquadro non spostano la linea.
    if ((e.target as HTMLElement).closest('[data-no-wipe]')) return
    dragging.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    update(e.clientX)
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) update(e.clientX)
  }
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = false
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2
    let next: number | null = null
    if (e.key === 'ArrowLeft') next = pos - step
    if (e.key === 'ArrowRight') next = pos + step
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = 100
    if (next === null) return
    e.preventDefault()
    setPos(Math.min(100, Math.max(0, next)))
    markMoved()
  }

  const set = (p: number) => {
    setPos(p)
    markMoved()
  }

  return {
    pos,
    set,
    containerProps: {
      ref,
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel: onPointerUp,
      // Lo scroll verticale resta del browser, il trascinamento orizzontale è nostro.
      style: { touchAction: 'pan-y' as const },
    },
    onKeyDown,
  }
}

function Divider({
  pos,
  onKeyDown,
  label,
  valueText = 'girato',
}: {
  pos: number
  onKeyDown: (e: KeyboardEvent<HTMLDivElement>) => void
  label: string
  valueText?: string
}) {
  return (
    <div
      className="pointer-events-none absolute inset-y-0 z-20 w-px bg-white/80 shadow-[0_0_12px_rgba(0,0,0,0.6)]"
      style={{ left: `${pos}%` }}
    >
      <div
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        aria-valuetext={`${Math.round(pos)}% ${valueText}`}
        onKeyDown={onKeyDown}
        className="pointer-events-auto absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border border-white/70 bg-black/50 text-white backdrop-blur-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  )
}

function Labels({ before, after, pos }: { before: string; after: string; pos: number }) {
  const tag =
    'pointer-events-none absolute top-3 z-10 rounded-sm bg-black/55 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition-opacity duration-300 md:top-4'
  return (
    <>
      <span className={`${tag} left-3 md:left-4`} style={{ opacity: pos > 12 ? 1 : 0 }}>
        {before}
      </span>
      <span className={`${tag} right-3 md:right-4`} style={{ opacity: pos < 88 ? 1 : 0 }}>
        {after}
      </span>
    </>
  )
}

const clip = (pos: number) => `inset(0 ${100 - pos}% 0 0)`

/** Testi dei controlli. Default 'it' (pagina /asp); 'en' per il mini-sito Selected Work. */
export type CompareLang = 'it' | 'en'
const T = {
  it: { compare: 'Confronto', shot: 'girato', start: 'Avvia il confronto', pause: 'Pausa', play: 'Play', position: 'Posizione nel film', unmute: 'Attiva audio', mute: 'Disattiva audio', line: 'Posizione della linea', original: 'riprese originali' },
  en: { compare: 'Compare', shot: 'shot', start: 'Play the comparison', pause: 'Pause', play: 'Play', position: 'Position in the film', unmute: 'Unmute', mute: 'Mute', line: 'Divider position', original: 'original footage' },
} as const

/* ───────── Still ───────── */

export function BeforeAfterImage({
  before,
  after,
  alt,
  labelBefore,
  labelAfter,
  trackId,
  lang = 'it',
}: {
  before: string
  after: string
  alt: string
  labelBefore: string
  labelAfter: string
  trackId: string
  lang?: CompareLang
}) {
  const t = T[lang]
  const onFirstMove = useCallback(() => trackEvent('asp_frame_compare', { frame: trackId }), [trackId])
  const { pos, containerProps, onKeyDown } = useWipe(onFirstMove)

  return (
    <div
      {...containerProps}
      className="relative aspect-video cursor-ew-resize select-none overflow-hidden rounded-sm border border-border bg-surface"
    >
      <Image src={after} alt={`${alt} — ${labelAfter}`} fill sizes="(max-width: 1152px) 100vw, 1152px" className="object-cover" draggable={false} />
      <div className="absolute inset-0" style={{ clipPath: clip(pos) }}>
        <Image src={before} alt={`${alt} — ${labelBefore}`} fill sizes="(max-width: 1152px) 100vw, 1152px" className="object-cover" draggable={false} />
      </div>
      <Labels before={labelBefore} after={labelAfter} pos={pos} />
      <Divider pos={pos} onKeyDown={onKeyDown} label={`${t.compare} ${labelBefore} / ${labelAfter}`} valueText={t.shot} />
    </div>
  )
}

/* ───────── Video sincronizzato ───────── */

const fmt = (s: number) => {
  const t = Math.max(0, Math.floor(s))
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`
}

type Jump = { title: string; time: number }

export function BeforeAfterVideo({
  before,
  after,
  posterBefore,
  posterAfter,
  labelBefore,
  labelAfter,
  jumps = [],
  lang = 'it',
}: {
  before: string
  after: string
  posterBefore: string
  posterAfter: string
  labelBefore: string
  labelAfter: string
  jumps?: Jump[]
  lang?: CompareLang
}) {
  const t = T[lang]
  // Il film (con l'audio) comanda, il girato lo segue.
  const masterRef = useRef<HTMLVideoElement>(null)
  const slaveRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [started, setStarted] = useState(false)
  const waitingSlave = useRef(false)

  const onFirstMove = useCallback(() => trackEvent('asp_compare_drag'), [])
  const { pos, set, containerProps, onKeyDown } = useWipe(onFirstMove)

  // Allineamento continuo: piccoli scarti si recuperano con la velocità,
  // scarti grandi (buffering, seek) con un salto.
  useEffect(() => {
    const m = masterRef.current
    const s = slaveRef.current
    if (!m || !s) return
    let raf = 0
    const tick = () => {
      setTime(m.currentTime)
      const drift = s.currentTime - m.currentTime
      if (Math.abs(drift) > 0.15) {
        s.currentTime = m.currentTime
        s.playbackRate = 1
      } else if (Math.abs(drift) > 1 / 48) {
        s.playbackRate = drift > 0 ? 0.95 : 1.05
      } else if (s.playbackRate !== 1) {
        s.playbackRate = 1
      }
      if (!m.paused) raf = requestAnimationFrame(tick)
    }

    const onPlay = () => {
      setPlaying(true)
      s.play().catch(() => {})
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(tick)
    }
    const onPause = () => {
      setPlaying(false)
      // Se è il girato a fermarsi per caricare, la pausa è tecnica: non la mostro.
      if (waitingSlave.current) setPlaying(true)
      s.pause()
      s.currentTime = m.currentTime
      setTime(m.currentTime)
    }
    const onSeeked = () => {
      s.currentTime = m.currentTime
      setTime(m.currentTime)
    }
    const onMasterWaiting = () => s.pause()
    const onMasterPlaying = () => {
      if (s.paused) s.play().catch(() => {})
    }
    const onMeta = () => setDuration(m.duration || 0)

    // Il girato resta indietro: fermo il film finché non riparte.
    const onSlaveWaiting = () => {
      if (!m.paused) {
        waitingSlave.current = true
        m.pause()
      }
    }
    const onSlaveReady = () => {
      if (waitingSlave.current) {
        waitingSlave.current = false
        m.play().catch(() => {})
      }
    }

    m.addEventListener('play', onPlay)
    m.addEventListener('pause', onPause)
    m.addEventListener('seeked', onSeeked)
    m.addEventListener('waiting', onMasterWaiting)
    m.addEventListener('playing', onMasterPlaying)
    m.addEventListener('loadedmetadata', onMeta)
    s.addEventListener('waiting', onSlaveWaiting)
    s.addEventListener('canplay', onSlaveReady)
    s.addEventListener('playing', onSlaveReady)
    if (m.readyState >= 1) onMeta()
    return () => {
      cancelAnimationFrame(raf)
      m.removeEventListener('play', onPlay)
      m.removeEventListener('pause', onPause)
      m.removeEventListener('seeked', onSeeked)
      m.removeEventListener('waiting', onMasterWaiting)
      m.removeEventListener('playing', onMasterPlaying)
      m.removeEventListener('loadedmetadata', onMeta)
      s.removeEventListener('waiting', onSlaveWaiting)
      s.removeEventListener('canplay', onSlaveReady)
      s.removeEventListener('playing', onSlaveReady)
    }
  }, [])

  const warmUp = () => {
    if (started) return
    setStarted(true)
    ;[masterRef.current, slaveRef.current].forEach((v) => {
      if (v) v.preload = 'auto'
    })
  }

  const toggle = () => {
    const m = masterRef.current
    if (!m) return
    warmUp()
    waitingSlave.current = false
    if (m.paused) {
      if (!started) trackEvent('asp_compare_play')
      m.play().catch(() => {})
    } else {
      m.pause()
    }
  }

  const seek = (t: number) => {
    const m = masterRef.current
    const s = slaveRef.current
    if (!m || !s) return
    warmUp()
    m.currentTime = t
    s.currentTime = t
    setTime(t)
  }

  const jump = (j: Jump) => {
    trackEvent('asp_compare_chapter', { chapter: j.title })
    seek(j.time)
    const m = masterRef.current
    if (m?.paused) m.play().catch(() => {})
  }

  const toggleMute = () => {
    const m = masterRef.current
    if (!m) return
    m.muted = !m.muted
    setMuted(m.muted)
  }

  const progress = duration ? (time / duration) * 100 : 0
  const ctrl =
    'inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-text-secondary transition-colors hover:text-accent'

  return (
    <div>
      <div
        {...containerProps}
        className="relative aspect-video cursor-ew-resize select-none overflow-hidden rounded-sm border border-border bg-black"
      >
        <video
          ref={masterRef}
          className="absolute inset-0 h-full w-full object-cover"
          src={after}
          poster={posterAfter}
          preload="metadata"
          playsInline
          aria-label={`${labelAfter} — film finito`}
        />
        <div className="absolute inset-0" style={{ clipPath: clip(pos) }}>
          <video
            ref={slaveRef}
            className="absolute inset-0 h-full w-full object-cover"
            src={before}
            poster={posterBefore}
            preload="metadata"
            playsInline
            muted
            aria-label={`${labelBefore} — ${t.original}`}
          />
        </div>
        <Labels before={labelBefore} after={labelAfter} pos={pos} />
        <Divider pos={pos} onKeyDown={onKeyDown} label={`${t.compare} ${labelBefore} / ${labelAfter}`} valueText={t.shot} />

        {!playing && !started ? (
          <button
            type="button"
            data-no-wipe
            onClick={toggle}
            aria-label={t.start}
            className="absolute bottom-4 left-4 z-30 inline-flex items-center gap-2.5 rounded-sm bg-black/60 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-white backdrop-blur-sm transition-colors hover:bg-accent hover:text-background md:bottom-6 md:left-6"
          >
            <Play size={14} fill="currentColor" />
            {t.start}
          </button>
        ) : null}
      </div>

      {/* Controlli */}
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 border-b border-border pb-3">
        <button type="button" onClick={toggle} className={ctrl} aria-label={playing ? t.pause : t.play}>
          {playing ? <Pause size={14} /> : <Play size={14} />}
          {playing ? t.pause : t.play}
        </button>
        <input
          type="range"
          min={0}
          max={duration || 187}
          step={1 / 24}
          value={time}
          onChange={(e) => seek(Number(e.target.value))}
          aria-label={t.position}
          className="h-1 min-w-[120px] flex-1 cursor-pointer appearance-none rounded-full bg-border accent-accent"
          style={{ background: `linear-gradient(to right, #F5AA44 ${progress}%, #2A2A2A ${progress}%)` }}
        />
        <span className="font-mono text-xs tabular-nums text-text-muted">
          {fmt(time)} / {fmt(duration || 187)}
        </span>
        <button type="button" onClick={toggleMute} className={ctrl} aria-label={muted ? t.unmute : t.mute}>
          {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
        </button>
        <span className="flex gap-1" role="group" aria-label={t.line}>
          {[
            { p: 100, l: labelBefore },
            { p: 50, l: '½' },
            { p: 0, l: labelAfter },
          ].map((o) => (
            <button
              key={o.p}
              type="button"
              onClick={() => set(o.p)}
              className={`min-h-[36px] rounded-sm border px-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                Math.round(pos) === o.p
                  ? 'border-accent/60 text-accent'
                  : 'border-border text-text-muted hover:text-text-primary'
              }`}
            >
              {o.l}
            </button>
          ))}
        </span>
      </div>

      {jumps.length > 0 ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {jumps.map((j) => (
            <button
              key={j.title}
              type="button"
              onClick={() => jump(j)}
              className="rounded-sm border border-border px-3 py-2 text-xs uppercase tracking-[0.12em] text-text-secondary transition-colors hover:border-accent/60 hover:text-accent"
            >
              {j.title} <span className="ml-1 font-mono text-text-muted">{fmt(j.time)}</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
