'use client'

import type { ReactNode } from 'react'

/** Evento che apre il film a schermo intero (ascoltato da WatchModal). */
export const WATCH_EVENT = 'film-watch'

// Pulsante "Guarda il film": apre WatchModal tramite un evento,
// così può stare in qualsiasi punto della pagina.
// `target` collega il pulsante al suo WatchModal (stesso `id`) quando nella
// pagina ce n'è più di uno; da solo vale 'film'.
export default function WatchButton({
  target = 'film',
  className,
  ariaLabel,
  children,
}: {
  target?: string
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
      onClick={() => window.dispatchEvent(new CustomEvent<string>(WATCH_EVENT, { detail: target }))}
    >
      {children}
    </button>
  )
}
