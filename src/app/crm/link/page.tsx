// src/app/crm/link/page.tsx
// Tutti i link fuori menu del sito, in un posto solo. Protetta dalla password del CRM.
// Dati: src/data/private-links.ts (+ le revisioni lette da src/data/reviews.ts).

import { redirect } from 'next/navigation'
import { isAuthenticated } from '@/lib/crm/auth'
import CopyLink from '@/components/crm/CopyLink'
import { reviews } from '@/data/reviews'
import { linkGroups, reviewShortLinks, SITE, type LinkGroup, type Visibility } from '@/data/private-links'

export const dynamic = 'force-dynamic'

const C = {
  bg: '#1a1a1a', bg2: '#222', bg3: '#2a2a2a', border: '#333',
  orange: '#f5aa44', muted: '#888', off: '#e8e4de',
}

const BADGE: Record<Visibility, { label: string; color: string; bg: string }> = {
  riservata: { label: 'riservata · fuori da Google', color: '#f5c87a', bg: '#2d1f00' },
  pubblica: { label: 'pubblica', color: '#a3d977', bg: '#1e3310' },
  campagna: { label: 'link di campagna', color: '#7ec8f0', bg: '#1a2d3d' },
  strumento: { label: 'strumento', color: '#aaa', bg: '#2a2a2a' },
}

const fmtDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('it-IT', { day: 'numeric', month: 'short', year: 'numeric' })

export default function CrmLinks() {
  if (!isAuthenticated()) redirect('/crm/login?next=/crm/link')

  // Revisioni clienti: generate da reviews.ts, così una nuova revisione compare da sola.
  const reviewGroup: LinkGroup = {
    title: 'Revisioni clienti',
    note: 'Pagine /review con token nel link: fuori da Google, menu e sitemap. Si aggiornano a ogni nuova versione.',
    links: reviews.map((r) => {
      const short = reviewShortLinks[r.slug]
      const current = r.versions[0]
      return {
        title: `${r.project} — ${r.subtitle}`,
        client: r.client,
        description: current
          ? `Versione attuale: ${current.id} · ${current.name} · ${fmtDate(current.date)}${r.versions.length > 1 ? ` (${r.versions.length} versioni)` : ''}`
          : '',
        path: short ?? `/review/${r.slug}`,
        extra: short ? [{ label: 'Indirizzo completo', path: `/review/${r.slug}` }] : undefined,
        visibility: 'riservata' as const,
      }
    }),
  }

  const groups = [reviewGroup, ...linkGroups]
  const total = groups.reduce((n, g) => n + g.links.length, 0)

  return (
    <div style={{ minHeight: '100vh', background: C.bg, color: C.off }}>
      <div style={{ maxWidth: 960, margin: '0 auto', padding: '28px 20px 80px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: 20, fontWeight: 800, color: C.orange }}>PIERO.</div>
            <div style={{ fontSize: 10, color: C.muted }}>CRM · Link riservati</div>
          </div>
          <a href="/crm/dashboard" style={{ fontSize: 12, color: C.muted, textDecoration: 'none', border: `1px solid ${C.border}`, borderRadius: 6, padding: '6px 10px' }}>
            ← torna al CRM
          </a>
        </div>

        <h1 style={{ fontSize: 26, fontWeight: 700, margin: '32px 0 6px' }}>Link fuori menu</h1>
        <p style={{ fontSize: 13, color: C.muted, margin: 0 }}>
          {total} indirizzi. Per aggiungerne uno: <code style={{ color: C.off }}>src/data/private-links.ts</code>. Le revisioni si aggiungono da sole.
        </p>

        {groups.map((g) => (
          <section key={g.title} style={{ marginTop: 36 }}>
            <h2 style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.orange, margin: '0 0 4px' }}>
              {g.title}
            </h2>
            {g.note ? <p style={{ fontSize: 12, color: C.muted, margin: '0 0 12px' }}>{g.note}</p> : <div style={{ height: 8 }} />}

            <div style={{ border: `1px solid ${C.border}`, borderRadius: 10, overflow: 'hidden' }}>
              {g.links.map((l, i) => {
                const b = BADGE[l.visibility]
                return (
                  <div
                    key={l.path}
                    style={{ background: C.bg2, padding: '14px 16px', borderTop: i ? `1px solid ${C.border}` : 'none' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
                      <span style={{ fontSize: 15, fontWeight: 600 }}>{l.title}</span>
                      {l.client ? <span style={{ fontSize: 12, color: C.muted }}>{l.client}</span> : null}
                      <span style={{ fontSize: 10, color: b.color, background: b.bg, borderRadius: 4, padding: '2px 6px', marginLeft: 'auto' }}>
                        {b.label}
                      </span>
                    </div>
                    {l.description ? <p style={{ fontSize: 13, color: '#bbb', margin: '6px 0 10px', lineHeight: 1.5 }}>{l.description}</p> : null}

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      {[{ label: '', path: l.path }, ...(l.extra ?? [])].map((x) => {
                        const u = `${SITE}${x.path}`
                        return (
                          <div key={x.path} style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                            {x.label ? <span style={{ fontSize: 11, color: C.muted, minWidth: 0 }}>{x.label}</span> : null}
                            <a
                              href={u}
                              target="_blank"
                              rel="noopener"
                              style={{ fontSize: 13, color: x.label ? C.off : C.orange, textDecoration: 'none', wordBreak: 'break-all', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}
                            >
                              {u.replace('https://', '')}
                            </a>
                            <CopyLink url={u} />
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
