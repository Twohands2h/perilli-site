'use client'

import type { ReactNode } from 'react'

/** Evento che apre il film a schermo intero (ascoltato da WatchModal). */
export const WATCH_EVENT = 'film-watch'

// Pulsante "Guarda il film": apre WatchModal tramite un evento,
// così può stare in qualsiasi punto della pagina.
export default function WatchButton({
  className,
  ariaLabel,
  children,
}: {
  className?: string
  ariaLabel?: string
  children: ReactNode
}) {
  return (
    <button
      type="button"
      className={className}
      aria-label={ariaLabel}
      aria-haspopup="dialog"
      onClick={() => window.dispatchEvent(new Event(WATCH_EVENT))}
    >
      {children}
    </button>
  )
}
