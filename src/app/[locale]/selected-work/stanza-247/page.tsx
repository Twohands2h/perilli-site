import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { unstable_setRequestLocale } from 'next-intl/server'
import { ArrowRight, Play } from 'lucide-react'

import AnimateOnScroll from '@/components/AnimateOnScroll'
import StillsGallery from '@/components/film/StillsGallery'
import WatchButton from '@/components/film/WatchButton'
import WatchModal from '@/components/film/WatchModal'
import { SWBack, SWStrip } from '@/components/selected-work/SWNav'
import { getSWCopy, swHref, swRobots } from '@/data/selectedWork'
import { getStanza247Copy, stanza247Media as media } from '@/data/stanza247'

/**
 * /selected-work/stanza-247 — Stanza 247 nel mini-sito Selected Work.
 * Apre sul film (è il lavoro "da guardare per primo"), poi sinossi, note di regia,
 * metodo e fotogrammi. Testi dalla pagina pubblica del film (stanza247.ts).
 */

const BASE_URL = 'https://pieroperilli.com'

type Props = { params: { locale: string } }

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const f = getStanza247Copy(locale)
  const url = `${BASE_URL}${swHref(locale, 'stanza-247')}`
  return {
    title: `Stanza 247 — Selected Work | Piero Perilli`,
    description: f.logline,
    robots: swRobots,
    alternates: { canonical: url, languages: {} },
    openGraph: {
      type: 'video.movie',
      url,
      title: 'Stanza 247 — Piero Perilli',
      description: f.logline,
      images: [{ url: `${BASE_URL}${media.og}`, width: 1200, height: 630, alt: 'Stanza 247' }],
    },
    twitter: { card: 'summary_large_image', images: [`${BASE_URL}${media.og}`] },
  }
}

export default function SWStanzaPage({ params: { locale } }: Props) {
  unstable_setRequestLocale(locale)
  const en = locale === 'en'
  const t = getSWCopy(locale)
  const f = getStanza247Copy(locale)
  const work = t.works[0]
  const filmPage = en ? '/en/stanza-247' : '/stanza-247'
  const specs = f.specs.items.filter((s) => s.value)

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-section-sm pt-20 md:px-8 md:pb-section md:pt-28">
      <SWBack locale={locale} />

      {/* Intestazione + film */}
      <header className="mt-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">{work.label}</p>
        <h1 className="mt-3 text-display-md font-bold text-text-primary md:text-display-lg">Stanza 247</h1>
        <p className="mt-2 text-sm text-text-muted">{work.role}</p>
      </header>

      <div className="relative mt-8 aspect-[2.39/1] w-full overflow-hidden rounded-sm bg-black">
        <Image src={media.trailer.poster} alt="Stanza 247" fill priority sizes="(min-width: 1152px) 1152px, 100vw" className="object-cover" />
        <WatchButton
          target="film"
          ariaLabel={`${f.film.play} (${media.film.duration})`}
          className="group absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/30 text-[#efe3cf] focus-visible:outline-none"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#efe3cf]/60 bg-black/35 backdrop-blur-sm transition-all duration-500 group-hover:scale-105 group-hover:border-accent group-hover:text-accent md:h-20 md:w-20">
            <Play size={22} className="ml-1" fill="currentColor" strokeWidth={0} />
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.3em]">
            {f.film.play}
            <span className="ml-3 font-mono tracking-normal opacity-60">{media.film.duration}</span>
          </span>
        </WatchButton>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
        <WatchButton
          target="trailer"
          className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary transition-colors hover:text-accent"
        >
          <Play size={12} fill="currentColor" strokeWidth={0} />
          {t.nav.trailer}
          <span className="font-mono tracking-normal text-text-muted">{media.trailer.duration}</span>
        </WatchButton>
        {en ? <span className="text-xs text-text-muted">Italian version</span> : null}
      </div>

      {/* Logline + sinossi */}
      <section className="mt-16 grid gap-10 md:mt-24 md:grid-cols-12">
        <div className="md:col-span-5">
          <AnimateOnScroll>
            <p className="text-xl font-semibold leading-snug text-text-primary md:text-2xl">{f.logline}</p>
          </AnimateOnScroll>
        </div>
        <div className="md:col-span-7">
          <AnimateOnScroll delay={100}>
            <h2 className="section-title">{f.synopsis.label}</h2>
            <div className="space-y-4 text-base leading-relaxed text-text-secondary">
              {f.synopsis.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Note di regia */}
      <section className="mt-20 border-t border-border pt-14 md:mt-28 md:pt-20">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="section-title">{f.director.label}</h2>
          </div>
          <div className="md:col-span-8">
            <AnimateOnScroll>
              <p className="text-xl leading-snug text-text-primary md:text-2xl">{f.director.lead}</p>
              <div className="mt-8 space-y-4 text-base leading-relaxed text-text-secondary">
                {f.director.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <p className="mt-6 text-sm italic text-text-muted">— {f.director.signature}</p>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Metodo */}
      <section className="mt-20 md:mt-28">
        <h2 className="section-title">{f.method.title}</h2>
        <ol className="grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
          {f.method.steps.map((step, i) => (
            <li key={step.title} className="bg-background p-5 md:p-6">
              <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-4 text-sm font-semibold uppercase tracking-[0.12em] text-text-primary">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">{step.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-text-muted">
          {f.method.rewake.before}
          <span className="text-text-secondary">{f.method.rewake.link}</span>
          {f.method.rewake.after}
        </p>
      </section>

      {/* Fotogrammi */}
      <section className="mt-20 md:mt-28">
        <h2 className="section-title">{f.stills.label}</h2>
        <StillsGallery
          stills={media.stills}
          alts={f.stills.alt}
          film="stanza-247"
          labels={{ open: f.stills.open, close: f.stills.close, prev: f.stills.prev, next: f.stills.next }}
        />
      </section>

      {/* Scheda */}
      <section className="mt-20 border-t border-border pt-10 md:mt-28">
        <dl className="grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          {specs.map((s) => (
            <div key={s.label}>
              <dt className="text-[11px] uppercase tracking-[0.2em] text-text-muted">{s.label}</dt>
              <dd className="mt-1.5 text-sm text-text-primary">{s.value}</dd>
            </div>
          ))}
        </dl>
        <Link
          href={filmPage}
          className="mt-8 inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary transition-colors hover:text-accent"
        >
          {t.nav.filmPage}
          <ArrowRight size={14} />
        </Link>
      </section>

      <SWStrip locale={locale} current="stanza-247" />

      <WatchModal film="stanza-247" title="Stanza 247" src={media.film.src} poster={media.trailer.poster} label={f.film.label} versionNote={en ? 'Italian version' : ''} videoLabel={f.film.videoLabel} closeLabel={t.nav.close} />
      <WatchModal id="trailer" film="stanza-247-trailer" title="Stanza 247" src={media.trailer.src} poster={media.trailer.poster} label={t.nav.trailer} videoLabel={f.trailer.videoLabel} closeLabel={t.nav.close} />
    </div>
  )
}
