const withNextIntl = require('next-intl/plugin')('./src/i18n.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.mux.com',
      },
      {
        protocol: 'https',
        hostname: '**.vimeocdn.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
  async headers() {
    return [
      // Pagine di revisione clienti: fuori dagli indici anche a livello HTTP,
      // e nessun Referer verso siti terzi (il link contiene il token d'accesso).
      {
        source: '/review/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive, noimageindex' },
          { key: 'Referrer-Policy', value: 'same-origin' },
        ],
      },
      // Case study in anteprima riservata (film non ancora pubblico): fuori dagli indici.
      {
        source: '/asp',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive, noimageindex' }],
      },
      {
        source: '/images/portfolio/art-site-park/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, noimageindex' }],
      },
      // Mini-sito Selected Work e pitch dei progetti in sviluppo: fuori dagli indici
      // anche a livello HTTP (i PDF non hanno meta tag, serve l'header).
      {
        source: '/selected-work/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive, noimageindex' }],
      },
      {
        source: '/en/selected-work/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive, noimageindex' }],
      },
      {
        source: '/pitch/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' }],
      },
      {
        source: '/images/films/tempus-fugit/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, noimageindex' }],
      },
      {
        source: '/images/films/io-sono-qui/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, noimageindex' }],
      },
    ];
  },
  async redirects() {
    return [
      // === Pagine proposta clienti ===
      // Link breve per il cliente → pagina di revisione (temporaneo: si può ripuntare alla v2)
      { source: '/artsitepark', destination: '/review/art-site-park-phd8du', permanent: false },
      { source: '/artsitepark/', destination: '/review/art-site-park-phd8du', permanent: false },
      { source: '/evolve', destination: '/review/leggende-del-biscione-o397b9', permanent: false },
      { source: '/evolve/', destination: '/review/leggende-del-biscione-o397b9', permanent: false },
      { source: '/garanzia', destination: '/garanzia/index.html', permanent: false },
      { source: '/garanzia/ads', destination: '/garanzia/ads/index.html', permanent: false },
      { source: '/garanzia/spot2', destination: '/garanzia/spot2/index.html', permanent: false },
      { source: '/garanzia/spot3', destination: '/garanzia/spot3/index.html', permanent: false },
      // === Redirect 301 da vecchie pagine WordPress / Adobe Portfolio ===

      // Pagine servizio
      { source: '/animazione', destination: '/animazione-3d', permanent: true },
      { source: '/animazione/', destination: '/animazione-3d', permanent: true },
      { source: '/dit', destination: '/', permanent: true },
      { source: '/dit/', destination: '/', permanent: true },
      { source: '/dit-fotografico-agenzie', destination: '/', permanent: true },
      { source: '/dit-fotografico-agenzie/', destination: '/', permanent: true },
      { source: '/servizio-dit-fotografico-a-roma', destination: '/', permanent: true },
      { source: '/servizio-dit-fotografico-a-roma/', destination: '/', permanent: true },
      { source: '/servizio-assistente-digitale', destination: '/ai-video', permanent: true },
      { source: '/servizio-assistente-digitale/', destination: '/ai-video', permanent: true },

      // 404 segnalati da Search Console (vecchie pagine WordPress)
      { source: '/dit-fotografico', destination: '/post-produzione', permanent: true },
      { source: '/dit-fotografico/', destination: '/post-produzione', permanent: true },
      { source: '/betya', destination: '/portfolio', permanent: true },
      { source: '/betya/', destination: '/portfolio', permanent: true },

      // Progetti portfolio — con equivalente nel nuovo sito
      { source: '/wonderalba', destination: '/portfolio/wonder-alba', permanent: true },
      { source: '/wonderalba/', destination: '/portfolio/wonder-alba', permanent: true },
      { source: '/along-came-ruby', destination: '/portfolio/along-came-ruby', permanent: true },
      { source: '/along-came-ruby/', destination: '/portfolio/along-came-ruby', permanent: true },
      { source: '/guerciotti', destination: '/portfolio/guerciotti-60-anni', permanent: true },
      { source: '/guerciotti/', destination: '/portfolio/guerciotti-60-anni', permanent: true },
      { source: '/doppelganger', destination: '/portfolio/doppelganger', permanent: true },
      { source: '/doppelganger/', destination: '/portfolio/doppelganger', permanent: true },
      { source: '/stalking', destination: '/portfolio/stalking-spot', permanent: true },
      { source: '/stalking/', destination: '/portfolio/stalking-spot', permanent: true },
      { source: '/pmi-abbiamo-cura-di-te', destination: '/portfolio/pmi', permanent: true },
      { source: '/pmi-abbiamo-cura-di-te/', destination: '/portfolio/pmi', permanent: true },
      { source: '/ipotesi-metaverso', destination: '/portfolio/ipotesi-metaverso', permanent: true },
      { source: '/ipotesi-metaverso/', destination: '/portfolio/ipotesi-metaverso', permanent: true },
      { source: '/isole-islands', destination: '/portfolio/isole', permanent: true },
      { source: '/isole-islands/', destination: '/portfolio/isole', permanent: true },
      { source: '/klinamenorion', destination: '/portfolio/klinamen-orion', permanent: true },
      { source: '/klinamenorion/', destination: '/portfolio/klinamen-orion', permanent: true },
      { source: '/black-hole-tale', destination: '/portfolio', permanent: true },
      { source: '/black-hole-tale/', destination: '/portfolio', permanent: true },
      { source: '/doppelganger-ss-2019', destination: '/portfolio/doppelganger', permanent: true },
      { source: '/doppelganger-ss-2019/', destination: '/portfolio/doppelganger', permanent: true },

      // Progetti portfolio — senza equivalente, redirect a lista portfolio
      { source: '/sony-all-star-battle-royale', destination: '/portfolio', permanent: true },
      { source: '/sony-all-star-battle-royale/', destination: '/portfolio', permanent: true },
      { source: '/scovaventi', destination: '/portfolio', permanent: true },
      { source: '/scovaventi/', destination: '/portfolio', permanent: true },
      { source: '/virgin-radio', destination: '/portfolio', permanent: true },
      { source: '/virgin-radio/', destination: '/portfolio', permanent: true },
      { source: '/asproli', destination: '/portfolio', permanent: true },
      { source: '/asproli/', destination: '/portfolio', permanent: true },
      { source: '/fendi-kids-adv', destination: '/portfolio', permanent: true },
      { source: '/fendi-kids-adv/', destination: '/portfolio', permanent: true },
      { source: '/redemptoris-mater', destination: '/portfolio', permanent: true },
      { source: '/redemptoris-mater/', destination: '/portfolio', permanent: true },
      { source: '/ovito', destination: '/portfolio', permanent: true },
      { source: '/ovito/', destination: '/portfolio', permanent: true },
      { source: '/campanile', destination: '/portfolio', permanent: true },
      { source: '/campanile/', destination: '/portfolio', permanent: true },
      { source: '/ferrari-chrono', destination: '/portfolio', permanent: true },
      { source: '/ferrari-chrono/', destination: '/portfolio', permanent: true },
      { source: '/anche-il-cielo-sbadiglia', destination: '/portfolio', permanent: true },
      { source: '/anche-il-cielo-sbadiglia/', destination: '/portfolio', permanent: true },
      { source: '/tu-porta-a-spasso-il-cellulare', destination: '/portfolio', permanent: true },
      { source: '/tu-porta-a-spasso-il-cellulare/', destination: '/portfolio', permanent: true },

      // Altre pagine
      { source: '/cookie', destination: '/privacy', permanent: true },
      { source: '/cookie/', destination: '/privacy', permanent: true },

      // Soft 404 — vecchi URL da redirectare
      { source: '/contact', destination: '/contatti', permanent: true },
      { source: '/contact/', destination: '/contatti', permanent: true },
      { source: '/wonder-alba', destination: '/portfolio/wonder-alba', permanent: true },
      { source: '/wonder-alba/', destination: '/portfolio/wonder-alba', permanent: true },
      { source: '/babingtons', destination: '/portfolio/babingtons', permanent: true },
      { source: '/babingtons/', destination: '/portfolio/babingtons', permanent: true },
      { source: '/projects', destination: '/portfolio', permanent: true },
      { source: '/projects/', destination: '/portfolio', permanent: true },
      { source: '/acea-bonus-idrico', destination: '/portfolio/bonus-idrico-acea', permanent: true },
      { source: '/acea-bonus-idrico/', destination: '/portfolio/bonus-idrico-acea', permanent: true },
      { source: '/gucci-kids', destination: '/portfolio/gucci-kids', permanent: true },
      { source: '/gucci-kids/', destination: '/portfolio/gucci-kids', permanent: true },
      { source: '/jon-martin-house-collection-voli', destination: '/portfolio', permanent: true },
      { source: '/jon-martin-house-collection-voli/', destination: '/portfolio', permanent: true },
      { source: '/valtur-vita-da-gatto', destination: '/portfolio', permanent: true },
      { source: '/valtur-vita-da-gatto/', destination: '/portfolio', permanent: true },
      {
        source: '/ai-film',
        destination: 'https://pieroperilli.com/blog/organizzare-progetto-film-ai-prompt-reference-continuita?utm_source=linkedin&utm_medium=social&utm_campaign=rewake_article_launch&utm_content=piero_post_01',
        permanent: false,
      },
    ];
  },
};

module.exports = withNextIntl(nextConfig);