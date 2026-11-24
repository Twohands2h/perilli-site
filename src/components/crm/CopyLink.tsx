'use client'

import { useState } from 'react'

// Copia un indirizzo negli appunti, con conferma visiva per 1,5 secondi.
export default function CopyLink({ url }: { url: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(url)
          setCopied(true)
          setTimeout(() => setCopied(false), 1500)
        } catch {
          window.prompt('Copia il link:', url)
        }
      }}
      style={{
        fontSize: '11px',
        fontFamily: 'inherit',
        padding: '5px 10px',
        borderRadius: '6px',
        cursor: 'pointer',
        border: `1px solid ${copied ? '#a3d977' : '#333'}`,
        background: copied ? '#1e3310' : 'transparent',
        color: copied ? '#a3d977' : '#e8e4de',
        whiteSpace: 'nowrap',
      }}
    >
      {copied ? 'copiato ✓' : 'copia'}
    </button>
  )
}
