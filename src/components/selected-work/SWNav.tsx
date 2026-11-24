import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

import { getSWCopy, swHref, swThumbs, type SWSlug } from '@/data/selectedWork'

/** In cima alle pagine progetto: ritorno alla pagina madre. */
export function SWBack({ locale }: { locale: string }) {
  const t = getSWCopy(locale)
  return (
    <Link
      href={swHref(locale)}
      className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-text-muted transition-colors hover:text-accent"
    >
      <ArrowLeft size={14} />
      {t.nav.back}
    </Link>
  )
}

/** In fondo alle pagine progetto: i tre lavori, quello corrente evidenziato. */
export function SWStrip({ locale, current }: { locale: string; current: SWSlug }) {
  const t = getSWCopy(locale)
  return (
    <nav aria-label={t.nav.selected} className="mt-24 border-t border-border pt-10 md:mt-32">
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <Link
          href={swHref(locale)}
          className="text-xs font-semibold uppercase tracking-[0.2em] text-accent transition-colors hover:text-text-primary"
        >
          {t.nav.selected}
        </Link>
      </div>
      <ul className="grid gap-4 sm:grid-cols-3">
        {t.works.map((w) => {
          const active = w.slug === current
          return (
            <li key={w.slug}>
              <Link
                href={swHref(locale, w.slug)}
                aria-current={active ? 'page' : undefined}
                className={`group block ${active ? '' : 'opacity-70 transition-opacity hover:opacity-100'}`}
              >
                <div
                  className={`relative aspect-video overflow-hidden rounded-sm border bg-black ${
                    active ? 'border-accent/70' : 'border-border'
                  }`}
                >
                  <Image src={swThumbs[w.slug]} alt="" fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
                </div>
                <p className="mt-3 text-sm font-semibold text-text-primary">{w.title}</p>
                <p className="mt-1 text-xs text-text-muted">{active ? t.nav.current : w.label}</p>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
