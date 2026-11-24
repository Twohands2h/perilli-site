'use client'

import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'

import { trackEvent } from '@/components/AnalyticsScripts'
import { WATCH_EVENT } from './WatchButton'

type Props = {
  /** Collega il modal ai WatchButton con lo stesso `target`. Default 'film'. */
  id?: string
  film: string
  title: string
  src: string
  poster: string
  label: string
  /** Riga opzionale accanto al titolo, es. "Italian version" sulla pagina inglese. */
  versionNote?: string
  videoLabel: string
  closeLabel: string
  /** Rapporto d'aspetto del video. Default 2.39 (scope). */
  aspect?: number
}

// Film completo a schermo intero, aperto da WatchButton.
// MP4 su Vercel Blob nel player nativo: niente ricompressione di terzi.
// Finché non si clicca il video non esiste nella pagina, quindi non scarica nulla.
export default function WatchModal({ id = 'film', film, title, src, poster, label, versionNote, videoLabel, closeLabel, aspect = 2.39 }: Props) {
  const [open, setOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onWatch = (e: Event) => {
      if (((e as CustomEvent<string>).detail ?? 'film') !== id) return
      setOpen(true)
      trackEvent('film_full_play', { film })
    }
    window.addEventListener(WATCH_EVENT, onWatch)
    return () => window.removeEventListener(WATCH_EVENT, onWatch)
  }, [film, id])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[80] flex flex-col bg-[#030305]" role="dialog" aria-modal="true" aria-label={`${title} — ${label}`}>
      <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-8 md:py-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#efe3cf]/80">
          {title} <span className="text-[#efe3cf]/40">·</span> {label}
          {versionNote ? <span className="ml-3 text-[#efe3cf]/45">{versionNote}</span> : null}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={() => setOpen(false)}
          className="flex h-11 w-11 shrink-0 items-center justify-center text-white/70 transition-colors hover:text-accent"
          aria-label={closeLabel}
        >
          <X size={24} />
        </button>
      </div>

      {/* player nel suo formato, il più grande possibile dentro lo schermo */}
      <div className="flex flex-1 items-center justify-center px-2 pb-6 md:px-8 md:pb-10">
        <div className="relative w-full bg-black" style={{ aspectRatio: String(aspect), maxWidth: `calc((100svh - 8rem) * ${aspect})` }}>
          <video
            className="absolute inset-0 h-full w-full bg-black object-contain"
            src={src}
            poster={poster}
            controls
            autoPlay
            playsInline
            controlsList="nodownload"
            aria-label={videoLabel}
            onEnded={() => trackEvent('film_full_complete', { film })}
          />
        </div>
      </div>
    </div>
  )
}
