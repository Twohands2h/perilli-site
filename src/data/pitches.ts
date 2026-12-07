// Pitch — progetti in sviluppo, nel mini-sito riservato Selected Work.
//   /selected-work/tempus-fugit     Tempus Fugit (corto d'animazione 3D)
//   /selected-work/io-sono-qui      Io Sono Qui (corto, costruito in loop)
// Noindex (meta + X-Robots-Tag in next.config.js), fuori da menu e sitemap,
// nessun link dalle pagine pubbliche. I PDF stanno in /public/pitch/.
//
// Per un nuovo invio basta cambiare `preparedFor` (o lasciarlo vuoto).

export type PitchSlug = 'tempus-fugit' | 'io-sono-qui'

/** Riga "Prepared for…" sotto i pulsanti. Vuota = non mostrata. */
export const preparedFor = {
  it: 'Preparato per Magnific Creative Hub · dicembre 2026',
  en: 'Prepared for Magnific Creative Hub · December 2026',
}

export const pitchHref = (locale: string, slug: PitchSlug) =>
  `${locale === 'en' ? '/en' : ''}/selected-work/${slug}`

type Still = { src: string; width: number; height: number }

type PitchMedia = {
  hero: Still
  og: string
  stills: Still[]
  pdf: { href: string; filename: string; size: string; pages: number }
}

export const pitchMedia: Record<PitchSlug, PitchMedia> = {
  'tempus-fugit': {
    hero: { src: '/images/films/tempus-fugit/tempus-fugit-hero.webp', width: 1594, height: 900 },
    og: '/images/films/tempus-fugit/tempus-fugit-og.jpg',
    stills: [
      { src: '/images/films/tempus-fugit/tempus-fugit-bottega.webp', width: 1600, height: 893 },
      { src: '/images/films/tempus-fugit/tempus-fugit-meccanismo.webp', width: 1600, height: 900 },
      { src: '/images/films/tempus-fugit/tempus-fugit-trentanni.webp', width: 1376, height: 768 },
    ],
    pdf: {
      href: '/pitch/Piero_Perilli_Tempus_Fugit_Pitch_EN.pdf',
      filename: 'Piero_Perilli_Tempus_Fugit_Pitch_EN.pdf',
      size: '3.9 MB',
      pages: 16,
    },
  },
  'io-sono-qui': {
    hero: { src: '/images/films/io-sono-qui/io-sono-qui-hero.webp', width: 1619, height: 971 },
    og: '/images/films/io-sono-qui/io-sono-qui-og.jpg',
    stills: [
      { src: '/images/films/io-sono-qui/io-sono-qui-villaggio.webp', width: 1000, height: 562 },
      { src: '/images/films/io-sono-qui/io-sono-qui-astronave.webp', width: 459, height: 259 },
      { src: '/images/films/io-sono-qui/io-sono-qui-pallone.webp', width: 1151, height: 378 },
    ],
    pdf: {
      href: '/pitch/Piero_Perilli_Io_Sono_Qui_Pitch_EN.pdf',
      filename: 'Piero_Perilli_Io_Sono_Qui_Pitch_EN.pdf',
      size: '3.4 MB',
      pages: 16,
    },
  },
}

export type PitchCopy = {
  title: string
  subtitle?: string
  byline: string
  format: string
  tagline: string
  idea: { label: string; lead: string; close?: string }
  synopsis: { label: string; paragraphs: string[] }
  stills: { label: string; alt: string[]; note: string }
  director: { label: string; lead: string; paragraphs: string[] }
}

/** Testi comuni alle due pagine. */
export type PitchUI = {
  eyebrow: string
  view: string
  download: string
  deckNote: string
  trilogy: {
    label: string
    title: string
    films: { slug: PitchSlug | 'stanza-247'; age: string; title: string; line: string; text: string }[]
    current: string
  }
  confidential: string
  contact: string
}

const uiEn: PitchUI = {
  eyebrow: 'Project in development · Confidential',
  view: 'View pitch deck',
  download: 'Download PDF',
  deckNote: 'pages',
  trilogy: {
    label: 'Three ages, one thread',
    title: 'The people we love.',
    films: [
      {
        slug: 'stanza-247',
        age: 'Adulthood',
        title: 'Stanza 247',
        line: 'Time lived.',
        text: 'A man fights his fears day and night, until he understands that the enemy is not the world: it is himself.',
      },
      {
        slug: 'io-sono-qui',
        age: 'Adolescence',
        title: 'Io Sono Qui',
        line: 'Time we wish we never had to leave.',
        text: 'A boy sets off towards adulthood and leaves everything he loves outside the ship.',
      },
      {
        slug: 'tempus-fugit',
        age: 'Old age',
        title: 'Tempus Fugit',
        line: 'Time we would live again.',
        text: 'An elderly watchmaker discovers how to turn back time and returns to the day he married the love of his life.',
      },
    ],
    current: 'This project',
  },
  confidential: 'Project in development — confidential material, shared for internal review only.',
  contact: 'Piero Perilli',
}

const uiIt: PitchUI = {
  eyebrow: 'Progetto in sviluppo · Riservato',
  view: 'Apri il pitch',
  download: 'Scarica il PDF',
  deckNote: 'pagine · in inglese',
  trilogy: {
    label: 'Tre età, un filo',
    title: 'Le persone che amiamo.',
    films: [
      {
        slug: 'stanza-247',
        age: 'Età adulta',
        title: 'Stanza 247',
        line: 'Il tempo vissuto.',
        text: 'Un uomo combatte giorno e notte le sue paure, finché capisce che il nemico non è il mondo: è lui stesso.',
      },
      {
        slug: 'io-sono-qui',
        age: 'Adolescenza',
        title: 'Io Sono Qui',
        line: 'Il tempo che non vorremmo mai lasciare.',
        text: 'Un ragazzo parte verso l’età adulta e lascia fuori dalla navicella tutto ciò che ama.',
      },
      {
        slug: 'tempus-fugit',
        age: 'Vecchiaia',
        title: 'Tempus Fugit',
        line: 'Il tempo che rivivremmo.',
        text: 'Un vecchio orologiaio scopre come far tornare indietro il tempo e torna al giorno in cui ha sposato l’amore della sua vita.',
      },
    ],
    current: 'Questo progetto',
  },
  confidential: 'Progetto in sviluppo — materiale riservato, condiviso solo per valutazione interna.',
  contact: 'Piero Perilli',
}

export const getPitchUI = (locale: string): PitchUI => (locale === 'en' ? uiEn : uiIt)

const copy: Record<PitchSlug, { it: PitchCopy; en: PitchCopy }> = {
  'tempus-fugit': {
    en: {
      title: 'Tempus Fugit',
      byline: 'A film by Piero Perilli',
      format: '3D animated short film · approx. 5 minutes · no dialogue',
      tagline: 'He spent his life repairing other people’s time. One day he discovers he can turn back his own.',
      idea: {
        label: 'The idea',
        lead: 'An elderly watchmaker discovers he can turn back time. Of all the days of his life, he chooses just one: the day he married the woman he loves.',
        close: 'A love story told through time.',
      },
      synopsis: {
        label: 'Synopsis',
        paragraphs: [
          'The mid-1980s. Every morning Geremia opens his watch shop, still frozen in the 1970s, and winds the great pendulum clock: every clock in the shop beats as one.',
          'At his workbench, loupe in his eye, he enters the mechanism as he always has: the workshop disappears, the gears become giants, and he moves among them until he finds the broken part.',
          'With the watch repaired, he turns the hands back to set the time. This time, time turns back for him too. His eyes go to their wedding photo. He already knows where he wants to go.',
        ],
      },
      stills: {
        label: 'Development visuals',
        alt: [
          'Geremia at his workbench, repairing a watch under the brass lamp',
          'Geremia weightless among giant gears inside the mechanism',
          'Geremia at thirty, at the same workbench',
        ],
        note: 'Development concepts, not final frames.',
      },
      director: {
        label: 'Director’s note',
        lead: 'Free to choose any moment of his existence, he chooses to begin again the life he has already lived.',
        paragraphs: [
          'My father was a watchmaker. For a time in my life, so was I. When you repair a watch, with parts so small you need a loupe, you enter another world. That feeling gave birth to the film’s central image: a watchmaker suspended in a galaxy of gears.',
          'At seventy-five, Geremia is a happy man. He does not want to go back because his life was unhappy, but because it is a life worth living again.',
        ],
      },
    },
    it: {
      title: 'Tempus Fugit',
      byline: 'Un film di Piero Perilli',
      format: 'Cortometraggio d’animazione 3D · circa 5 minuti · senza dialoghi',
      tagline: 'Ha passato la vita a riparare il tempo degli altri. Un giorno scopre di poter riportare indietro il proprio.',
      idea: {
        label: 'L’idea',
        lead: 'Un vecchio orologiaio scopre di poter riportare indietro il tempo. Di tutti i giorni della sua vita ne sceglie uno solo: quello in cui ha sposato la donna che ama.',
        close: 'Una storia d’amore raccontata attraverso il tempo.',
      },
      synopsis: {
        label: 'Sinossi',
        paragraphs: [
          'Metà anni Ottanta. Ogni mattina Geremia apre la sua orologeria, rimasta ferma agli anni Settanta, e carica il grande orologio a pendolo: tutti gli orologi del negozio battono all’unisono.',
          'Al banco, con il monocolo, entra nel meccanismo come ha sempre fatto: la bottega scompare, gli ingranaggi diventano giganti e lui si muove tra loro finché trova il pezzo rotto.',
          'Riparato l’orologio, gira le lancette all’indietro per rimetterlo all’ora. Questa volta il tempo torna indietro anche per lui. Lo sguardo va alla foto del loro matrimonio. Sa già dove vuole andare.',
        ],
      },
      stills: {
        label: 'Immagini di sviluppo',
        alt: [
          'Geremia al banco, ripara un orologio sotto la lampada di ottone',
          'Geremia sospeso tra ingranaggi giganti dentro il meccanismo',
          'Geremia a trent’anni, allo stesso banco',
        ],
        note: 'Concept di sviluppo, non fotogrammi definitivi.',
      },
      director: {
        label: 'Nota di regia',
        lead: 'Libero di scegliere qualsiasi momento della sua esistenza, sceglie di ricominciare la vita che ha già vissuto.',
        paragraphs: [
          'Mio padre era orologiaio. Per un periodo della mia vita lo sono stato anch’io. Quando ripari un orologio, con pezzi così piccoli da servire il monocolo, entri in un altro mondo. Da quella sensazione è nata l’immagine centrale del film: un orologiaio sospeso in una galassia di ingranaggi.',
          'A settantacinque anni Geremia è un uomo felice. Non vuole tornare indietro perché la sua vita è stata infelice, ma perché è una vita che vale la pena rivivere.',
        ],
      },
    },
  },
  'io-sono-qui': {
    en: {
      title: 'Io Sono Qui',
      subtitle: 'I am here',
      byline: 'A film by Piero Perilli',
      format: 'Short film · under 7 minutes · built to loop · 1.66:1',
      tagline: 'Some afternoons last forever. Part of us never leaves them.',
      idea: {
        label: 'The idea',
        lead: 'On an endless summer afternoon, a twelve-year-old boy climbs into a black craft and leaves. Down in the clearing, the same boy is still there. At his feet, spelled out in stones, a message to himself: I am here.',
        close: 'A film about the end of childhood, and what remains.',
      },
      synopsis: {
        label: 'Synopsis',
        paragraphs: [
          'Lori, twelve, and his little dog chase a battered football across a meadow above a village in Abruzzo. The bell tower strikes four. The afternoon never ends.',
          'Lying in the grass, Lori sees something fall from the sky: a black pyramid, buried in the earth. He goes in. The dog stays outside, barking. The craft wakes around him, and he flies.',
          'From above, Lori is small in the landscape, waving at the craft as it leaves, surrounded by words made of stones: IO SONO QUI. He smiles, kicks the ball, and everything starts again.',
        ],
      },
      stills: {
        label: 'Development visuals',
        alt: [
          'Lori sitting on a stone wall above the village, the dog in the meadow',
          'Lori inside the dark craft',
          'The battered football in the grass, first and last frame of the film',
        ],
        note: 'Development frames, not final frames.',
      },
      director: {
        label: 'Director’s note',
        lead: 'The boy who flies away and the boy who stays are the same person. One leaves for adult life, the other stays in that endless afternoon.',
        paragraphs: [
          'I spent every summer of my childhood in Montebello di Bertona, in the hills of Abruzzo, in afternoons that lasted as long as we wanted.',
          'Then a moment comes when the games end and time changes. He is growing up, and the child he was keeps telling him: I am here.',
        ],
      },
    },
    it: {
      title: 'Io Sono Qui',
      byline: 'Un film di Piero Perilli',
      format: 'Cortometraggio · meno di 7 minuti · costruito in loop · 1.66:1',
      tagline: 'Ci sono pomeriggi che durano per sempre. Una parte di noi non li lascia mai.',
      idea: {
        label: 'L’idea',
        lead: 'In un pomeriggio d’estate senza fine, un ragazzo di dodici anni sale su una navicella nera e parte. Giù nella radura, lo stesso ragazzo è ancora lì. Ai suoi piedi, scritto con i sassi, un messaggio a se stesso: io sono qui.',
        close: 'Un film sulla fine dell’infanzia, e su quello che resta.',
      },
      synopsis: {
        label: 'Sinossi',
        paragraphs: [
          'Lori, dodici anni, e il suo cagnolino inseguono un pallone consumato su un prato sopra un paese d’Abruzzo. Il campanile batte le quattro. Il pomeriggio non finisce mai.',
          'Sdraiato nell’erba, Lori vede qualcosa cadere dal cielo: una piramide nera, conficcata nella terra. Entra. Il cane resta fuori, abbaia. La navicella si sveglia intorno a lui, e lui vola.',
          'Dall’alto, Lori è piccolo nel paesaggio e agita le braccia verso la navicella che se ne va, circondato da parole fatte di sassi: IO SONO QUI. Sorride, calcia il pallone, e tutto ricomincia.',
        ],
      },
      stills: {
        label: 'Immagini di sviluppo',
        alt: [
          'Lori seduto su un muretto sopra il paese, il cane nel prato',
          'Lori dentro la navicella buia',
          'Il pallone consumato nell’erba, primo e ultimo fotogramma del film',
        ],
        note: 'Fotogrammi di sviluppo, non definitivi.',
      },
      director: {
        label: 'Nota di regia',
        lead: 'Il ragazzo che vola via e il ragazzo che resta sono la stessa persona. Uno parte per la vita adulta, l’altro resta in quel pomeriggio senza fine.',
        paragraphs: [
          'Ho passato tutte le estati della mia infanzia a Montebello di Bertona, sulle colline d’Abruzzo, in pomeriggi che duravano quanto volevamo.',
          'Poi arriva un momento in cui i giochi finiscono e il tempo cambia. Lui cresce, e il bambino che era continua a dirgli: io sono qui.',
        ],
      },
    },
  },
}

export const getPitchCopy = (locale: string, slug: PitchSlug): PitchCopy =>
  locale === 'en' ? copy[slug].en : copy[slug].it
