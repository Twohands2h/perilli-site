import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Calendar, Mail } from 'lucide-react'

import { BeforeAfterImage, BeforeAfterVideo } from '@/components/asp/BeforeAfter'
import TrackedLink from '@/components/TrackedLink'
import { asp } from '@/data/artSitePark'

// Case study in anteprima riservata: solo IT, fuori da indice, sitemap e menu.
// /en/asp → 404. Quando il film sarà pubblico diventa /portfolio/art-site-park.
export const dynamicParams = false

const CALENDLY = 'https://calendly.com/pieroperilli-info/30min'

type Props = { params: { locale: string } }

export function generateStaticParams() {
  return [{ locale: 'it' }]
}

export function generateMetadata(): Metadata {
  const title = `${asp.project} — ${asp.subtitle} | Case study riservato`
  return {
    title,
    description: asp.lead,
    // Nessun Disallow in robots.txt: bloccare la scansione impedirebbe a Google di leggere il noindex.
    robots: {
      index: false,
      follow: false,
      nocache: true,
      googleBot: { index: false, follow: false, noimageindex: true },
    },
    // Annulla canonical/hreflang ereditati dal layout.
    alternates: { canonical: null, languages: {} },
    openGraph: {
      title,
      description: asp.lead,
      images: [{ url: asp.ogImage, width: 1200, height: 630, alt: asp.project }],
    },
    twitter: { card: 'summary_large_image', title, images: [asp.ogImage] },
  }
}

const fmt = (s: number) => {
  const t = Math.floor(s)
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`
}

export default function AspPage({ params }: Props) {
  if (params.locale !== 'it') notFound()

  const meta = [
    { k: 'Cliente', v: asp.client },
    { k: 'Anno', v: asp.year },
    { k: 'Durata', v: asp.duration },
    { k: 'Ruolo', v: asp.role },
  ]

  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-section-sm pt-28 md:px-8 md:pb-section md:pt-36">
      {/* 1 · Intestazione */}
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Case study · Anteprima riservata
        </p>
        <h1 className="mt-4 text-display-sm font-bold text-text-primary md:text-display-lg">
          {asp.project}
        </h1>
        <p className="mt-2 text-lg text-accent md:text-xl">{asp.subtitle}</p>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-text-secondary md:text-lg">
          {asp.lead}
        </p>

        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-border py-6 md:grid-cols-4">
          {meta.map((m) => (
            <div key={m.k}>
              <dt className="text-[11px] uppercase tracking-[0.2em] text-text-muted">{m.k}</dt>
              <dd className="mt-1.5 text-sm text-text-primary">{m.v}</dd>
            </div>
          ))}
        </dl>
      </header>

      {/* 2 · Prima e dopo, sincronizzati */}
      <section className="mt-14 md:mt-20">
        <h2 className="section-title">Prima e dopo</h2>
        <p className="mb-8 max-w-3xl text-base leading-relaxed text-text-secondary md:text-lg">
          Stesse riprese, stesso montaggio, frame su frame. Trascina la linea: a sinistra il girato,
          a destra il film finito.
        </p>
        <BeforeAfterVideo
          before={asp.compare.before}
          after={asp.compare.after}
          posterBefore={asp.compare.posterBefore}
          posterAfter={asp.compare.posterAfter}
          labelBefore={asp.compare.labelBefore}
          labelAfter={asp.compare.labelAfter}
          jumps={asp.chapters}
        />
      </section>

      {/* 3 · Il progetto */}
      <section className="mt-20 max-w-3xl md:mt-28">
        {asp.sections.map((s) => (
          <div key={s.label} className="border-t border-border py-6 md:py-8">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.15em] text-accent">{s.label}</h2>
            <p className="text-base leading-relaxed text-text-secondary">{s.text}</p>
          </div>
        ))}
      </section>

      {/* 4 · Girato e generato */}
      <section className="mt-12 md:mt-16">
        <h2 className="section-title">Cosa è girato, cosa no</h2>
        <dl className="grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-3">
          {asp.breakdown.map((b) => (
            <div key={b.label} className="bg-background p-5 md:p-6">
              <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-text-primary">{b.label}</dt>
              <dd className="mt-3 text-sm leading-relaxed text-text-secondary">{b.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 5 · Loop: sopra il girato, sotto il film */}
      <section className="mt-20 md:mt-28">
        <h2 className="section-title">Un momento per piano</h2>
        <p className="mb-8 max-w-3xl text-base leading-relaxed text-text-secondary md:text-lg">
          Mezzo minuto in loop, con i passaggi tra un piano e l’altro: sopra il girato, sotto il film.
        </p>
        <div
          className="relative mx-auto overflow-hidden rounded-sm border border-border bg-black"
          // Il blocco (16:18) sta sempre intero nello schermo, fino a 48rem di larghezza.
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
            preload="auto"
            disablePictureInPicture
            aria-label={`${asp.project}: sopra il girato, sotto il film`}
          />
          <span className="pointer-events-none absolute left-3 top-3 rounded-sm bg-black/55 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm md:left-4 md:top-4">
            {asp.compare.labelBefore}
          </span>
          <span className="pointer-events-none absolute left-3 top-[calc(50.28%+0.75rem)] rounded-sm bg-black/55 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm md:left-4 md:top-[calc(50.28%+1rem)]">
            {asp.compare.labelAfter}
          </span>
        </div>
      </section>

      {/* 6 · Frame a frame */}
      <section className="mt-20 md:mt-28">
        <h2 className="section-title">Un frame per piano</h2>
        <p className="mb-10 max-w-3xl text-base leading-relaxed text-text-secondary md:text-lg">
          Sei fotogrammi fermi, uno per ogni ambiente del film. Anche qui si trascina la linea.
        </p>
        <div className="space-y-14 md:space-y-20">
          {asp.frames.map((f, i) => (
            <figure key={f.chapter}>
              <BeforeAfterImage
                before={f.before}
                after={f.after}
                alt={`${asp.project}, ${f.chapter}`}
                labelBefore={asp.compare.labelBefore}
                labelAfter={asp.compare.labelAfter}
                trackId={f.chapter}
              />
              <figcaption className="mt-4 flex flex-col gap-1 md:flex-row md:items-baseline md:gap-6">
                <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  {String(i + 1).padStart(2, '0')} · {f.chapter}
                  <span className="ml-3 font-mono font-normal tracking-normal text-text-muted">{fmt(f.time)}</span>
                </span>
                <span className="text-sm leading-relaxed text-text-secondary">{f.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 7 · Crediti e strumenti */}
      <section className="mt-20 border-t border-border pt-8 md:mt-28">
        <dl className="mb-8 grid gap-x-6 gap-y-4 sm:grid-cols-2">
          {asp.credits.map((c) => (
            <div key={c.role}>
              <dt className="text-[11px] uppercase tracking-[0.2em] text-text-muted">{c.role}</dt>
              <dd className="mt-1.5 text-sm text-text-primary">{c.name}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap gap-3">
          {asp.tools.map((tool) => (
            <span
              key={tool}
              className="rounded-sm border border-border bg-surface px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-text-muted"
            >
              {tool}
            </span>
          ))}
        </div>
      </section>

      {/* 8 · Contatto */}
      <section className="relative mt-16 overflow-hidden rounded-lg border border-accent/25 bg-surface p-6 md:mt-20 md:p-10 lg:p-12">
        <h2 className="text-display-sm font-bold text-text-primary">Un progetto da girare e poi trasformare?</h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary">
          Riprese vere, AI e VFX nello stesso workflow. Il momento migliore per parlarne è prima di
          girare: è lì che si decide quanto potrà spingersi la post.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <TrackedLink
            href={CALENDLY}
            eventName="calendly_click"
            eventParams={{ location: 'asp' }}
            className="btn-primary justify-center"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Calendar size={16} />
            Prenota una call
          </TrackedLink>
          <TrackedLink
            href="/contatti"
            eventName="cta_click"
            eventParams={{ location: 'asp', cta: 'contatti' }}
            className="btn-secondary justify-center"
          >
            <Mail size={16} />
            Scrivimi
          </TrackedLink>
        </div>
      </section>

      <p className="mt-16 text-xs leading-relaxed text-text-muted">{asp.confidentiality}</p>
    </main>
  )
}
