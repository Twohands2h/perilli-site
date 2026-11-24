import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { unstable_setRequestLocale } from 'next-intl/server'

import { SWBack, SWStrip } from '@/components/selected-work/SWNav'
import { getProject, type ContentBlock } from '@/data/projects'
import { getSWCopy, swHref, swRobots } from '@/data/selectedWork'

/**
 * /selected-work/amaro-del-capo — Vecchio Amaro del Capo nel mini-sito Selected Work.
 * Testi e media dal case study del portfolio (projects.ts, slug 'vecchio-amaro-del-capo'):
 * qualsiasi modifica fatta lì compare anche qui. Ruolo: VFX Artist (non regia).
 */

const BASE_URL = 'https://pieroperilli.com'
const SLUG = 'vecchio-amaro-del-capo'

type Props = { params: { locale: string } }

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const p = getProject(SLUG)
  if (!p) return {}
  const en = locale === 'en'
  const url = `${BASE_URL}${swHref(locale, 'amaro-del-capo')}`
  const title = `${en ? p.titleEn : p.titleIt} | Selected Work`
  const description = en ? p.metaDescriptionEn : p.metaDescriptionIt
  return {
    title,
    description,
    robots: swRobots,
    alternates: { canonical: url, languages: {} },
    openGraph: { type: 'article', url, title, description, images: [{ url: `${BASE_URL}${p.heroImage}`, alt: (en ? p.heroAlt?.en : p.heroAlt?.it) ?? title }] },
    twitter: { card: 'summary_large_image', images: [`${BASE_URL}${p.heroImage}`] },
  }
}

const html = (s: string) => ({ __html: s })

function Video({ url, poster, label }: { url: string; poster?: string; label: string }) {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-sm bg-black">
      <video className="absolute inset-0 h-full w-full object-contain" src={url} poster={poster} controls preload="metadata" playsInline aria-label={label} />
    </div>
  )
}

function Block({ b, en }: { b: ContentBlock; en: boolean }) {
  switch (b.type) {
    case 'heading':
      return <h2 className="section-title mt-16 md:mt-20">{en ? b.textEn : b.textIt}</h2>
    case 'text':
      return b.caption ? (
        <p className="-mt-2 max-w-3xl text-sm leading-relaxed text-text-muted" dangerouslySetInnerHTML={html(en ? b.textEn : b.textIt)} />
      ) : (
        <p className="max-w-3xl text-base leading-relaxed text-text-secondary [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-2" dangerouslySetInnerHTML={html(en ? b.textEn : b.textIt)} />
      )
    case 'video-mp4':
      return <Video url={b.url} poster={b.poster} label={b.title ?? ''} />
    case 'image':
      return (
        <div className="relative aspect-video w-full overflow-hidden rounded-sm border border-border bg-black">
          <Image src={b.src} alt={en ? b.alt.en : b.alt.it} fill sizes="(min-width: 1152px) 1152px, 100vw" className="object-cover" />
        </div>
      )
    case 'gallery':
      return (
        <div className={`grid gap-3 ${b.columns === 3 ? 'sm:grid-cols-3' : b.columns === 4 ? 'sm:grid-cols-4' : 'sm:grid-cols-2'}`}>
          {b.images.map((im) => (
            <div key={im.src} className="relative aspect-video overflow-hidden rounded-sm border border-border bg-black">
              <Image src={im.src} alt={en ? im.alt.en : im.alt.it} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
            </div>
          ))}
        </div>
      )
    case 'video-loop-gallery':
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          {b.videos.map((v) => (
            <div key={v.url} className="relative aspect-video overflow-hidden rounded-sm border border-border bg-black">
              <video className="absolute inset-0 h-full w-full object-cover" src={v.url} autoPlay muted loop playsInline preload="metadata" aria-label={v.title ?? ''} />
            </div>
          ))}
        </div>
      )
    default:
      return null
  }
}

export default function SWAmaroPage({ params: { locale } }: Props) {
  unstable_setRequestLocale(locale)
  const p = getProject(SLUG)
  if (!p) notFound()
  const en = locale === 'en'
  const t = getSWCopy(locale)
  const work = t.works[2]
  const blocks = p.contentBlocks ?? []
  const spotIndex = blocks.findIndex((b) => b.type === 'video-mp4')
  const spot = spotIndex >= 0 ? (blocks[spotIndex] as Extract<ContentBlock, { type: 'video-mp4' }>) : null
  const rest = blocks.filter((_, i) => i !== spotIndex)

  const sections = [
    { label: en ? 'The brief' : 'Il briefing', text: en ? p.briefingEn : p.briefingIt },
    { label: en ? 'The challenge' : 'La sfida', text: en ? p.challengeEn : p.challengeIt },
    { label: en ? 'The solution' : 'La soluzione', text: en ? p.solutionEn : p.solutionIt },
    { label: en ? 'The result' : 'Il risultato', text: en ? p.resultEn : p.resultIt },
  ].filter((s) => s.text)

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-section-sm pt-20 md:px-8 md:pb-section md:pt-28">
      <SWBack locale={locale} />

      <header className="mt-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">{work.label}</p>
        <h1 className="mt-3 text-display-md font-bold text-text-primary md:text-display-lg">{work.title}</h1>
        <p className="mt-2 text-sm text-text-muted">{work.role}</p>
      </header>

      {spot ? (
        <div className="mt-8">
          <Video url={spot.url} poster={spot.poster} label={work.title} />
        </div>
      ) : null}

      {p.summary?.length ? (
        <dl className="mt-10 grid gap-x-6 gap-y-5 border-y border-border py-6 sm:grid-cols-2 lg:grid-cols-4">
          {p.summary.map((s) => (
            <div key={s.labelEn}>
              <dt className="text-[11px] uppercase tracking-[0.2em] text-text-muted">{en ? s.labelEn : s.labelIt}</dt>
              <dd className="mt-1.5 text-sm text-text-primary">{en ? s.valueEn : s.valueIt}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      <section className="mt-14 max-w-3xl md:mt-20">
        {sections.map((s) => (
          <div key={s.label} className="border-t border-border py-6 md:py-8">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.15em] text-accent">{s.label}</h2>
            <p
              className="text-base leading-relaxed text-text-secondary [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-2"
              dangerouslySetInnerHTML={html(s.text)}
            />
          </div>
        ))}
      </section>

      <section className="mt-6 space-y-6">
        {rest.map((b, i) => (
          <Block key={i} b={b} en={en} />
        ))}
      </section>

      {p.tools?.length ? (
        <div className="mt-14 flex flex-wrap gap-3 border-t border-border pt-8">
          {p.tools.map((tool) => (
            <span key={tool} className="rounded-sm border border-border bg-surface px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-text-muted">
              {tool}
            </span>
          ))}
        </div>
      ) : null}

      <SWStrip locale={locale} current="amaro-del-capo" />
    </div>
  )
}
