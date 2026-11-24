// Selected Work — mini-sito riservato per candidature (Magnific Creative Hub e simili).
//   /selected-work                     pagina madre: tre lavori, metodo, background, contatti
//   /selected-work/stanza-247          Stanza 247 (film, note di regia, metodo, fotogrammi)
//   /selected-work/art-site-park       ART SITE PARK (film, confronto girato/film, frame)
//   /selected-work/amaro-del-capo      Vecchio Amaro del Capo (spot, breakdown, processo)
// Tutte noindex, fuori da menu e sitemap. IT/EN; per Magnific si manda /en/selected-work.
//
// Media e testi lunghi arrivano dai dati dei singoli progetti (stanza247.ts,
// artSitePark.ts, projects.ts, reviews.ts): qui solo i testi del mini-sito.

export type SWSlug = 'stanza-247' | 'art-site-park' | 'amaro-del-capo'

export const swBase = (locale: string) => (locale === 'en' ? '/en/selected-work' : '/selected-work')
export const swHref = (locale: string, slug?: SWSlug) => `${swBase(locale)}${slug ? `/${slug}` : ''}`

/** Miniature (stessa proporzione 16:9 per tutte) usate nella barra in fondo alle pagine. */
export const swThumbs: Record<SWSlug, string> = {
  'stanza-247': '/images/films/stanza-247/stanza-247-still-00.webp',
  'art-site-park': '/images/portfolio/art-site-park/art-site-park-involucro-dopo.webp',
  'amaro-del-capo': '/images/portfolio/vecchio-amaro-del-capo-spot-bottiglia-ghiacciata-poster.webp',
}

type WorkCopy = {
  slug: SWSlug
  title: string
  label: string
  role: string
  text: string
  pull?: string
  watch: string
  more: string
}

type SWCopy = {
  meta: { title: string; description: string }
  eyebrow: string
  name: string
  roleLine: string
  statement: string[]
  intro: string
  works: WorkCopy[]
  method: { label: string; text: string }
  rewake: { label: string; text: string; link: string; imageAlt: string }
  background: { label: string; text: string }
  contact: { label: string; text: string; call: string }
  foot: string
  nav: { back: string; selected: string; current: string; trailer: string; close: string; filmPage: string }
}

const it: SWCopy = {
  meta: {
    title: 'Piero Perilli — Selected Work',
    description: 'Tre lavori: Stanza 247, ART SITE PARK, Vecchio Amaro del Capo. VFX, AI generativa e post-produzione.',
  },
  eyebrow: 'Lavori selezionati · visione riservata',
  name: 'Piero Perilli',
  roleLine: 'VFX Artist · AI Filmmaking',
  statement: [
    'Dirigo il lavoro generativo come un film: attraverso fotografia, continuità, montaggio, VFX e finishing.',
    'Il modello è parte del processo. Il lavoro resta regia.',
  ],
  intro: 'Tre lavori, tre parti diverse dello stesso mestiere.',
  works: [
    {
      slug: 'stanza-247',
      title: 'Stanza 247',
      label: 'Cortometraggio narrativo in AI · 2026 · 7′39″',
      role: 'Scritto e diretto',
      text: 'Un uomo solo, una stanza di motel, una notte. Un corto psicologico costruito su personaggio, spazio, luce e continuità da un’inquadratura all’altra, diretto partendo da sceneggiatura e shot list.',
      watch: 'Guarda il film',
      more: 'Il progetto',
    },
    {
      slug: 'art-site-park',
      title: 'ART SITE PARK — Il mondo dentro',
      label: 'Girato dal vero · AI generativa · VFX · 2026 · 3′07″',
      role: 'Idea, regia e realizzazione · per Svicom · Le Fornaci',
      text: 'Riprese dal vero trasformate con AI generativa e VFX tradizionali, mantenendo camera, prospettiva e architettura originali.',
      pull: 'La trasformazione cambia il mondo, non l’inquadratura.',
      watch: 'Guarda il film',
      more: 'Prima e dopo',
    },
    {
      slug: 'amaro-del-capo',
      title: 'Vecchio Amaro del Capo',
      label: 'Spot ibrido AI / VFX · 2026 · Rai e Mediaset',
      role: 'VFX Artist · regia di Marco De Aguilar, DOGODOT a vision by Daitona',
      text: 'Uno spot per la TV che unisce riprese dal vero, generativo, compositing e VFX tradizionali dentro una pipeline di finishing professionale. Diciotto shot in dodici giorni, decidendo inquadratura per inquadratura cosa generare e cosa tenere sotto controllo tradizionale.',
      watch: 'Guarda lo spot',
      more: 'Il breakdown',
    },
  ],
  method: {
    label: 'Metodo',
    text: 'Ogni lavoro parte da dove parte un film: una sceneggiatura o un piano di ripresa, le reference, le regole di continuità. La generazione viene dopo, un’inquadratura alla volta, verificata contro quello che era stato deciso. Poi montaggio, compositing, color e suono: il finishing di un film, non di una sequenza di clip.',
  },
  rewake: {
    label: 'Memoria di produzione — Rewake',
    text: 'Ho costruito il mio sistema di produzione per tenere collegati scene, inquadrature, reference, prompt, take e decisioni approvate lungo tutta la lavorazione.',
    link: 'rewake.studio',
    imageAlt: 'Workspace di Rewake: storyboard, reference del personaggio, prompt e output video collegati',
  },
  background: {
    label: 'Background',
    text: 'Oltre vent’anni di post-produzione, montaggio e VFX per cinema, TV e pubblicità, con clienti come Gucci, RaiPlay, History Channel e Save the Children, e un cortometraggio selezionato a Cannes. Base a Roma.',
  },
  contact: {
    label: 'Contatti',
    text: 'Per una call, uno screener o materiale aggiuntivo.',
    call: 'Prenota una call',
  },
  foot: 'Pagina non indicizzata. Materiale selezionato per visione professionale.',
  nav: {
    back: 'Selected Work',
    selected: 'Selected Work',
    current: 'Stai guardando',
    trailer: 'Trailer',
    close: 'Chiudi',
    filmPage: 'Pagina pubblica del film',
  },
}

const en: SWCopy = {
  meta: {
    title: 'Piero Perilli — Selected Work',
    description: 'Three works: Stanza 247, ART SITE PARK, Vecchio Amaro del Capo. VFX, generative AI and post-production.',
  },
  eyebrow: 'Selected work · for professional viewing',
  name: 'Piero Perilli',
  roleLine: 'VFX Artist · AI Filmmaking',
  statement: [
    'I direct generative work as film: through cinematography, continuity, editing, VFX and finishing.',
    'The model is part of the process. The work is still direction.',
  ],
  intro: 'Three works, three different parts of the same craft.',
  works: [
    {
      slug: 'stanza-247',
      title: 'Stanza 247',
      label: 'AI narrative short · 2026 · 7′39″',
      role: 'Written and directed',
      text: 'One man, one motel room, one night. A psychological short built around character, space, light and shot-to-shot continuity, directed from a screenplay and a shot list.',
      watch: 'Watch film',
      more: 'View project',
    },
    {
      slug: 'art-site-park',
      title: 'ART SITE PARK — The world within',
      label: 'Live action · generative AI · VFX · 2026 · 3′07″',
      role: 'Idea, direction and execution · for Svicom · Le Fornaci',
      text: 'Live-action cinematography transformed through generative AI and traditional VFX, while preserving the original camera, perspective and architecture.',
      pull: 'The transformation changes the world, not the shot.',
      watch: 'Watch film',
      more: 'View before / after',
    },
    {
      slug: 'amaro-del-capo',
      title: 'Vecchio Amaro del Capo',
      label: 'Hybrid AI / VFX commercial · 2026 · Italian TV',
      role: 'VFX Artist · directed by Marco De Aguilar, DOGODOT a vision by Daitona',
      text: 'A broadcast commercial combining live action, generative work, compositing and traditional VFX inside a professional finishing pipeline. Eighteen shots in twelve days, deciding shot by shot what to generate and what to keep under traditional control.',
      watch: 'Watch commercial',
      more: 'View breakdown',
    },
  ],
  method: {
    label: 'Method',
    text: 'Every piece starts where a film starts: a screenplay or a shooting plan, references, continuity rules. Generation comes after, one shot at a time, checked against what was decided. Then editing, compositing, grade and sound: the finishing of a film, not of a string of clips.',
  },
  rewake: {
    label: 'Production memory — Rewake',
    text: 'I built my own production system to keep scenes, shots, references, prompts, takes and approved decisions connected across long-form AI work.',
    link: 'rewake.studio',
    imageAlt: 'Rewake workspace: storyboard, character reference, prompt and video output connected',
  },
  background: {
    label: 'Background',
    text: 'More than twenty years in post-production, editing and VFX for film, TV and advertising, for clients such as Gucci, RaiPlay, History Channel and Save the Children, and a short film selected at Cannes. Based in Rome.',
  },
  contact: {
    label: 'Contact',
    text: 'For a call, a screener or additional material.',
    call: 'Book a call',
  },
  foot: 'Non-indexed page. Selected material for professional viewing.',
  nav: {
    back: 'Selected Work',
    selected: 'Selected Work',
    current: 'Now viewing',
    trailer: 'Trailer',
    close: 'Close',
    filmPage: 'Public film page',
  },
}

export const getSWCopy = (locale: string): SWCopy => (locale === 'en' ? en : it)

/** Metadati comuni alle pagine del mini-sito: fuori dall'indice, niente hreflang ereditati. */
export const swRobots = {
  index: false,
  follow: false,
  nocache: true,
  googleBot: { index: false, follow: false },
} as const
