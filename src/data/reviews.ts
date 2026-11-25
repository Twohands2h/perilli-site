// Pagine di revisione riservate per i clienti — /review/[slug]
// NON linkate dal menu, NON in sitemap, noindex/nofollow (metadata + header X-Robots-Tag).
// Lo slug contiene un token casuale: il link è l'unica chiave d'accesso.
// Una pagina per progetto: le nuove versioni si aggiungono in testa a `versions`,
// il link inviato al cliente resta sempre lo stesso.
//
// Modalità confronto (`compare`): tutte le voci di `versions` sono montaggi
// alternativi della stessa consegna. Il cliente le guarda nello stesso player,
// passa dall'una all'altra restando sullo stesso frame e sceglie.

/** Vercel Blob (store pubblico del progetto perilli-site). */
export const MEDIA_BASE = 'https://kbfxwlingzf7x5e3.public.blob.vercel-storage.com'

export type ReviewDownload = {
  label: string // es. 'Master 4K'
  spec: string // es. 'H.264 · 3840×2160 · 25 fps'
  size: string // es. '1,2 GB'
  url: string
}

export type ReviewVersion = {
  id: string // 'v1', 'v2'…
  name: string // 'Prima stesura' — in modalità confronto: etichetta breve, es. 'Senza dito'
  date: string // ISO, es. '2026-10-20'
  duration: string // '2:04'
  stream: string // MP4 1080p ottimizzato per lo streaming (faststart)
  poster: string // frame scelto a mano, non il primo
  downloads: ReviewDownload[]
  /** Solo modalità confronto: cosa distingue questo montaggio, in una frase. */
  summary?: string
}

export type ReviewChapter = {
  title: string
  note: string
  /** Secondi dall'inizio. null = non cliccabile finché non lo compili. */
  time: number | null
}

/** Un punto in cui i montaggi alternativi differiscono. */
export type ReviewDifference = {
  title: string
  /** Secondi dall'inizio (primo e ultimo frame del tratto che cambia). */
  from: number
  to: number
  /** Cosa si vede in ciascuna versione, per id: { V1: '…', V2: '…' } */
  byVersion: Record<string, string>
}

export type Review = {
  slug: string
  project: string
  subtitle: string
  client: string
  fps: number
  versions: ReviewVersion[] // la prima è quella corrente (in confronto: tutte correnti)
  intro: string[]
  chapters: ReviewChapter[]
  /** Titolo sopra i capitoli. Se manca, l'elenco compare senza titolo. */
  chaptersTitle?: string
  /** La pagina si rivolge a un gruppo (agenzia): testi al "voi" invece che al "tu". */
  addressPlural?: boolean
  confidentiality: string
  /** Attiva la modalità confronto tra le versioni. */
  compare?: {
    differences: ReviewDifference[]
  }
  /** Anteprima per mail/WhatsApp. Se manca si usa il poster della versione corrente. */
  ogImage?: string
}

// Stesso file per streaming e download: ?download=1 forza il salvataggio.
const ASP_V6 = `${MEDIA_BASE}/ArtSitePark_v06.mp4`
const AR_V6 = `${MEDIA_BASE}/AR_Leggende_spot15_v6.mp4`

export const reviews: Review[] = [
  {
    slug: 'art-site-park-phd8du',
    project: 'ART SITE PARK',
    subtitle: 'Il mondo dentro',
    client: 'Svicom · Le Fornaci',
    fps: 24,

    versions: [
      {
        id: 'v6',
        name: 'Sesta stesura',
        date: '2026-11-25',
        duration: '2:59',
        stream: ASP_V6,
        poster: '/images/review/art-site-park/art-site-park-v6-poster.webp',
        downloads: [
          {
            label: 'Video HD',
            spec: 'MP4 H.264 · 1920×1080 · 24 fps · stereo',
            size: '243 MB',
            url: `${ASP_V6}?download=1`,
          },
        ],
      },
    ],

    intro: [
      'Questa è la sesta stesura, costruita sulle tue osservazioni alla quinta. Il film scende a 2:59.',
      'Sotto il player trovi le modifiche una per una, ciascuna con il punto del film in cui vederla.',
    ],


    // Le osservazioni di Carlo sulla v5, una per voce. Il timecode porta al punto in cui si vede la modifica.
    chaptersTitle: 'Cosa è cambiato dalla v5',
    chapters: [
      {
        title: 'Apertura',
        note: 'Cartello su bianco più breve, ingresso nel parcheggio più corto: l’acqua arriva prima.',
        time: 12.8, // 00:12:19 — entrano le caustiche
      },
      {
        title: 'Cielo',
        note: 'Inquadrature più lunghe e raccordi più morbidi: la sezione degli uccelli ha più respiro.',
        time: 104, // 01:44:00
      },
      {
        title: 'L’involucro',
        note: 'Al posto di un ritorno ai murales: all’uscita dal mondo degli uccelli i mattoncini della facciata si animano e compongono un messaggio in alfabeto morse. Anche l’involucro viene trattato come i piani interni, senza interrompere la salita dal mare al cielo.',
        time: 133, // 02:13:00 — i mattoncini si animano
      },
      {
        title: 'Finale dal drone',
        note: 'Tagliato il doppio giro: il movimento si chiude in un solo passaggio.',
        time: 145.5, // 02:25:12
      },
      {
        title: 'I quattro animali',
        note: 'Più grandi e illuminati con la luce del tramonto, leggibili anche in campo lungo: sono loro il legame tra l’esterno e i mondi attraversati.',
        time: 150.6, // 02:30:14
      },
      {
        title: 'Titoli di coda',
        note: 'Più stretti, senza pause tra il titolo e «Il mondo dentro».',
        time: 163.7, // 02:43:17
      },
    ],

    confidentiality:
      'Link riservato a una lavorazione non definitiva. Ti chiedo di non diffonderlo fuori dal gruppo di lavoro.',
  },

  // ── Evolve · Mondadori & Alfa Romeo — spot 15″ (link breve: /evolve) ──
  // V1/V2 erano due montaggi a confronto (modalità `compare`): Evolve ha scelto la V2.
  // V3 = note dell'agenzia sulla V2. V4 = finale rifatto sul layout aggiornato dell'agenzia.
  // V5 = badge scala 1:24, più luce, pop del prezzo nel packshot. V6 = loghi rifatti (75, 8C, Giulia).
  {
    slug: 'leggende-del-biscione-o397b9',
    project: 'Le Leggende del Biscione',
    subtitle: 'Mondadori & Alfa Romeo · spot 15″',
    client: 'Evolve',
    fps: 24,
    addressPlural: true,

    versions: [
      {
        id: 'V6',
        name: 'Loghi',
        date: '2026-11-19',
        duration: '0:15',
        stream: AR_V6,
        poster: '/images/review/alfa-romeo-leggende/alfa-romeo-leggende-v6-poster.webp',
        downloads: [
          {
            label: 'Video HD',
            spec: 'MP4 H.264 · 1920×1080 · 24 fps · stereo',
            size: '22 MB',
            url: `${AR_V6}?download=1`,
          },
        ],
      },
    ],

    intro: [
      'Questa è la V6. Rispetto alla V5 ho rifatto i loghi sulle auto, che ora si leggono come sui modelli veri. Restano le modifiche della V5: indicazione della scala, più luce e prezzo in evidenza.',
      'Le modifiche sono elencate sotto il player, ciascuna con il punto del film in cui vederla.',
    ],

    // V6 su V5, verificato a frame: stessi tagli e stesso audio; cambiano i loghi (75, 8C, Giulia) e la luce sulla 75.
    // Le voci della V5 restano perché Evolve le vede insieme.
    chaptersTitle: 'Cosa è cambiato dalla V4',
    chapters: [
      {
        title: 'Loghi',
        note: 'Novità della V6: rifatti lo scudetto Alfa Romeo sulla calandra della 75, la scritta «8C Competizione» sulla fiancata e il triangolino a scacchi sul parafango della Giulia, compreso il suo riflesso sulla portiera.',
        time: 0.96, // 00:00:23 — calandra della 75
      },
      {
        title: 'Scala 1:24',
        note: 'Il badge «Scala 1:24» entra sui cinque modelli in fila e resta fino al taglio.',
        time: 4.05, // 00:04:01
      },
      {
        title: 'Più luce',
        note: 'Più luce sulle carrozzerie e sui riflessi, dai cinque modelli al cofano. Nella V6 anche sull’inquadratura della 75.',
        time: 2.42, // 00:02:10 — i cinque modelli
      },
      {
        title: 'Prezzo',
        note: 'Il riquadro «Modello + Fascicolo a € 16,99» si ingrandisce con un pop prima di fermarsi nel packshot.',
        time: 13.3, // 00:13:07 — subito prima del pop
      },
    ],

    ogImage: '/images/review/alfa-romeo-leggende/alfa-romeo-leggende-og.jpg',

    confidentiality:
      'Link riservato a una lavorazione non definitiva. Vi chiedo di non diffonderlo fuori dal gruppo di lavoro.',
  },
]

export function getReview(slug: string) {
  return reviews.find((r) => r.slug === slug)
}
