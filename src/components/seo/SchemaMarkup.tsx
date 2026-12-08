/**
 * Schema.org JSON-LD Markup Components
 *
 * PersonSchema + LocalBusinessSchema → layout.tsx (global, every page, localized IT/EN)
 * ProfilePageSchema → chi-sono/layout.tsx (Chi Sono / About only)
 * WebSiteSchema → page.tsx (homepage only)
 * ServiceSchema → service pages
 * VideoObjectSchema → portfolio projects with video
 * ArticleSchema → blog posts
 * BreadcrumbSchema → all pages except homepage
 * FAQSchema → service pages / FAQ-rich content
 * SpeakableSchema → voice assistants + AI answer engines
 */

// Shared entity IDs so Google can link Person ↔ Business as the same real-world entity
const PERSON_ID = 'https://pieroperilli.com/#person';
const BUSINESS_ID = 'https://pieroperilli.com/#business';
const PROFILE_IMAGE =
  'https://pieroperilli.com/images/piero-perilli-vfx-artist-artigiano-digitale-roma.jpg';

type SchemaLocale = 'it' | 'en' | string;

// ── PERSON ──────────────────────────────────────────────────
export function PersonSchema({ locale = 'it' }: { locale?: SchemaLocale }) {
  const isIt = locale !== 'en';
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Piero Perilli',
    givenName: 'Piero',
    familyName: 'Perilli',
    url: 'https://pieroperilli.com',
    image: PROFILE_IMAGE,
    jobTitle: isIt ? 'VFX Artist e Artigiano Digitale' : 'VFX Artist and Digital Artisan',
    description: isIt
      ? "VFX Artist con oltre 20 anni di esperienza in post-produzione per cinema, advertising e brand. Specializzato in VFX, motion graphics, animazione 3D, color grading e AI video production. Unisce la precisione artigianale dell'orologiaio all'integrazione di strumenti di intelligenza artificiale nel workflow professionale."
      : "VFX artist with over 20 years of post-production experience in film, advertising and brand content. Specialised in VFX, motion graphics, 3D animation, color grading and AI video production. Brings a watchmaker's precision to the integration of artificial intelligence tools into a professional workflow.",
    telephone: '+39-392-018-7759',
    email: 'info@pieroperilli.com',
    nationality: { '@type': 'Country', name: 'Italy' },
    knowsLanguage: ['it', 'en'],
    // Indirizzo completo solo sull'entità #business; qui solo la città di lavoro.
    workLocation: {
      '@type': 'Place',
      name: isIt ? 'Roma, Italia' : 'Rome, Italy',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Roma',
        addressRegion: 'Lazio',
        addressCountry: 'IT',
      },
    },
    hasOccupation: {
      '@type': 'Occupation',
      name: isIt ? 'VFX Artist e Motion Graphics Designer' : 'VFX Artist and Motion Graphics Designer',
      occupationalCategory: '27-1014.00', // ONET: Multimedia Artists and Animators
    },
    knowsAbout: isIt
      ? [
          'Visual Effects (VFX)',
          'VFX compositing',
          'Green screen e chroma keying',
          'Motion Graphics',
          'Animazione 3D',
          'Character animation',
          'Color Grading',
          'DaVinci Resolve',
          'After Effects',
          '3ds Max',
          'ZBrush',
          'Unreal Engine',
          'Character Creator',
          'tyFlow',
          'AI Video Production',
          'Runway',
          'Google Veo',
          'Kling AI',
          'Higgsfield',
          'Post-produzione cinematografica',
          'Post-produzione advertising',
          'Set extension',
          'Motion tracking',
          'Simulazioni particellari',
        ]
      : [
          'Visual Effects (VFX)',
          'VFX Compositing',
          'Green Screen and Chroma Keying',
          'Motion Graphics',
          '3D Animation',
          'Character Animation',
          'Color Grading',
          'DaVinci Resolve',
          'After Effects',
          '3ds Max',
          'ZBrush',
          'Unreal Engine',
          'Character Creator',
          'tyFlow',
          'AI Video Production',
          'Runway',
          'Google Veo',
          'Kling AI',
          'Higgsfield',
          'Film Post-Production',
          'Advertising Post-Production',
          'Set Extension',
          'Motion Tracking',
          'Particle Simulations',
        ],
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        name: 'DaVinci Resolve Certified — Color Correction',
        credentialCategory: 'certification',
      },
      {
        '@type': 'EducationalOccupationalCredential',
        name: 'DaVinci Resolve Certified — Fusion',
        credentialCategory: 'certification',
      },
    ],
    workExample: [
      {
        '@type': 'Movie',
        name: 'I Am Curious Johnny',
        image:
          'https://m.media-amazon.com/images/M/MV5BNzk4YmFhM2QtYjQ1Ny00ZjQ5LWFlZTAtZGNmM2JiZWRkNGMzXkEyXkFqcGc@._V1_.jpg',
        dateCreated: '2025',
        director: { '@type': 'Person', name: 'Julien Temple' },
        sameAs: 'https://www.imdb.com/title/tt35450650/',
      },
      {
        '@type': 'Movie',
        name: 'Floverr',
        image:
          'https://m.media-amazon.com/images/M/MV5BZWExMzJkZmUtYWI1Ni00ZjBmLWEwNDQtOTViYjI2ZTI1ODI5XkEyXkFqcGc@._V1_UY580_CR149,0,392,580_.jpg',
        dateCreated: '2026',
        director: { '@type': 'Person', name: 'Anita Udeep' },
        sameAs: 'https://www.imdb.com/title/tt36724898/',
      },
      {
        '@type': 'Movie',
        name: 'Non Tutto È Perduto',
        image:
          'https://m.media-amazon.com/images/M/MV5BOWI0NTE3ZTMtYWEzMS00YzZlLTg4YmItN2Y5NDM5OTdiZmUxXkEyXkFqcGc@._V1_UY580_CR9,0,392,580_.jpg',
        dateCreated: '2023',
        director: { '@type': 'Person', name: 'Francesco Bellomo' },
        sameAs: 'https://www.imdb.com/title/tt31173315/',
      },
      {
        '@type': 'Movie',
        name: 'A mamma non piace',
        image:
          'https://m.media-amazon.com/images/M/MV5BMTJkNjg3MWMtOTA0MS00MWQ3LWE4YmMtZWJmZjk4NzI2ZWQ2XkEyXkFqcGc@._V1_UY580_CR7,0,392,580_.jpg',
        dateCreated: '2025',
        director: { '@type': 'Person', name: 'Gianni Leacche' },
        sameAs: 'https://www.imdb.com/title/tt38095764/',
      },
      {
        '@type': 'TVSeries',
        name: 'Radio Caterina',
        image:
          'https://m.media-amazon.com/images/M/MV5BYzdhNzI4MmQtNWVhNy00MDEwLWE0OTQtZjAyZWMxOTUzZmNiXkEyXkFqcGc@._V1_UY580_CR7,0,392,580_.jpg',
        dateCreated: '2023',
        director: { '@type': 'Person', name: 'David Orlandelli' },
        sameAs: 'https://www.imdb.com/title/tt29257837/',
      },
      {
        '@type': 'Movie',
        name: 'Along Came Ruby',
        image:
          'https://m.media-amazon.com/images/M/MV5BODNmZDExMTItYTBjOC00OWFkLTk1MTEtOWU0MmI0YWI3MjA3XkEyXkFqcGc@._V1_UX392_CR0,0,392,580_.jpg',
        dateCreated: '2024',
        director: { '@type': 'Person', name: 'Riccardo Suriano' },
        sameAs: 'https://www.imdb.com/title/tt28106482/',
      },
      {
        '@type': 'Movie',
        name: 'Isole',
        image:
          'https://m.media-amazon.com/images/M/MV5BODkzODcyMTctMGVkYS00YmE2LWFmM2MtNjZiNmY2OWJhNDBiXkEyXkFqcGc@._V1_UY580_CR179,0,392,580_.jpg',
        dateCreated: '2016',
        director: { '@type': 'Person', name: 'Valerio de Berardinis' },
        sameAs: 'https://www.imdb.com/it/title/tt5429970/',
      },
      {
        '@type': 'Movie',
        name: 'Frangiamore',
        image:
          'https://m.media-amazon.com/images/M/MV5BNjMxNWE3ZTktOWY3Mi00YjJiLWJiYmUtNmU4YzMzOGZlMTE4XkEyXkFqcGc@._V1_UY580_CR319,0,392,580_.jpg',
        dateCreated: '2020',
        director: { '@type': 'Person', name: 'Sylvio Giardina' },
        sameAs: 'https://www.imdb.com/it/title/tt13472468/',
      },
    ],
    sameAs: [
      'https://www.imdb.com/it/name/nm3859505/',
      'https://www.linkedin.com/in/piero-perilli-26b26658/',
      'https://www.instagram.com/pieroperilli/',
      'https://www.behance.net/pieroperilli',
      'https://www.rlfcindustry.it/en/public/crew_profiles/piero-perilli',
    ],
    // #business = attività professionale Piero Perilli (non MM Productions)
    worksFor: { '@id': BUSINESS_ID },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ── LOCAL BUSINESS ──────────────────────────────────────────
// Allineato alla scheda Google Business Profile pubblica "Piero Perilli".
// Niente geo (non abbiamo coordinate verificate della sede) e niente priceRange.
// sameAs volutamente assente: IMDb / LinkedIn / Instagram / Behance descrivono la Person.
export function LocalBusinessSchema({ locale = 'it' }: { locale?: SchemaLocale }) {
  const isIt = locale !== 'en';
  const base = 'https://pieroperilli.com';
  const servicePath = (it: string, en: string) => (isIt ? `${base}${it}` : `${base}/en${en}`);

  const services = [
    {
      name: 'Visual Effects (VFX)',
      description: isIt
        ? 'Compositing, green screen, set extension, motion tracking, effetti particellari e clean-up per cinema, advertising e digital content.'
        : 'Compositing, green screen, set extension, motion tracking, particle effects and clean-up for film, advertising and digital content.',
      url: servicePath('/vfx', '/vfx'),
    },
    {
      name: 'Motion Graphics',
      description: isIt
        ? 'Animazioni grafiche, infografiche animate, titoli, loghi animati ed elementi UI per brand, campagne e contenuti digitali.'
        : 'Graphic animation, animated infographics, titles, animated logos and UI elements for brands, campaigns and digital content.',
      url: servicePath('/motion-graphics', '/motion-graphics'),
    },
    {
      name: isIt ? 'Animazione 3D' : '3D Animation',
      description: isIt
        ? 'Modellazione, texturing, lighting, rendering e animazione 3D di prodotti, personaggi e ambienti per cinema, pubblicità e presentazione aziendale.'
        : '3D modelling, texturing, lighting, rendering and animation of products, characters and environments for film, advertising and corporate presentations.',
      url: servicePath('/animazione-3d', '/3d-animation'),
    },
    {
      name: isIt ? 'Post Produzione Video' : 'Video Post-Production',
      description: isIt
        ? 'Montaggio, color grading e finishing professionale in DaVinci Resolve per cinema, TV e digital. Workflow integrato con VFX e motion graphics.'
        : 'Editing, color grading and professional finishing in DaVinci Resolve for film, TV and digital. Integrated workflow with VFX and motion graphics.',
      url: servicePath('/post-produzione', '/post-production'),
    },
    {
      name: 'AI Video Production',
      description: isIt
        ? 'Generazione video con AI (Runway, Google Veo, Kling, Higgsfield) integrata nel workflow professionale di post-produzione. Strumenti potenziati da oltre 20 anni di esperienza visiva.'
        : 'AI video generation (Runway, Google Veo, Kling, Higgsfield) integrated into a professional post-production workflow, guided by over 20 years of visual experience.',
      url: servicePath('/ai-video', '/ai-video'),
    },
  ];

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': BUSINESS_ID,
    name: 'Piero Perilli',
    alternateName: isIt
      ? 'Piero Perilli — VFX Artist e Artigiano Digitale'
      : 'Piero Perilli — VFX Artist and Digital Artisan',
    url: base,
    image: PROFILE_IMAGE,
    logo: 'https://pieroperilli.com/images/logo-white.png',
    description: isIt
      ? 'Attività professionale di Piero Perilli, VFX artist e specialista di post-produzione a Roma con oltre 20 anni di esperienza. VFX e compositing, motion graphics, animazione 3D, color grading, montaggio e AI video production per cinema, advertising e brand.'
      : 'The professional practice of Piero Perilli, a Rome-based VFX artist and post-production specialist with over 20 years of experience. VFX and compositing, motion graphics, 3D animation, color grading, editing and AI video production for film, advertising and brands.',
    telephone: '+39-392-018-7759',
    email: 'info@pieroperilli.com',
    vatID: 'IT10343871009',
    founder: { '@id': PERSON_ID },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Via di Boccea, 315a',
      postalCode: '00167',
      addressLocality: 'Roma',
      addressRegion: 'RM',
      addressCountry: 'IT',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: '+39-392-018-7759',
      email: 'info@pieroperilli.com',
      availableLanguage: ['Italian', 'English'],
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'https://schema.org/Monday',
          'https://schema.org/Tuesday',
          'https://schema.org/Wednesday',
          'https://schema.org/Thursday',
          'https://schema.org/Friday',
        ],
        opens: '09:30',
        closes: '18:30',
      },
    ],
    areaServed: [
      { '@type': 'Country', name: 'Italy' },
      { '@type': 'Place', name: isIt ? 'Europa' : 'Europe' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: isIt ? 'Servizi di Post-Produzione Video' : 'Video Post-Production Services',
      itemListElement: services.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.name,
          serviceType: service.name,
          description: service.description,
          url: service.url,
          provider: { '@id': BUSINESS_ID },
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ── SERVICE ─────────────────────────────────────────────────
interface ServiceSchemaProps {
  name: string;
  description: string;
  url: string;
  image?: string;
}

export function ServiceSchema({ name, description, url, image }: ServiceSchemaProps) {
  // Le pagine EN passano url con prefisso /en/
  const isEn = url.startsWith('/en/');
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: `https://pieroperilli.com${url}`,
    provider: { '@id': BUSINESS_ID },
    areaServed: [
      { '@type': 'Country', name: 'Italy' },
      { '@type': 'Place', name: isEn ? 'Europe' : 'Europa' },
    ],
    ...(image && { image }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ── VIDEO OBJECT ────────────────────────────────────────────
interface VideoObjectSchemaProps {
  name: string;
  description: string;
  thumbnailUrl: string;
  uploadDate: string;
  duration?: string;
  contentUrl?: string;
  embedUrl?: string;
}

// Google richiede uploadDate in formato ISO 8601 completo (YYYY-MM-DD).
// I dati portfolio hanno solo l'anno ('2024'): lo portiamo a '2024-01-01'.
// Una data già completa viene lasciata invariata.
function toIsoDate(value: string): string {
  const v = (value || '').trim();
  if (/^\d{4}$/.test(v)) return `${v}-01-01`;
  if (/^\d{4}-\d{2}$/.test(v)) return `${v}-01`;
  return v;
}

export function VideoObjectSchema({
  name,
  description,
  thumbnailUrl,
  uploadDate,
  duration,
  contentUrl,
  embedUrl,
}: VideoObjectSchemaProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name,
    description,
    thumbnailUrl,
    uploadDate: toIsoDate(uploadDate),
    ...(duration && { duration }),
    ...(contentUrl && { contentUrl }),
    ...(embedUrl && { embedUrl }),
    author: { '@id': PERSON_ID },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ── ARTICLE ─────────────────────────────────────────────────
interface ArticleSchemaProps {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
  keywords?: string[];
}

export function ArticleSchema({
  headline,
  description,
  url,
  datePublished,
  dateModified,
  image,
  keywords,
}: ArticleSchemaProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    url: `https://pieroperilli.com${url}`,
    datePublished,
    ...(dateModified && { dateModified }),
    ...(image && { image }),
    ...(keywords && { keywords: keywords.join(', ') }),
    author: { '@id': PERSON_ID },
    publisher: { '@id': BUSINESS_ID },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://pieroperilli.com${url}`,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ── FAQ PAGE (AI/LLM discoverability) ──────────────────────
interface FAQItem {
  question: string;
  answer: string;
}

export function FAQSchema({ faqs }: { faqs: FAQItem[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ── SPEAKABLE (voice assistants + AI answer engines) ───────
export function SpeakableSchema({
  url,
  cssSelectors = ['h1', '.speakable'],
}: {
  url: string;
  cssSelectors?: string[];
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: cssSelectors,
    },
    url: `https://pieroperilli.com${url}`,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ── BREADCRUMB ─────────────────────────────────────────────
interface BreadcrumbItem {
  name: string;
  url: string;
}

export function BreadcrumbSchema({ items }: { items: BreadcrumbItem[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `https://pieroperilli.com${item.url}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ── PROFILE PAGE (Chi Sono / About only) ───────────────────
// Riferisce la Person globale tramite @id: nessuna seconda Person completa.
export function ProfilePageSchema({ locale = 'it' }: { locale?: SchemaLocale }) {
  const isIt = locale !== 'en';
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: isIt ? 'https://pieroperilli.com/chi-sono' : 'https://pieroperilli.com/en/about',
    name: isIt
      ? 'Chi è Piero Perilli | Artigiano Digitale e VFX Artist Roma'
      : 'About Piero Perilli | Digital Artisan & VFX Artist Rome',
    description: isIt
      ? 'Da orologiaio a VFX artist: 20+ anni di post-produzione professionale a Roma. Effetti visivi, color grading e motion graphics per cinema e advertising.'
      : 'From watchmaker to VFX artist: 20+ years of professional post-production in Rome. Visual effects, color grading and motion graphics for film and ads.',
    inLanguage: isIt ? 'it' : 'en',
    mainEntity: {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: 'Piero Perilli',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
