import type { Metadata } from 'next'
import Image from 'next/image'
import { unstable_setRequestLocale } from 'next-intl/server'
import { Play } from 'lucide-react'

import { BeforeAfterImage, BeforeAfterVideo } from '@/components/asp/BeforeAfter'
import WatchButton from '@/components/film/WatchButton'
import WatchModal from '@/components/film/WatchModal'
import { SWBack, SWStrip } from '@/components/selected-work/SWNav'
import { asp, aspEn } from '@/data/artSitePark'
import { getReview } from '@/data/reviews'
import { getSWCopy, swHref, swRobots } from '@/data/selectedWork'

/**
 * /selected-work/art-site-park — ART SITE PARK nel mini-sito Selected Work.
 * Stessa struttura del case study /asp (solo IT), qui anche in inglese.
 * Il film è quello della pagina di revisione: si aggiorna da solo a ogni nuova versione.
 */

const BASE_URL = 'https://pieroperilli.com'

const fmt = (s: number) => {
  const t = Math.floor(s)
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`
}

type Props = { params: { locale: string } }

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const en = locale === 'en'
  const url = `${BASE_URL}${swHref(locale, 'art-site-park')}`
  const title = `${asp.project} — ${en ? aspEn.subtitle : asp.subtitle} | Selected Work`
  const description = en ? aspEn.lead : asp.lead
  return {
    title,
    description,
    robots: swRobots,
    alternates: { canonical: url, languages: {} },
    openGraph: { type: 'article', url, title, description, images: [{ url: `${BASE_URL}${asp.ogImage}`, width: 1200, height: 630, alt: asp.project }] },
    twitter: { card: 'summary_large_image', images: [`${BASE_URL}${asp.ogImage}`] },
  }
}

export default function SWArtSiteParkPage({ params: { locale } }: Props) {
  unstable_setRequestLocale(locale)
  const en = locale === 'en'
  const t = getSWCopy(locale)
  const work = t.works[1]
  const film = getReview('art-site-park-phd8du')?.versions[0]?.stream ?? ''
  const filmPoster = '/images/portfolio/art-site-park/art-site-park-involucro-dopo.webp'

  const c = en
    ? {
        subtitle: aspEn.subtitle,
        lead: aspEn.lead,
        labelBefore: aspEn.labelBefore,
        labelAfter: aspEn.labelAfter,
        sections: aspEn.sections,
        breakdown: aspEn.breakdown,
        credits: aspEn.credits,
        chapters: asp.chapters.map((ch, i) => ({ ...ch, title: aspEn.chapters[i]?.title ?? ch.title })),
        frames: asp.frames.map((fr, i) => ({ ...fr, chapter: aspEn.chapters[i]?.title ?? fr.chapter, caption: aspEn.frameCaptions[i] ?? fr.caption })),
        confidentiality: aspEn.confidentiality,
        meta: [
          { k: 'Client', v: aspEn.client },
          { k: 'Year', v: asp.year },
          { k: 'Running time', v: asp.duration },
          { k: 'Role', v: aspEn.role },
        ],
        h: {
          watch: 'Watch the film',
          compare: 'Before and after',
          compareText: 'Same footage, same edit, frame by frame. Drag the line: on the left the footage, on the right the finished film.',
          breakdown: 'What was shot, what wasn’t',
          loop: 'One moment per level',
          loopText: 'Half a minute on a loop, with the transitions between levels: footage on top, film below.',
          frames: 'One frame per level',
          framesText: 'Six still frames, one for each environment in the film. Drag the line here too.',
        },
      }
    : {
        subtitle: asp.subtitle,
        lead: asp.lead,
        labelBefore: asp.compare.labelBefore,
        labelAfter: asp.compare.labelAfter,
        sections: asp.sections,
        breakdown: asp.breakdown,
        credits: asp.credits,
        chapters: asp.chapters,
        frames: asp.frames,
        confidentiality: asp.confidentiality,
        meta: [
          { k: 'Cliente', v: asp.client },
          { k: 'Anno', v: asp.year },
          { k: 'Durata', v: asp.duration },
          { k: 'Ruolo', v: asp.role },
        ],
        h: {
          watch: 'Guarda il film',
          compare: 'Prima e dopo',
          compareText: 'Stesse riprese, stesso montaggio, frame su frame. Trascina la linea: a sinistra il girato, a destra il film finito.',
          breakdown: 'Cosa è girato, cosa no',
          loop: 'Un momento per piano',
          loopText: 'Mezzo minuto in loop, con i passaggi tra un piano e l’altro: sopra il girato, sotto il film.',
          frames: 'Un frame per piano',
          framesText: 'Sei fotogrammi fermi, uno per ogni ambiente del film. Anche qui si trascina la linea.',
        },
      }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-section-sm pt-20 md:px-8 md:pb-section md:pt-28">
      <SWBack locale={locale} />

      {/* 1 · Intestazione */}
      <header className="mt-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">{work.label}</p>
        <h1 className="mt-3 text-display-md font-bold text-text-primary md:text-display-lg">{asp.project}</h1>
        <p className="mt-2 text-lg text-accent md:text-xl">{c.subtitle}</p>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-text-secondary md:text-lg">{c.lead}</p>
        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-border py-6 md:grid-cols-4">
          {c.meta.map((m) => (
            <div key={m.k}>
              <dt className="text-[11px] uppercase tracking-[0.2em] text-text-muted">{m.k}</dt>
              <dd className="mt-1.5 text-sm text-text-primary">{m.v}</dd>
            </div>
          ))}
        </dl>
      </header>

      {/* 2 · Il film */}
      {film ? (
        <section className="mt-12 md:mt-16">
          <div className="relative aspect-video w-full overflow-hidden rounded-sm bg-black">
            <Image src={filmPoster} alt={asp.project} fill priority sizes="(min-width: 1152px) 1152px, 100vw" className="object-cover" />
            <WatchButton
              target="film"
              ariaLabel={`${c.h.watch} (${asp.duration})`}
              className="group absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/25 text-white focus-visible:outline-none"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/60 bg-black/35 backdrop-blur-sm transition-all duration-500 group-hover:scale-105 group-hover:border-accent group-hover:text-accent md:h-20 md:w-20">
                <Play size={22} className="ml-1" fill="currentColor" strokeWidth={0} />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.3em]">
                {c.h.watch}
                <span className="ml-3 font-mono tracking-normal opacity-60">{asp.duration}</span>
              </span>
            </WatchButton>
          </div>
        </section>
      ) : null}

      {/* 3 · Prima e dopo, sincronizzati */}
      <section className="mt-20 md:mt-28">
        <h2 className="section-title">{c.h.compare}</h2>
        <p className="mb-8 max-w-3xl text-base leading-relaxed text-text-secondary md:text-lg">{c.h.compareText}</p>
        <BeforeAfterVideo
          before={asp.compare.before}
          after={asp.compare.after}
          posterBefore={asp.compare.posterBefore}
          posterAfter={asp.compare.posterAfter}
          labelBefore={c.labelBefore}
          labelAfter={c.labelAfter}
          jumps={c.chapters}
          lang={en ? 'en' : 'it'}
        />
      </section>

      {/* 4 · Il progetto */}
      <section className="mt-20 max-w-3xl md:mt-28">
        {c.sections.map((s) => (
          <div key={s.label} className="border-t border-border py-6 md:py-8">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.15em] text-accent">{s.label}</h2>
            <p className="text-base leading-relaxed text-text-secondary">{s.text}</p>
          </div>
        ))}
      </section>

      {/* 5 · Girato e generato */}
      <section className="mt-12 md:mt-16">
        <h2 className="section-title">{c.h.breakdown}</h2>
        <dl className="grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-3">
          {c.breakdown.map((b) => (
            <div key={b.label} className="bg-background p-5 md:p-6">
              <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-text-primary">{b.label}</dt>
              <dd className="mt-3 text-sm leading-relaxed text-text-secondary">{b.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 6 · Loop: sopra il girato, sotto il film */}
      <section className="mt-20 md:mt-28">
        <h2 className="section-title">{c.h.loop}</h2>
        <p className="mb-8 max-w-3xl text-base leading-relaxed text-text-secondary md:text-lg">{c.h.loopText}</p>
        <div
          className="relative mx-auto overflow-hidden rounded-sm border border-border bg-black"
          style={{ maxWidth: 'min(48rem, calc((100svh - 7rem) * 1280 / 1448))' }}
        >
          <video
            className="block aspect-[1280/1448] w-full"
            src={asp.loop.src}
            poster={asp.loop.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            disablePictureInPicture
            aria-label={`${asp.project}: ${c.labelBefore} / ${c.labelAfter}`}
          />
          <span className="pointer-events-none absolute left-3 top-3 rounded-sm bg-black/55 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm md:left-4 md:top-4">
            {c.labelBefore}
          </span>
          <span className="pointer-events-none absolute left-3 top-[calc(50.28%+0.75rem)] rounded-sm bg-black/55 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm md:left-4 md:top-[calc(50.28%+1rem)]">
            {c.labelAfter}
          </span>
        </div>
      </section>

      {/* 7 · Frame a frame */}
      <section className="mt-20 md:mt-28">
        <h2 className="section-title">{c.h.frames}</h2>
        <p className="mb-10 max-w-3xl text-base leading-relaxed text-text-secondary md:text-lg">{c.h.framesText}</p>
        <div className="space-y-14 md:space-y-20">
          {c.frames.map((fr, i) => (
            <figure key={fr.before}>
              <BeforeAfterImage
                before={fr.before}
                after={fr.after}
                alt={`${asp.project}, ${fr.chapter}`}
                labelBefore={c.labelBefore}
                labelAfter={c.labelAfter}
                trackId={fr.chapter}
                lang={en ? 'en' : 'it'}
              />
              <figcaption className="mt-4 flex flex-col gap-1 md:flex-row md:items-baseline md:gap-6">
                <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  {String(i + 1).padStart(2, '0')} · {fr.chapter}
                  <span className="ml-3 font-mono font-normal tracking-normal text-text-muted">{fmt(fr.time)}</span>
                </span>
                <span className="text-sm leading-relaxed text-text-secondary">{fr.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 8 · Crediti e strumenti */}
      <section className="mt-20 border-t border-border pt-8 md:mt-28">
        <dl className="mb-8 grid gap-x-6 gap-y-4 sm:grid-cols-2">
          {c.credits.map((cr) => (
            <div key={cr.role}>
              <dt className="text-[11px] uppercase tracking-[0.2em] text-text-muted">{cr.role}</dt>
              <dd className="mt-1.5 text-sm text-text-primary">{cr.name}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap gap-3">
          {asp.tools.map((tool) => (
            <span key={tool} className="rounded-sm border border-border bg-surface px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-text-muted">
              {tool}
            </span>
          ))}
        </div>
        <p className="mt-10 text-xs leading-relaxed text-text-muted">{c.confidentiality}</p>
      </section>

      <SWStrip locale={locale} current="art-site-park" />

      <WatchModal film="art-site-park" title={asp.project} src={film} poster={filmPoster} label={en ? 'Film' : 'Il film'} videoLabel={`${asp.project} — film`} closeLabel={t.nav.close} aspect={16 / 9} />
    </div>
  )
}
