// Case study ART SITE PARK — pagina nascosta /asp (anteprima riservata).
// NON linkata dal menu, NON in sitemap, noindex (metadata + header X-Robots-Tag).
// Solo IT finché il film non è pubblico. Quando potrà uscire, i testi si spostano in
// data/projects.ts come /portfolio/art-site-park (le sezioni usano già le stesse etichette).

import { MEDIA_BASE } from '@/data/reviews'

const IMG = '/images/portfolio/art-site-park'

export type AspChapter = {
  title: string
  note: string
  /** Secondi dall'inizio del film. */
  time: number
}

export type AspFrame = {
  chapter: string
  /** Secondi dall'inizio: il frame mostrato. */
  time: number
  caption: string
  before: string
  after: string
}

export const asp = {
  slug: 'asp',
  project: 'ART SITE PARK',
  subtitle: 'Il mondo dentro',
  client: 'Svicom · Le Fornaci',
  year: '2026',
  duration: '3:07',
  role: 'Idea, regia e realizzazione',
  credits: [
    { role: 'Idea, regia, VFX, AI e post-produzione', name: 'Piero Perilli' },
    { role: 'Camera e drone', name: 'Fabio Zazzaretta' },
  ],
  fps: 24,

  lead: 'Non animare i murales: far vivere il loro mondo. Un film girato tutto dal vero nel parcheggio dipinto di Le Fornaci, dove AI e VFX tradizionali trasformano lo spazio intorno alle opere.',

  // Loop muto di ~34 s con le transizioni pesce→volpe e volpe→albero→castoro: sopra il girato, sotto il film, nello stesso file.
  loop: {
    src: '/videos/portfolio/art-site-park-loop.mp4',
    poster: `${IMG}/art-site-park-loop-poster.webp`,
  },

  // Stesso montaggio, stessi tagli, stessa durata: i due file scorrono frame su frame.
  compare: {
    before: `${MEDIA_BASE}/ArtSitePark_confronto_prima.mp4`,
    after: `${MEDIA_BASE}/ArtSitePark_confronto_dopo.mp4`,
    posterBefore: `${IMG}/art-site-park-mare-prima.webp`,
    posterAfter: `${IMG}/art-site-park-mare-dopo.webp`,
    labelBefore: 'Girato',
    labelAfter: 'Film',
  },

  // Capitoli (salti nel confronto). Note: le stesse della pagina di revisione per il cliente.
  chapters: [
    { title: 'Mare', note: 'Il cemento comincia a respirare', time: 9.5 },
    { title: 'Attraversamento', note: 'Non guardiamo il murale, ci siamo dentro', time: 31.83 },
    { title: 'Bosco', note: 'La volpe resta pittura, il bosco prende vita', time: 50.5 },
    { title: 'Alberi', note: 'La salita diventa verticale', time: 89.5 },
    { title: 'Cielo', note: 'Il film finalmente respira', time: 113.5 },
    { title: 'Involucro', note: 'Il mondo custodito dentro Le Fornaci', time: 133.3 },
  ] satisfies AspChapter[],

  // Quando passerà in data/projects.ts: CaseStudyView usa etichette fisse
  // (Briefing/Sfida/Soluzione/Risultato), andranno rese configurabili per questo progetto.
  sections: [
    {
      label: 'Il punto di partenza',
      text: 'Il parcheggio multipiano di Le Fornaci, a Torino, è diventato un percorso di street art: cinque livelli, dal mare al bosco, dagli alberi al cielo, fino all’involucro esterno. Raccontarlo nel modo più ovvio voleva dire riprendere una parete dipinta dopo l’altra.',
    },
    {
      label: 'L’idea',
      text: 'Quando vado a vedere una mostra non immagino che l’opera si muova: mi ritrovo dentro il mondo dell’artista, completamente. Da qui è nata la proposta che ho portato a Svicom. Non animare i murales, ma far vivere il loro mondo. Gli animali dipinti restano pittura, riconoscibili e fermi nelle pose immaginate dagli artisti; a muoversi è tutto ciò che li circonda: luce, acqua, foglie, aria, suono. Il film diventa un’unica salita, dal fondo al cielo, in cui ogni piano nasce dal precedente.',
    },
    {
      label: 'La realizzazione',
      text: 'Prima ho scelto il film, poi abbiamo girato: ogni inquadratura e ogni movimento di macchina, a terra e con il drone, erano pensati già per il montaggio, il tracking e la post. Il girato resta il riferimento per camera, prospettiva e architettura. Sopra ho costruito l’ambiente di ciascun piano: l’AI ha generato le atmosfere a partire da style frame costruiti sui fotogrammi reali; dove serviva un controllo preciso sono passato al metodo tradizionale, animando a mano in After Effects il branco di pesci, lo scoiattolo che sale sull’albero, le foglie e le piume. Tracking e compositing hanno legato tutto alla scena, il color in DaVinci Resolve ha tenuto i piani coerenti. I passaggi tra un piano e l’altro, nel girato semplici movimenti di macchina, sono diventati le soglie tra un mondo e il successivo.',
    },
    {
      label: 'Il risultato',
      text: 'Un film di tre minuti che sale dal fondo al cielo come un unico viaggio e si chiude all’esterno, con il drone su Le Fornaci al tramonto. Solo lì si capisce che mare, bosco, alberi e cielo erano custoditi dentro lo stesso involucro, insieme ai quattro animali che accompagnano il percorso. Il parcheggio è quello che il pubblico trova sul posto: è cambiato lo sguardo con cui lo attraversiamo.',
    },
  ],

  breakdown: [
    {
      label: 'Girato dal vero',
      text: 'Tutte le inquadrature e i movimenti di macchina, i murales, la ripresa dal drone. Camera e drone: Fabio Zazzaretta.',
    },
    {
      label: 'Generato con AI',
      text: 'Le atmosfere di ogni piano: acqua, vegetazione, cielo e luce del tramonto.',
    },
    {
      label: 'After Effects e VFX tradizionali',
      text: 'Gli elementi animati a mano: il branco di pesci, lo scoiattolo che sale sull’albero, foglie e piume. Poi tracking, compositing, color e titoli.',
    },
  ],

  frames: [
    {
      chapter: 'Mare',
      time: 37,
      caption: 'Il pavimento diventa fondale: caustiche sul cemento e luce che arriva dall’alto. Il pesce resta pittura.',
      before: `${IMG}/art-site-park-mare-prima.webp`,
      after: `${IMG}/art-site-park-mare-dopo.webp`,
    },
    {
      chapter: 'Attraversamento',
      time: 43,
      caption: 'I pesci nuotano nel corridoio, le alghe crescono dal pavimento davanti alla parete.',
      before: `${IMG}/art-site-park-attraversamento-prima.webp`,
      after: `${IMG}/art-site-park-attraversamento-dopo.webp`,
    },
    {
      chapter: 'Bosco',
      time: 76,
      caption: 'Il neon lascia il posto a una luce bassa che filtra tra le foglie e disegna il pavimento.',
      before: `${IMG}/art-site-park-bosco-prima.webp`,
      after: `${IMG}/art-site-park-bosco-dopo.webp`,
    },
    {
      chapter: 'Alberi',
      time: 104.5,
      caption: 'La luce del sottobosco sale fino al soffitto, ai piedi del murale crescono le piante.',
      before: `${IMG}/art-site-park-alberi-prima.webp`,
      after: `${IMG}/art-site-park-alberi-dopo.webp`,
    },
    {
      chapter: 'Cielo',
      time: 123.5,
      caption: 'Le nuvole scendono a terra e le piume cadono sul cemento.',
      before: `${IMG}/art-site-park-cielo-prima.webp`,
      after: `${IMG}/art-site-park-cielo-dopo.webp`,
    },
    {
      chapter: 'Involucro',
      time: 162,
      caption: 'Il cielo coperto diventa tramonto; tra i piani del parcheggio compaiono gli animali del percorso.',
      before: `${IMG}/art-site-park-involucro-prima.webp`,
      after: `${IMG}/art-site-park-involucro-dopo.webp`,
    },
  ] satisfies AspFrame[],

  tools: ['Higgsfield', 'Seedance 2.5', 'MiniMax H3', 'After Effects', 'Photoshop', 'Mocha', 'DaVinci Resolve', 'Rewake'],

  ogImage: `${IMG}/art-site-park-og.jpg`,

  confidentiality:
    'Anteprima riservata: il film non è ancora pubblico. Ti chiedo di non diffondere questo link.',
}
