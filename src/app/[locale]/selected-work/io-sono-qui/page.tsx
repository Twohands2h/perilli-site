import type { Metadata } from 'next'
import { unstable_setRequestLocale } from 'next-intl/server'

import PitchPage from '@/components/selected-work/PitchPage'
import { getPitchCopy, pitchHref, pitchMedia } from '@/data/pitches'
import { swRobots } from '@/data/selectedWork'

/** /selected-work/io-sono-qui — pitch di Io Sono Qui (progetto in sviluppo, riservato). Testi in pitches.ts. */

const BASE_URL = 'https://pieroperilli.com'
const SLUG = 'io-sono-qui' as const

type Props = { params: { locale: string } }

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const p = getPitchCopy(locale, SLUG)
  const url = `${BASE_URL}${pitchHref(locale, SLUG)}`
  const og = `${BASE_URL}${pitchMedia[SLUG].og}`
  return {
    title: `Io Sono Qui — Pitch | Piero Perilli`,
    description: p.tagline,
    robots: swRobots,
    alternates: { canonical: url, languages: {} },
    openGraph: {
      type: 'website',
      url,
      title: `Io Sono Qui — ${p.byline}`,
      description: p.tagline,
      images: [{ url: og, width: 1200, height: 630, alt: 'Io Sono Qui' }],
    },
    twitter: { card: 'summary_large_image', images: [og] },
  }
}

export default function SWIoSonoQuiPage({ params: { locale } }: Props) {
  unstable_setRequestLocale(locale)
  return <PitchPage locale={locale} slug={SLUG} />
}
