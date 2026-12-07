import Image from 'next/image'
import Link from 'next/link'
import { FileText, Mail } from 'lucide-react'

import AnimateOnScroll from '@/components/AnimateOnScroll'
import TrackedLink from '@/components/TrackedLink'
import PitchDownload from '@/components/selected-work/PitchDownload'
import { SWBack } from '@/components/selected-work/SWNav'
import { getPitchCopy, getPitchUI, pitchHref, pitchMedia, preparedFor, type PitchSlug } from '@/data/pitches'
import { swHref } from '@/data/selectedWork'

const CONTACT_EMAIL = 'info@pieroperilli.com'

/**
 * Pagina pitch di un progetto in sviluppo (mini-sito Selected Work).
 * Ordine: titolo e pulsanti del pitch subito in alto, poi immagine, idea,
 * sinossi, immagini di sviluppo, nota di regia, trilogia, riservatezza.
 */
export default function PitchPage({ locale, slug }: { locale: string; slug: PitchSlug }) {
  const en = locale === 'en'
  const ui = getPitchUI(locale)
  const p = getPitchCopy(locale, slug)
  const media = pitchMedia[slug]
  const prepared = en ? preparedFor.en : preparedFor.it

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-section-sm pt-20 md:px-8 md:pb-section md:pt-28">
      <SWBack locale={locale} />

      {/* Intestazione + pitch */}
      <header className="mt-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">{ui.eyebrow}</p>
        <h1 className="mt-3 text-display-md font-bold text-text-primary md:text-display-lg">
          {p.title}
          {p.subtitle ? <span className="ml-4 align-middle text-xl font-normal italic text-text-muted md:text-2xl">{p.subtitle}</span> : null}
        </h1>
        <p className="mt-3 text-sm uppercase tracking-[0.15em] text-text-secondary">{p.byline}</p>
        <p className="mt-1 text-sm text-text-muted">{p.format}</p>
        <p className="mt-6 max-w-2xl text-xl italic leading-snug text-text-primary md:text-2xl">{p.tagline}</p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <TrackedLink
            href={media.pdf.href}
            target="_blank"
            rel="noopener"
            eventName="pitch_view"
            eventParams={{ pitch: slug }}
            className="btn-primary justify-center"
          >
            <FileText size={16} />
            {ui.view}
          </TrackedLink>
          <PitchDownload href={media.pdf.href} filename={media.pdf.filename} pitch={slug} label={ui.download} />
          <span className="text-xs text-text-muted sm:ml-2">
            PDF · {media.pdf.pages} {ui.deckNote} · {media.pdf.size}
          </span>
        </div>
        {prepared ? <p className="mt-5 text-xs text-text-muted">{prepared}</p> : null}
      </header>

      <div className="relative mt-12 aspect-video w-full overflow-hidden rounded-sm bg-black md:mt-16">
        <Image src={media.hero.src} alt={p.title} fill priority sizes="(min-width: 1152px) 1152px, 100vw" className="object-cover" />
      </div>

      {/* Idea + sinossi */}
      <section className="mt-16 grid gap-10 md:mt-24 md:grid-cols-12">
        <div className="md:col-span-5">
          <AnimateOnScroll>
            <h2 className="section-title">{p.idea.label}</h2>
            <p className="text-xl font-semibold leading-snug text-text-primary md:text-2xl">{p.idea.lead}</p>
            {p.idea.close ? <p className="mt-4 text-base text-accent">{p.idea.close}</p> : null}
          </AnimateOnScroll>
        </div>
        <div className="md:col-span-7">
          <AnimateOnScroll delay={100}>
            <h2 className="section-title">{p.synopsis.label}</h2>
            <div className="space-y-4 text-base leading-relaxed text-text-secondary">
              {p.synopsis.paragraphs.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Immagini di sviluppo */}
      <section className="mt-20 md:mt-28">
        <h2 className="section-title">{p.stills.label}</h2>
        <ul className="grid gap-4 sm:grid-cols-3">
          {media.stills.map((s, i) => (
            <li key={s.src} className="relative aspect-[3/2] overflow-hidden rounded-sm border border-border bg-black">
              <Image src={s.src} alt={p.stills.alt[i] ?? ''} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-text-muted">{p.stills.note}</p>
      </section>

      {/* Nota di regia */}
      <section className="mt-20 border-t border-border pt-14 md:mt-28 md:pt-20">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="section-title">{p.director.label}</h2>
          </div>
          <div className="md:col-span-8">
            <AnimateOnScroll>
              <p className="text-xl leading-snug text-text-primary md:text-2xl">{p.director.lead}</p>
              <div className="mt-8 space-y-4 text-base leading-relaxed text-text-secondary">
                {p.director.paragraphs.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
              <p className="mt-6 text-sm italic text-text-muted">— Piero Perilli</p>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Trilogia */}
      <section className="mt-20 md:mt-28">
        <h2 className="section-title">{ui.trilogy.label}</h2>
        <p className="mb-8 text-display-sm font-semibold text-text-primary">{ui.trilogy.title}</p>
        <ol className="grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-3">
          {ui.trilogy.films.map((f) => {
            const active = f.slug === slug
            const href = f.slug === 'stanza-247' ? swHref(locale, 'stanza-247') : pitchHref(locale, f.slug)
            const body = (
              <>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">{f.age}</p>
                <h3 className="mt-3 text-lg font-semibold text-text-primary">{f.title}</h3>
                <p className="mt-1 text-sm italic text-text-secondary">{f.line}</p>
                <p className="mt-4 text-sm leading-relaxed text-text-muted">{f.text}</p>
                {active ? (
                  <p className="mt-5 text-[11px] uppercase tracking-[0.2em] text-text-muted">{ui.trilogy.current}</p>
                ) : null}
              </>
            )
            return (
              <li key={f.slug} className={`bg-background ${active ? 'border-t-2 border-accent' : ''}`}>
                {active ? (
                  <div className="h-full p-5 md:p-6">{body}</div>
                ) : (
                  <Link href={href} className="block h-full p-5 transition-colors hover:bg-surface md:p-6">
                    {body}
                  </Link>
                )}
              </li>
            )
          })}
        </ol>
      </section>

      {/* Riservatezza + contatto */}
      <footer className="mt-20 flex flex-col gap-4 border-t border-border pt-10 md:mt-28 md:flex-row md:items-center md:justify-between">
        <p className="max-w-xl text-xs leading-relaxed text-text-muted">{ui.confidential}</p>
        <TrackedLink
          href={`mailto:${CONTACT_EMAIL}`}
          eventName="contact_click"
          eventParams={{ location: `pitch-${slug}`, contact_method: 'email' }}
          className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary transition-colors hover:text-accent"
        >
          <Mail size={14} />
          {CONTACT_EMAIL}
        </TrackedLink>
      </footer>
    </div>
  )
}
