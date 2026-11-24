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

/**
 * Testi inglesi per il mini-sito Selected Work (/en/selected-work/art-site-park).
 * Stessa struttura dei testi italiani qui sopra; media, tempi e immagini restano in `asp`.
 * La pagina /asp resta solo in italiano.
 */
export const aspEn = {
  subtitle: 'The world within',
  client: 'Svicom · Le Fornaci, Turin',
  role: 'Idea, direction and execution',
  credits: [
    { role: 'Idea, direction, VFX, AI and post-production', name: 'Piero Perilli' },
    { role: 'Camera and drone', name: 'Fabio Zazzaretta' },
  ],
  lead: 'Don’t animate the murals: bring their world to life. A film shot entirely on location in the painted car park of Le Fornaci, where AI and traditional VFX transform the space around the artworks.',
  labelBefore: 'Footage',
  labelAfter: 'Film',
  chapters: [
    { title: 'Sea', note: 'The concrete begins to breathe' },
    { title: 'Crossing', note: 'We don’t look at the mural, we are inside it' },
    { title: 'Forest', note: 'The fox stays paint, the forest comes alive' },
    { title: 'Trees', note: 'The climb turns vertical' },
    { title: 'Sky', note: 'The film finally breathes' },
    { title: 'Shell', note: 'The world kept inside Le Fornaci' },
  ],
  sections: [
    {
      label: 'Starting point',
      text: 'The multi-storey car park at Le Fornaci, in Turin, has become a street-art route: five levels, from the sea to the forest, from the trees to the sky, up to the outer shell. The obvious way to film it was one painted wall after another.',
    },
    {
      label: 'The idea',
      text: 'When I go to an exhibition I don’t imagine the artwork moving: I find myself inside the artist’s world, completely. That is where the proposal I brought to Svicom came from. Not animating the murals, but bringing their world to life. The painted animals stay paint, recognisable and still in the poses the artists imagined; what moves is everything around them: light, water, leaves, air, sound. The film becomes a single climb, from the ground to the sky, where each level is born from the one before.',
    },
    {
      label: 'The making',
      text: 'I chose the film first, then we shot: every framing and every camera move, on the ground and with the drone, was already designed for the edit, tracking and post. The footage remains the reference for camera, perspective and architecture. On top of it I built the environment of each level: AI generated the atmospheres from style frames built on the real frames; where precise control was needed I switched to traditional methods, hand-animating in After Effects the school of fish, the squirrel climbing the tree, the leaves and the feathers. Tracking and compositing tied everything to the scene, and the grade in DaVinci Resolve kept the levels consistent. The transitions between levels, simple camera moves in the footage, became the thresholds between one world and the next.',
    },
    {
      label: 'The result',
      text: 'A three-minute film that climbs from the ground to the sky as a single journey and closes outside, with the drone over Le Fornaci at sunset. Only there do you realise that sea, forest, trees and sky were held inside the same shell, together with the four animals that accompany the route. The car park is the one visitors find on site: what has changed is the way we move through it.',
    },
  ],
  breakdown: [
    {
      label: 'Shot on location',
      text: 'Every framing and camera move, the murals, the drone footage. Camera and drone: Fabio Zazzaretta.',
    },
    {
      label: 'Generated with AI',
      text: 'The atmospheres of each level: water, vegetation, sky and sunset light.',
    },
    {
      label: 'After Effects and traditional VFX',
      text: 'The hand-animated elements: the school of fish, the squirrel climbing the tree, leaves and feathers. Then tracking, compositing, grading and titles.',
    },
  ],
  /** Didascalie dei frame, nello stesso ordine di `asp.frames`. */
  frameCaptions: [
    'The floor becomes the seabed: caustics on the concrete and light coming from above. The fish stays paint.',
    'Fish swim along the corridor, seaweed grows from the floor in front of the wall.',
    'The neon gives way to a low light that filters through the leaves and draws on the floor.',
    'The undergrowth light rises to the ceiling, plants grow at the foot of the mural.',
    'Clouds come down to the ground and feathers fall on the concrete.',
    'The overcast sky turns to sunset; the animals of the route appear between the levels of the car park.',
  ],
  confidentiality: 'Private preview: the film is not public yet. Please don’t share this link.',
}
