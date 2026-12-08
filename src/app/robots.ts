import type { MetadataRoute } from 'next';

const BASE_URL = 'https://pieroperilli.com';

// Allow più specifici del Disallow: Google applica la regola
// con il percorso più lungo, quindi CSS/JS e immagini ottimizzate
// restano accessibili mentre il resto di /_next/ resta bloccato.
const PUBLIC_ALLOW = ['/', '/_next/static/', '/_next/image'];

// Aree tecniche e private, per tutti i crawler.
// Prefissi senza slash finale: coprono sia /crm sia /crm/...
const COMMON_DISALLOW = [
  '/api/',
  '/_next/',
  '/_vercel/',
  '/studio',
  '/crm',
  '/garanzia',
  '/grazie',
  '/en/thank-you',
];

// Pagine riservate (revisioni clienti, pagine dedicate, mini-sito Selected Work).
// Hanno già noindex per Google: NON vanno nel gruppo '*', altrimenti Googlebot
// non potrebbe leggere il noindex. Qui le escludiamo solo dai crawler AI.
// robots.txt non è una protezione: chi ha il link può comunque aprirle.
const AI_PRIVATE_DISALLOW = [
  ...COMMON_DISALLOW,
  '/review',
  '/en/review',
  '/luxvide',
  '/en/luxvide',
  '/asp',
  '/en/asp',
  '/selected-work',
  '/en/selected-work',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Tutti, compreso Googlebot (Search, AI Overview, AI Mode): invariato.
      {
        userAgent: '*',
        allow: PUBLIC_ALLOW,
        disallow: COMMON_DISALLOW,
      },
      // Crawler AI di ricerca/retrieval: sito pubblico sì, pagine riservate no.
      // ChatGPT-User e Claude-User (fetch avviati dall'utente) non sono citati: seguono '*'.
      {
        userAgent: ['OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot', 'Applebot'],
        allow: PUBLIC_ALLOW,
        disallow: AI_PRIVATE_DISALLOW,
      },
      // Gemini fuori da Search (grounding): sito pubblico sì, pagine riservate no.
      // Non tocca Google Search, AI Overview e AI Mode.
      {
        userAgent: 'Google-Extended',
        allow: PUBLIC_ALLOW,
        disallow: AI_PRIVATE_DISALLOW,
      },
      // Crawler dedicati solo al training: bloccati.
      {
        userAgent: ['GPTBot', 'ClaudeBot', 'Applebot-Extended'],
        disallow: '/',
      },
    ],
    host: BASE_URL,
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
