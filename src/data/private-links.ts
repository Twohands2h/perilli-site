// Link fuori menu di pieroperilli.com — raccolti in /crm/link (dietro la password del CRM).
//
// Quando crei una nuova pagina riservata, un link breve o una landing, aggiungila qui.
// Le pagine di revisione (/review/…) si aggiungono da sole leggendo src/data/reviews.ts:
// qui serve solo il loro link breve, se esiste (deve corrispondere a next.config.js).

export const SITE = 'https://pieroperilli.com'

export type Visibility = 'riservata' | 'pubblica' | 'campagna' | 'strumento'

export type PrivateLink = {
  title: string
  /** Cliente o destinatario, se c'è. */
  client?: string
  description: string
  /** Percorso principale, es. '/asp'. */
  path: string
  /** Altri indirizzi utili: versione inglese, destinazione di un redirect… */
  extra?: { label: string; path: string }[]
  visibility: Visibility
}

export type LinkGroup = { title: string; note?: string; links: PrivateLink[] }

/** Link brevi delle pagine di revisione: slug in reviews.ts → redirect in next.config.js. */
export const reviewShortLinks: Record<string, string> = {
  'art-site-park-phd8du': '/artsitepark',
  'leggende-del-biscione-o397b9': '/evolve',
}

export const linkGroups: LinkGroup[] = [
  {
    title: 'Proposte clienti',
    note: 'Pagine HTML statiche in public/garanzia. Bloccate in robots.txt, ma senza meta noindex.',
    links: [
      {
        title: 'Garanzia 10+ · Proposta Video Ads',
        description: 'Pagina principale della proposta.',
        path: '/garanzia',
        visibility: 'riservata',
      },
      {
        title: 'Garanzia 10+ · Storyboard Video Ads',
        description: 'Storyboard degli annunci.',
        path: '/garanzia/ads',
        visibility: 'riservata',
      },
      {
        title: 'Garanzia 10+ · Non Restare Scoperto',
        description: 'Spot 2.',
        path: '/garanzia/spot2',
        visibility: 'riservata',
      },
      {
        title: 'Garanzia 10+ · La Copertura che Continua',
        description: 'Spot 3, in due stili.',
        path: '/garanzia/spot3',
        visibility: 'riservata',
      },
    ],
  },
  {
    title: 'Case study e presentazioni riservate',
    note: 'Pagine del sito fuori da menu, sitemap e Google (noindex).',
    links: [
      {
        title: 'ART SITE PARK — case study',
        client: 'Svicom · Le Fornaci',
        description: 'Case study in anteprima: confronto prima/dopo, loop girato/film, frame per piano. Solo italiano.',
        path: '/asp',
        visibility: 'riservata',
      },
      {
        title: 'Lux Vide — VFX e produzione generativa',
        client: 'Lux Vide',
        description: 'Presentazione per Lux Vide.',
        path: '/luxvide',
        extra: [{ label: 'EN', path: '/en/luxvide' }],
        visibility: 'riservata',
      },
      {
        title: 'Selected Work — mini-sito candidature',
        client: 'Magnific Creative Hub',
        description: 'Pagina madre con tre lavori (Stanza 247, ART SITE PARK, Amaro del Capo), metodo, Rewake e contatti. Per Magnific si manda la versione inglese.',
        path: '/en/selected-work',
        extra: [
          { label: 'IT', path: '/selected-work' },
          { label: 'Stanza 247', path: '/en/selected-work/stanza-247' },
          { label: 'ART SITE PARK', path: '/en/selected-work/art-site-park' },
          { label: 'Amaro del Capo', path: '/en/selected-work/amaro-del-capo' },
        ],
        visibility: 'riservata',
      },
    ],
  },
  {
    title: 'Pagine pubbliche fuori menu',
    links: [
      {
        title: 'Stanza 247 — cortometraggio',
        description: 'Pagina del film per festival e stampa: trailer, film completo, sinossi, locandina. Indicizzata.',
        path: '/stanza-247',
        extra: [{ label: 'EN', path: '/en/stanza-247' }],
        visibility: 'pubblica',
      },
    ],
  },
  {
    title: 'Link di campagna',
    links: [
      {
        title: '/ai-film → articolo Rewake',
        description:
          'Link breve per LinkedIn: porta all’articolo “Organizzare un progetto film AI” con i parametri UTM della campagna rewake_article_launch.',
        path: '/ai-film',
        extra: [{ label: 'Destinazione', path: '/blog/organizzare-progetto-film-ai-prompt-reference-continuita' }],
        visibility: 'campagna',
      },
    ],
  },
  {
    title: 'Strumenti',
    links: [
      { title: 'CRM', description: 'Clienti, progetti, fatturazione, prospects.', path: '/crm', visibility: 'strumento' },
      { title: 'Sitemap', description: 'Le pagine che Google deve conoscere.', path: '/sitemap.xml', visibility: 'strumento' },
      { title: 'llms.txt', description: 'Descrizione del sito per i motori AI.', path: '/llms.txt', visibility: 'strumento' },
      { title: 'Pagina di ringraziamento', description: 'Dopo l’invio del modulo contatti.', path: '/grazie', visibility: 'strumento' },
    ],
  },
]
