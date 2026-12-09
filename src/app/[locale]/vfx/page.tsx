import { unstable_setRequestLocale } from 'next-intl/server';
import ServicePageTemplate from '@/components/ServicePageTemplate';
import { ServiceSchema, BreadcrumbSchema, FAQSchema, SpeakableSchema } from '@/components/seo/SchemaMarkup';
import { getPageAlternates, getPageOpenGraph, getPageTwitter } from '@/lib/seo';
import { serviceFAQs } from '@/data/faqs';
import type { Metadata } from 'next';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const isIt = locale === 'it';
  const title = isIt
    ? 'VFX per spot pubblicitari e cinema a Roma | Piero Perilli'
    : 'VFX for Commercials and Film in Rome, Italy | Piero Perilli';
  const description = isIt
    ? 'Partner VFX per agenzie e produzioni, da Roma in tutta Italia: compositing, green screen, set extension e AI integrata per spot pubblicitari e cinema.'
    : 'VFX partner for agencies and productions, from Rome across Italy and abroad: compositing, green screen, set extension and integrated AI for commercials and film.';

  return {
    title,
    description,
    alternates: getPageAlternates('/vfx', locale),
    openGraph: {
      ...getPageOpenGraph('/vfx', locale),
      title,
      description,
    },
    twitter: getPageTwitter(title, description),
  };
}

const contentIT = {
  sectionLabel: 'VFX',
  h1: 'VFX per spot pubblicitari e cinema — Roma',
  heroSubtitle: 'Effetti visivi creativi e realistici per cinema, advertising e digital content.',

  introTitle: 'Effetti Visivi che Trasformano la Tua Visione in Realtà.',
  introText: `<p>La mia missione è portare la tua produzione cinematografica, il tuo spot o il tuo video a un livello superiore, creando scene che lo spettatore percepisce come reali.</p>
<p>Integro elementi digitali in riprese dal vivo con precisione fotorealistica — l'obiettivo è che chi guarda non pensi "bel compositing", ma semplicemente "bella scena". Quando gli effetti visivi funzionano davvero, sono invisibili.</p>
<p>Lavoro su film, cortometraggi, spot pubblicitari e contenuti digitali a Roma e in tutta Italia. Come VFX artist freelance, sono disponibile per progetti di qualsiasi scala — dalla singola shot alla supervisione VFX dell&apos;intero progetto. Ogni lavoro ha tempi e standard diversi, ma la cura è la stessa. Che si tratti di rimuovere un cavo di sicurezza o di costruire un intero ambiente in CG, è il dettaglio a fare la differenza tra un lavoro professionale e uno che "si vede".</p>
<p>Spesso i VFX si integrano nel mio workflow di <a href="/post-produzione" class="text-accent underline underline-offset-2 hover:text-text-primary transition-colors">post-produzione</a> e <a href="/motion-graphics" class="text-accent underline underline-offset-2 hover:text-text-primary transition-colors">motion graphics</a> — un flusso unico che garantisce coerenza visiva dall&apos;inizio alla fine.</p>`,
  introImage: '/images/services/vfx-compositing-cortometraggio-along-came-ruby-roma.webp',
  introImageAlt: 'VFX compositing per il cortometraggio Along Came Ruby — Piero Perilli VFX artist Roma',

  servicesTitle: 'I miei servizi VFX per agenzie e produzioni',
  services: [
    {
      name: 'Compositing',
      tag: 'Integrazione CGI',
      description: `<p>Fondo elementi CGI e riprese live-action per creare un'unica, impeccabile scena. Il mio approccio si basa sull'ossessione per il dettaglio, puntando a un'integrazione fotorealistica che renda la finzione indistinguibile dalla realtà. Lavoro in After Effects e Nuke a seconda delle esigenze del progetto.</p>`,
      image: '/images/services/effetti-visivi-integrazione-cgi-cinema-roma.jpg',
      imageAlt: 'Compositing e integrazione CGI per produzioni cinematografiche',
    },
    {
      name: 'Green Screen',
      tag: 'Chroma Keying',
      description: `<p>Estraggo i tuoi soggetti dal green screen con precisione chirurgica. Il mio lavoro si concentra sui dettagli più difficili — capelli, motion blur, riflessi — con l'obiettivo di ottenere contorni perfetti per un'integrazione pulita e senza artefatti. Dopo migliaia di shot, riconosco i problemi prima che diventino tali.</p>`,
    },
    {
      name: 'Set Extension',
      tag: 'Scenografie Digitali',
      description: `<p>Trasformo un set parziale in un mondo vasto e immersivo. Espando digitalmente le scenografie per aiutare la tua produzione a raggiungere una scala epica e cinematografica, superando i limiti fisici e di budget. Uso 3ds Max, Unreal Engine e tecniche di matte painting.</p>`,
    },
    {
      name: 'Motion Tracking',
      tag: '2D & 3D Matchmoving',
      description: `<p>Integro elementi grafici e 3D nelle tue riprese in movimento puntando alla massima stabilità. Attraverso un motion tracking preciso, faccio in modo che ogni oggetto aggiunto segua perfettamente la camera, per un'integrazione naturale nella scena. Fondamentale per qualsiasi compositing credibile.</p>`,
    },
    {
      name: 'Effetti Particellari',
      tag: 'Particle Effects',
      description: `<p>Creo effetti dinamici come fumo, fuoco ed esplosioni usando sistemi di particelle avanzati. Progetto simulazioni realistiche che interagiscono con la scena in modo naturale, per aggiungere impatto visivo e spettacolarità al tuo progetto.</p>`,
    },
    {
      name: 'Clean-Up',
      tag: 'Rimozione Oggetti',
      description: `<p>Rendo perfetta ogni tua inquadratura, rimuovendo digitalmente gli elementi di disturbo. Intervengo con rotoscoping professionale e tecniche di rimozione su cavi, microfoni, riflessi o attrezzatura — il lavoro che nessuno vede ma che tutti noterebbero se mancasse.</p>`,
    },
  ],

  approachTitle: 'Il mio approccio artigianale ai VFX',
  pillars: [
    {
      number: '1',
      title: 'Collaborazione Diretta.',
      text: 'Nessun project manager, nessun intermediario. Dal concept alla consegna finale, parlerai e lavorerai sempre e solo con me. Questo garantisce un processo più snello, flessibile e una profonda comprensione della tua visione artistica.',
    },
    {
      number: '2',
      title: 'Precisione Ossessiva.',
      text: 'Per me, ogni pixel conta. La mia ossessione per il dettaglio viene da un mondo di ingranaggi — ho imparato la precisione smontando meccanismi, e oggi la applico a ogni singola shot. Il risultato è un\'integrazione fotorealistica e impeccabile.',
    },
    {
      number: '3',
      title: 'Problem Solving Creativo.',
      text: 'Non sono solo un esecutore tecnico. Affronto ogni progetto come un partner creativo, cercando la soluzione visiva più potente ed efficace per le tue sfide produttive, nel rispetto di tempi e budget. Gestisco VFX, montaggio e color in un unico workflow — nessun passaggio di mano, nessun briefing perso.',
    },
  ],

  method: {
    title: 'VFX per spot pubblicitari, cinema e produzioni',
    items: [
      {
        label: 'Spot pubblicitari e campagne',
        text: 'VFX per spot TV e campagne, dal compositing green screen all’integrazione di elementi 3D nel girato, fino alla produzione ibrida con AI generativa. Per lo spot Vecchio Amaro del Capo ho unito VFX tradizionali e AI sul girato originale. Per lo spot Stalking del Ministero delle Pari Opportunità ho costruito e integrato la gabbia 3D che imprigiona la vittima. Per Gucci Kids ho seguito il compositing di uno spot girato interamente in green screen.',
      },
      {
        label: 'Cinema e documentari',
        text: 'Effetti visivi per cortometraggi, film e documentari, dalla singola inquadratura alla supervisione VFX. Tra i lavori: Along Came Ruby, I Am Curious Johnny di Julien Temple, disponibile su Prime Video, e Floverr, su cui ho seguito la supervisione VFX.',
      },
      {
        label: 'Agenzie e produzioni',
        text: 'Lavoro come partner VFX da Roma e da remoto in tutta Italia, mantenendo diretto il rapporto creativo e tecnico durante tutto il progetto. Quando serve, lo stesso workflow integra VFX, montaggio e color.',
      },
    ],
  },

  recentWorkTitle: 'Progetti VFX recenti',
  recentWork: [
    { title: 'Vecchio Amaro del Capo — spot con produzione ibrida, VFX e AI sul girato', link: '/portfolio/vecchio-amaro-del-capo' },
    { title: 'Along Came Ruby — cortometraggio, VFX complessi', link: '/portfolio/along-came-ruby' },
    { title: 'Stalking — spot TV per il Ministero delle Pari Opportunità, VFX e gabbia 3D', link: '/portfolio/stalking-spot' },
    { title: 'I Am Curious Johnny — di Julien Temple, VFX e clean-up', link: '/portfolio/i-am-curious-johnny' },
    { title: 'Floverr — film in produzione, supervisione VFX', link: '/portfolio/floverr' },
    { title: 'Gucci Kids — compositing green screen per lo spot della campagna Gucci Kids', link: '/portfolio/gucci-kids' },
    { title: '📖 Leggi: Spot pubblicitari con AI e VFX — cosa cambia sul set', link: '/blog/spot-pubblicitari-ai-vfx-produzione-ibrida' },
    { title: '📖 Leggi: VFX per cinema indipendente — guida al workflow', link: '/blog/vfx-cinema-indipendente-guida-workflow' },
    { title: '📖 Leggi: Breakdown VFX di Along Came Ruby', link: '/blog/breakdown-vfx-along-came-ruby' },
    { title: '📖 Leggi: VFX compositing — integrare elementi 3D in scene reali', link: '/blog/vfx-compositing-integrare-elementi-3d-scene-reali' },
  ],

  tools: ['After Effects', 'Nuke', '3ds Max', 'Unreal Engine 5', 'DaVinci Resolve Fusion', 'Mocha Pro', 'ZBrush'],

  ctaTitle: 'Pronto a dare vita',
  ctaSubtitle: 'alla tua visione?',
  ctaText: 'Discutiamo di come posso elevare il tuo prossimo progetto con effetti visivi di alto livello. Leggo personalmente ogni richiesta e rispondo in tempi brevi — trasformiamo insieme le tue idee in immagini indimenticabili.',
};

const contentEN = {
  sectionLabel: 'VFX',
  h1: 'VFX for Commercials and Film — Rome, Italy',
  heroSubtitle: 'Creative, photorealistic visual effects for film, advertising and digital content.',

  introTitle: 'Visual Effects that Transform Your Vision into Reality.',
  introText: `<p>My mission is to take your film production, commercial or video to the next level, creating scenes the audience perceives as real.</p>
<p>I integrate digital elements into live footage with photorealistic precision — the goal is that the viewer doesn't think "nice compositing," but simply "great scene." When visual effects truly work, they're invisible.</p>
<p>I work on films, short films, commercials and digital content from Rome, across Italy and for international productions. As a freelance VFX artist, I&apos;m available for projects of any scale — from a single shot to full VFX supervision. Each project has different timelines and standards, but the care is the same. Whether it's removing a safety wire or building an entire CG environment, attention to detail is what separates professional work from work that gives itself away.</p>
<p>VFX often sits within my broader <a href="/en/post-production" class="text-accent underline underline-offset-2 hover:text-text-primary transition-colors">post-production</a> and <a href="/en/motion-graphics" class="text-accent underline underline-offset-2 hover:text-text-primary transition-colors">motion graphics</a> workflow — a single flow that ensures visual coherence from start to finish.</p>`,
  introImage: '/images/services/vfx-compositing-cortometraggio-along-came-ruby-roma.webp',
  introImageAlt: 'VFX compositing for the short film Along Came Ruby — Piero Perilli VFX artist Rome Italy',

  servicesTitle: 'My VFX services for agencies and productions',
  services: [
    {
      name: 'Compositing',
      tag: 'CGI Integration',
      description: `<p>I blend CGI elements and live-action footage to create a single, flawless scene. My approach is based on obsessive attention to detail, aiming for photorealistic integration that makes fiction indistinguishable from reality. I work in After Effects and Nuke depending on project requirements.</p>`,
      image: '/images/services/effetti-visivi-integrazione-cgi-cinema-roma.jpg',
      imageAlt: 'Compositing and CGI integration for film productions',
    },
    {
      name: 'Green Screen',
      tag: 'Chroma Keying',
      description: `<p>I extract your subjects from green screen with surgical precision. My work focuses on the hardest details — hair, motion blur, reflections — aiming for perfect edges and clean, artifact-free integration. After thousands of shots, I recognize potential problems before they become real issues.</p>`,
    },
    {
      name: 'Set Extension',
      tag: 'Digital Scenography',
      description: `<p>I transform a partial set into a vast, immersive world. I digitally expand sets to help your production achieve an epic, cinematic scale, going beyond physical and budget limitations. I use 3ds Max, Unreal Engine and matte painting techniques.</p>`,
    },
    {
      name: 'Motion Tracking',
      tag: '2D & 3D Matchmoving',
      description: `<p>I integrate graphic and 3D elements into your moving footage with maximum stability. Through precise motion tracking, I ensure every added object perfectly follows the camera for natural scene integration. Essential for any credible compositing.</p>`,
    },
    {
      name: 'Particle Effects',
      tag: 'Simulations',
      description: `<p>I create dynamic effects like smoke, fire and explosions using advanced particle systems. I design realistic simulations that interact naturally with the scene, adding visual impact and spectacle to your project.</p>`,
    },
    {
      name: 'Clean-Up',
      tag: 'Object Removal',
      description: `<p>I make every frame perfect by digitally removing unwanted elements. I intervene with professional rotoscoping and removal techniques on wires, microphones, reflections or equipment — the work nobody sees but everyone would notice if it were missing.</p>`,
    },
  ],

  approachTitle: 'My craft-led approach to VFX',
  pillars: [
    {
      number: '1',
      title: 'Direct Collaboration.',
      text: 'No project manager, no intermediary. From concept to final delivery, you\'ll speak and work with me directly. This ensures a leaner, more flexible process and a deep understanding of your artistic vision.',
    },
    {
      number: '2',
      title: 'Obsessive Precision.',
      text: 'For me, every pixel counts. My obsession with detail comes from a world of clockwork mechanisms — I learned precision by disassembling watches, and today I apply it to every single shot. The result is photorealistic, flawless integration.',
    },
    {
      number: '3',
      title: 'Creative Problem Solving.',
      text: 'I\'m not just a technician. I approach every project as a creative partner, finding the most powerful and effective visual solution for your production challenges, respecting timelines and budget. I manage VFX, editing and color in one workflow — no handoffs, no lost context.',
    },
  ],

  recentWorkTitle: 'Recent VFX projects',
  recentWork: [
    { title: 'Vecchio Amaro del Capo — commercial with hybrid production, VFX and AI on live-action footage', link: '/en/portfolio/vecchio-amaro-del-capo' },
    { title: 'Along Came Ruby — short film, complex VFX', link: '/en/portfolio/along-came-ruby' },
    { title: 'Stalking — TV commercial for the Italian Ministry of Equal Opportunities, VFX and 3D cage', link: '/en/portfolio/stalking-spot' },
    { title: 'I Am Curious Johnny — Julien Temple, VFX and clean-up', link: '/en/portfolio/i-am-curious-johnny' },
    { title: 'Floverr — film in production, VFX supervision', link: '/en/portfolio/floverr' },
    { title: 'Gucci Kids — green screen compositing for the Gucci Kids campaign', link: '/en/portfolio/gucci-kids' },
    { title: '📖 Read: AI and VFX in commercials — what changes on set', link: '/en/blog/ai-vfx-commercials-hybrid-production-on-set' },
    { title: '📖 Read: VFX for independent cinema — workflow guide', link: '/en/blog/vfx-independent-film-workflow-guide' },
    { title: '📖 Read: VFX Breakdown of Along Came Ruby', link: '/en/blog/vfx-breakdown-along-came-ruby' },
    { title: '📖 Read: VFX compositing — integrating 3D elements in real scenes', link: '/en/blog/vfx-compositing-integrating-3d-elements-real-scenes' },
  ],

  tools: ['After Effects', 'Nuke', '3ds Max', 'Unreal Engine 5', 'DaVinci Resolve Fusion', 'Mocha Pro', 'ZBrush'],

  ctaTitle: 'Ready to bring your',
  ctaSubtitle: 'vision to life?',
  ctaText: "Let's discuss how I can elevate your next project with high-end visual effects. I personally read every request and respond promptly — let's transform your ideas into unforgettable images together.",
};

export default function VFXPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const isIt = locale === 'it';
  const content = isIt ? contentIT : contentEN;
  const faqs = serviceFAQs.vfx[isIt ? 'it' : 'en'];
  return (
    <>
      <ServiceSchema
        name={isIt ? 'Effetti Visivi (VFX) Professionali' : 'Professional Visual Effects (VFX)'}
        description={isIt
          ? 'Compositing, green screen, set extension, tracking, clean-up e AI integrata per spot pubblicitari, cinema e digital. Roma, Italia.'
          : 'Compositing, green screen, set extension, tracking, clean-up and integrated AI for commercials, film and digital. Rome, Italy.'}
        url={isIt ? '/vfx' : '/en/vfx'}
      />
      <BreadcrumbSchema items={[
        { name: 'Home', url: isIt ? '/' : '/en' },
        { name: 'VFX', url: isIt ? '/vfx' : '/en/vfx' },
      ]} />
      <FAQSchema faqs={faqs} />
      <SpeakableSchema url={isIt ? '/vfx' : '/en/vfx'} />
      <ServicePageTemplate {...content} faqs={faqs} faqTitle={isIt ? 'Domande frequenti sui VFX' : 'Frequently asked questions about VFX'} />
    </>
  );
}