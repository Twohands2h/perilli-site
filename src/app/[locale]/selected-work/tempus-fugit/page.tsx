import type { Metadata } from 'next'
import { unstable_setRequestLocale } from 'next-intl/server'

import PitchPage from '@/components/selected-work/PitchPage'
import { getPitchCopy, pitchHref, pitchMedia } from '@/data/pitches'
import { swRobots } from '@/data/selectedWork'

/** /selected-work/tempus-fugit — pitch di Tempus Fugit (progetto in sviluppo, riservato). Testi in pitches.ts. */

const BASE_URL = 'https://pieroperilli.com'
const SLUG = 'tempus-fugit' as const

type Props = { params: { locale: string } }

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const p = getPitchCopy(locale, SLUG)
  const url = `${BASE_URL}${pitchHref(locale, SLUG)}`
  const og = `${BASE_URL}${pitchMedia[SLUG].og}`
  return {
    title: `Tempus Fugit — Pitch | Piero Perilli`,
    description: p.tagline,
    robots: swRobots,
    alternates: { canonical: url, languages: {} },
    openGraph: {
      type: 'website',
      url,
      title: `Tempus Fugit — ${p.byline}`,
      description: p.tagline,
      images: [{ url: og, width: 1200, height: 630, alt: 'Tempus Fugit' }],
    },
    twitter: { card: 'summary_large_image', images: [og] },
  }
}

export default function SWTempusFugitPage({ params: { locale } }: Props) {
  unstable_setRequestLocale(locale)
  return <PitchPage locale={locale} slug={SLUG} />
}
