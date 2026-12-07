'use client'

import { Download } from 'lucide-react'

import { trackEvent } from '@/components/AnalyticsScripts'

/** Pulsante di download del PDF del pitch, con evento GA4 `pitch_download`. */
export default function PitchDownload({
  href,
  filename,
  pitch,
  label,
}: {
  href: string
  filename: string
  pitch: string
  label: string
}) {
  return (
    <a
      href={href}
      download={filename}
      onClick={() => trackEvent('pitch_download', { pitch })}
      data-ga-event="pitch_download"
      className="btn-secondary justify-center"
    >
      <Download size={16} />
      {label}
    </a>
  )
}
