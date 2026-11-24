import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { unstable_setRequestLocale } from 'next-intl/server'
import { ArrowRight, Calendar, Mail, Play } from 'lucide-react'

import AnimateOnScroll from '@/components/AnimateOnScroll'
import TrackedLink from '@/components/TrackedLink'
import WatchButton from '@/components/film/WatchButton'
import WatchModal from '@/components/film/WatchModal'
import { asp, aspEn } from '@/data/artSitePark'
import { getReview } from '@/data/reviews'
import { getSWCopy, swHref, swRobots } from '@/data/selectedWork'
import { stanza247Media } from '@/data/stanza247'

/**
 * /selected-work — pagina madre del mini-sito Selected Work (candidature, es. Magnific Creative Hub).
 * Tre lavori grandi, poi metodo, Rewake, background, contatti.
 * Noindex, fuori da menu e sitemap. Testi: src/data/selectedWork.ts.
 */

const BASE_URL = 'https://pieroperilli.com'
const CONTACT_EMAIL = 'info@pieroperilli.com'
const CALENDLY = 'https://calendly.com/pieroperilli-info/30min'
const REWAKE_URL = 'https://rewake.studio?utm_source=pieroperilli.com&utm_medium=referral&utm_campaign=selected-work'
const OG = '/images/selected-work/selected-work-og.jpg'

const MEDIA = {
  stanza: { poster: stanza247Media.hero, film: stanza247Media.film.src, filmPoster: stanza247Media.trailer.poster },
  asp: {
    film: getReview('art-site-park-phd8du')?.versions[0]?.stream ?? '',
    poster: '/images/portfolio/art-site-park/art-site-park-involucro-dopo.webp',
    loop: asp.loop,
  },
  amaro: {
    film: '/videos/caffo.mp4',
    poster: '/images/portfolio/vecchio-amaro-del-capo-spot-bottiglia-ghiacciata-poster.webp',
  },
  rewakeImage: '/images/services/rewake-film-memory-system-ai-filmmaking.webp',
}

type Props = { params: { locale: string } }

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const t = getSWCopy(locale)
  const url = `${BASE_URL}${swHref(locale)}`
  return {
    title: t.meta.title,
    description: t.meta.description,
    robots: swRobots,
    alternates: { canonical: url, languages: {} },
    openGraph: {
      type: 'profile',
      url,
      title: t.meta.title,
      description: t.meta.description,
      images: [{ url: `${BASE_URL}${OG}`, width: 1200, height: 630, alt: t.meta.title }],
    },
    twitter: { card: 'summary_large_image', images: [`${BASE_URL}${OG}`] },
  }
}

function PlayOverlay({ target, label }: { target: string; label: string }) {
  return (
    <WatchButton
      target={target}
      ariaLabel={label}
      className="group absolute inset-0 flex items-center justify-center bg-black/25 transition-colors duration-500 hover:bg-black/10 focus-visible:outline-none"
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/60 bg-black/35 text-white backdrop-blur-sm transition-all duration-500 group-hover:scale-105 group-hover:border-accent group-hover:text-accent group-focus-visible:border-accent md:h-20 md:w-20">
        <Play size={22} className="ml-1" fill="currentColor" strokeWidth={0} />
      </span>
    </WatchButton>
  )
}

function WorkHead({ n, label, title, role }: { n: string; label: string; title: string; role: string }) {
  return (
    <header className="mb-6 md:mb-8">
      <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
        <span className="font-mono tracking-normal">{n}</span>
        {label}
      </p>
      <h2 className="mt-3 text-display-sm font-bold text-text-primary md:text-display-md">{title}</h2>
      <p className="mt-2 text-sm text-text-muted">{role}</p>
    </header>
  )
}

export default function SelectedWorkPage({ params: { locale } }: Props) {
  unstable_setRequestLocale(locale)
  const t = getSWCopy(locale)
  const en = locale === 'en'
  const [stanza, park, amaro] = t.works
  const labelBefore = en ? aspEn.labelBefore : asp.compare.labelBefore
  const labelAfter = en ? aspEn.labelAfter : asp.compare.labelAfter

  const actions = (target: string, watch: string, more: string, slug: (typeof t.works)[number]['slug']) => (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
      <WatchButton target={target} className="btn-primary justify-center">
        <Play size={14} fill="currentColor" strokeWidth={0} />
        {watch}
      </WatchButton>
      <Link href={swHref(locale, slug)} className="btn-secondary justify-center">
        {more}
        <ArrowRight size={14} />
      </Link>
    </div>
  )

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-section-sm pt-24 md:px-8 md:pb-section md:pt-32">
      {/* ── Apertura: breve ─────────────────────────────── */}
      <header className="max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{t.eyebrow}</p>
        <h1 className="mt-5 text-display-md font-bold text-text-primary md:text-display-xl">{t.name}</h1>
        <p className="mt-2 text-sm font-semibold uppercase tracking-[0.25em] text-text-secondary md:text-base">{t.roleLine}</p>
        <div className="mt-8 space-y-2 text-lg leading-relaxed text-text-primary md:text-2xl md:leading-snug">
          {t.statement.map((s) => (
            <p key={s}>{s}</p>
          ))}
        </div>
        <p className="mt-6 text-sm text-text-muted">{t.intro}</p>
      </header>

      {/* ── 01 · Stanza 247: il film da guardare per primo ─── */}
      <article className="mt-20 md:mt-28">
        <AnimateOnScroll>
          <WorkHead n="01" label={stanza.label} title={stanza.title} role={stanza.role} />
          <div className="relative aspect-[2.39/1] w-full overflow-hidden rounded-sm bg-black">
            <Image src={MEDIA.stanza.poster} alt={stanza.title} fill priority sizes="(min-width: 1152px) 1152px, 100vw" className="object-cover" />
            <PlayOverlay target="stanza" label={`${stanza.watch} — ${stanza.title}`} />
          </div>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-text-secondary md:text-lg">{stanza.text}</p>
          {actions('stanza', stanza.watch, stanza.more, 'stanza-247')}
        </AnimateOnScroll>
      </article>

      {/* ── 02 · ART SITE PARK: girato sopra, film sotto ───── */}
      <article className="mt-24 border-t border-border pt-16 md:mt-32 md:pt-24">
        <AnimateOnScroll>
          <WorkHead n="02" label={park.label} title={park.title} role={park.role} />
          <div className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-6">
              <div className="relative mx-auto overflow-hidden rounded-sm border border-border bg-black" style={{ maxWidth: 'min(34rem, calc((100svh - 8rem) * 1280 / 1448))' }}>
                <video
                  className="block aspect-[1280/1448] w-full"
                  src={MEDIA.asp.loop.src}
                  poster={MEDIA.asp.loop.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  disablePictureInPicture
                  aria-label={`${park.title}: ${labelBefore} / ${labelAfter}`}
                />
                <span className="pointer-events-none absolute left-3 top-3 rounded-sm bg-black/55 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                  {labelBefore}
                </span>
                <span className="pointer-events-none absolute left-3 top-[calc(50.28%+0.75rem)] rounded-sm bg-black/55 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                  {labelAfter}
                </span>
              </div>
            </div>
            <div className="md:col-span-6">
              <p className="text-base leading-relaxed text-text-secondary md:text-lg">{park.text}</p>
              {park.pull ? (
                <p className="mt-8 border-l-2 border-accent/70 pl-5 text-xl font-semibold leading-snug text-text-primary md:text-2xl">
                  {park.pull}
                </p>
              ) : null}
              {actions('asp', park.watch, park.more, 'art-site-park')}
            </div>
          </div>
        </AnimateOnScroll>
      </article>

      {/* ── 03 · Vecchio Amaro del Capo ─────────────────────── */}
      <article className="mt-24 border-t border-border pt-16 md:mt-32 md:pt-24">
        <AnimateOnScroll>
          <WorkHead n="03" label={amaro.label} title={amaro.title} role={amaro.role} />
          <div className="relative aspect-video w-full overflow-hidden rounded-sm bg-black">
            <Image src={MEDIA.amaro.poster} alt={amaro.title} fill sizes="(min-width: 1152px) 1152px, 100vw" className="object-cover" />
            <PlayOverlay target="amaro" label={`${amaro.watch} — ${amaro.title}`} />
          </div>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-text-secondary md:text-lg">{amaro.text}</p>
          {actions('amaro', amaro.watch, amaro.more, 'amaro-del-capo')}
        </AnimateOnScroll>
      </article>

      {/* ── Metodo + Rewake ─────────────────────────────────── */}
      <section className="mt-28 border-t border-border pt-16 md:mt-36 md:pt-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="section-title">{t.method.label}</h2>
            <p className="text-base leading-relaxed text-text-secondary">{t.method.text}</p>
          </div>
          <div className="md:col-span-7">
            <h2 className="section-title">{t.rewake.label}</h2>
            <p className="text-base leading-relaxed text-text-secondary">
              {t.rewake.text}{' '}
              <TrackedLink
                href={REWAKE_URL}
                eventName="rewake_click"
                eventParams={{ location: 'selected-work' }}
                target="_blank"
                rel="noopener"
                className="text-text-primary underline decoration-white/25 underline-offset-4 transition-colors hover:text-accent"
              >
                {t.rewake.link}
              </TrackedLink>
            </p>
            <div className="relative mt-6 aspect-video overflow-hidden rounded-sm border border-border bg-surface">
              <Image src={MEDIA.rewakeImage} alt={t.rewake.imageAlt} fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover object-top" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Background + contatti ───────────────────────────── */}
      <section className="mt-20 grid gap-12 border-t border-border pt-16 md:mt-28 md:grid-cols-12 md:pt-20">
        <div className="md:col-span-7">
          <h2 className="section-title">{t.background.label}</h2>
          <p className="text-base leading-relaxed text-text-secondary">{t.background.text}</p>
        </div>
        <div className="md:col-span-5">
          <h2 className="section-title">{t.contact.label}</h2>
          <p className="text-base leading-relaxed text-text-secondary">{t.contact.text}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <TrackedLink href={`mailto:${CONTACT_EMAIL}`} eventName="contact_click" eventParams={{ location: 'selected-work', contact_method: 'email' }} className="btn-primary justify-center">
              <Mail size={16} />
              {CONTACT_EMAIL}
            </TrackedLink>
            <TrackedLink href={CALENDLY} eventName="calendly_click" eventParams={{ location: 'selected-work' }} target="_blank" rel="noopener noreferrer" className="btn-secondary justify-center">
              <Calendar size={16} />
              {t.contact.call}
            </TrackedLink>
          </div>
        </div>
      </section>

      <p className="mt-20 text-xs leading-relaxed text-text-muted">{t.foot}</p>

      {/* Player a schermo intero, uno per lavoro */}
      <WatchModal id="stanza" film="stanza-247" title={stanza.title} src={MEDIA.stanza.film} poster={MEDIA.stanza.filmPoster} label={en ? 'Film' : 'Il film'} versionNote={en ? 'Italian version' : ''} videoLabel={`${stanza.title} — film`} closeLabel={t.nav.close} aspect={2.39} />
      <WatchModal id="asp" film="art-site-park" title="ART SITE PARK" src={MEDIA.asp.film} poster={MEDIA.asp.poster} label={en ? 'Film' : 'Il film'} videoLabel={`${park.title} — film`} closeLabel={t.nav.close} aspect={16 / 9} />
      <WatchModal id="amaro" film="amaro-del-capo" title={amaro.title} src={MEDIA.amaro.film} poster={MEDIA.amaro.poster} label={en ? 'Commercial' : 'Lo spot'} videoLabel={`${amaro.title} — spot`} closeLabel={t.nav.close} aspect={16 / 9} />
    </div>
  )
}
