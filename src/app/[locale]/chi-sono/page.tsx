'use client';

import { useLocale } from 'next-intl';
import SafeImage from '@/components/SafeImage';
import Link from 'next/link';
import { ArrowRight, Calendar, MessageCircle } from 'lucide-react';
import AnimateOnScroll from '@/components/AnimateOnScroll';

const filmography = [
  { title: 'I Am Curious Johnny', roleIt: 'VFX', roleEn: 'VFX', detailIt: 'Film di Julian Temple', detailEn: 'Film by Julien Temple', link: 'https://www.imdb.com/title/tt35450650/' },
  { title: 'Floverr', roleIt: 'VFX', roleEn: 'VFX', detailIt: 'Film', detailEn: 'Film', link: 'https://www.imdb.com/title/tt36724898/' },
  { title: 'Non tutto è perduto', roleIt: 'Montaggio e Color', roleEn: 'Editing & Color', detailIt: 'Film cinema', detailEn: 'Feature film', link: 'https://www.imdb.com/title/tt31173315/' },
  { title: 'A mamma non piace', roleIt: 'Color', roleEn: 'Color', detailIt: 'Film cinema', detailEn: 'Feature film', link: 'https://www.imdb.com/title/tt38095764/' },
  { title: 'Breaking dalla strada alle olimpiadi', roleIt: 'Montaggio e Color', roleEn: 'Editing & Color', detailIt: 'Documentario RaiPlay', detailEn: 'RaiPlay documentary', link: 'https://www.raiplay.it/programmi/breakingdallastradaalleolimpiadi' },
  { title: 'Radio Caterina', roleIt: 'Montaggio, Color, Animazioni', roleEn: 'Editing, Color & Animation', detailIt: 'Documentario History Channel', detailEn: 'History Channel documentary', link: 'https://www.imdb.com/title/tt29257837/' },
  { title: 'Along Came Ruby', roleIt: 'VFX', roleEn: 'VFX', detailIt: 'Cortometraggio', detailEn: 'Short film', link: 'https://www.imdb.com/title/tt28106482/' },
  { title: 'Isole', roleIt: 'Post-produzione', roleEn: 'Post-Production', detailIt: 'Film', detailEn: 'Film', link: 'https://www.imdb.com/it/title/tt5429970/' },
  { title: 'Frangiamore', roleIt: 'Post-produzione', roleEn: 'Post-Production', detailIt: 'Fashion Film', detailEn: 'Fashion film', link: 'https://www.imdb.com/it/title/tt13472468/' },
  { title: 'Pleiadi', roleIt: 'Regia, Montaggio, Color, VFX', roleEn: 'Direction, Editing, Color & VFX', detailIt: 'Videoclip', detailEn: 'Music video', link: 'https://www.imdb.com/it/title/tt33739333/' },
];

export default function ChiSonoPage() {
  const locale = useLocale();
  const isIt = locale === 'it';

  return (
    <article>
      {/* === HERO === */}
      <section className="pt-8 pb-8 md:pt-12 lg:pt-16 md:pb-20">
        <div className="section-container">
          <AnimateOnScroll>
            <h1
              className="font-bold text-text-primary mb-4"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                lineHeight: '1.05',
                letterSpacing: '-0.03em',
              }}
            >
              Piero Perilli
            </h1>
            <p
              className="text-accent font-semibold uppercase tracking-[0.15em] mb-6"
              style={{ fontSize: 'clamp(0.75rem, 1.5vw, 1rem)' }}
            >
              {isIt ? 'VFX Artist e Artigiano Digitale — Roma' : 'VFX Artist and Digital Artisan — Rome, Italy'}
            </p>
          </AnimateOnScroll>
          <AnimateOnScroll delay={80}>
            <p className="text-text-secondary text-base md:text-lg leading-relaxed max-w-2xl">
              {isIt
                ? 'Oltre 20 anni di post-produzione professionale per cinema, advertising e brand. VFX, motion graphics, color grading e montaggio in un unico workflow integrato — potenziato dall\'intelligenza artificiale.'
                : 'Over 20 years of professional post-production for cinema, advertising and brands. VFX, motion graphics, color grading and editing in a single integrated workflow — powered by artificial intelligence.'}
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* === PHOTO + STORY === */}
      <section className="py-12 md:py-20 border-t border-border">
        <div className="section-container">
          <AnimateOnScroll>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 lg:gap-16 items-start">
              {/* Photo */}
              <div>
                <div className="relative aspect-square rounded-lg overflow-hidden bg-surface">
                  <SafeImage
                    src="/images/piero-perilli-vfx-artist-artigiano-digitale-roma.jpg"
                    alt={isIt ? 'Piero Perilli — VFX Artist e Artigiano Digitale, Roma' : 'Piero Perilli — VFX Artist and Digital Artisan, Rome Italy'}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                  />
                </div>
                <p className="text-text-muted text-xs mt-3 italic">
                  {isIt ? 'Foto di Marco Girolami' : 'Photo by Marco Girolami'}
                </p>
              </div>

              {/* Story */}
              <div>
                <h2
                  className="font-bold text-text-primary mb-6"
                  style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)', lineHeight: '1.12' }}
                >
                  {isIt ? 'Dagli ingranaggi ai pixel' : 'From clockwork to pixels'}
                </h2>
                <div className="text-text-secondary text-sm md:text-base leading-relaxed space-y-4">
                  {isIt ? (
                    <>
                      <p>Fin da bambino, la mia vita è sempre stata legata all&apos;arte. Ho sempre disegnato e dipinto, trovando nella creazione di immagini la mia espressione più istintiva e naturale. Eppure, la mia strada professionale ufficiale era un&apos;altra: quella dell&apos;orologiaio.</p>
                      <p>In quel mondo di meccanismi perfetti, ho assorbito un&apos;ossessione per il dettaglio e una pazienza infinita, senza ancora sapere che stavo forgiando gli strumenti che, un giorno, avrei applicato a quella passione mai sopita.</p>
                      <p>Quella stessa precisione ha poi trovato la sua vera vocazione nell&apos;arte digitale, coltivata di notte fino all&apos;incontro casuale con un regista che ha cambiato tutto. Ha visto nei miei esperimenti personali la stessa scintilla che sentivo io e mi ha aperto le porte del set.</p>
                      <p>È stata una scelta di cuore: ho lasciato la precisione degli ingranaggi per quella, altrettanto rigorosa ma infinitamente più espressiva, dei pixel.</p>
                      <p>Oggi, dopo più di vent&apos;anni e set prestigiosi, la fame è la stessa. Questo non è solo il mio lavoro; è la mia natura. È una ricerca costante della perfezione che mi accompagna da sempre, dall&apos;assemblare un meccanismo al dare vita a un&apos;immagine.</p>
                    </>
                  ) : (
                    <>
                      <p>Since childhood, art has always been part of my life. I&apos;ve always drawn and painted; making images was my most instinctive form of expression. Professionally, though, I started somewhere else: as a watchmaker.</p>
                      <p>In that world of precise mechanisms, I developed an obsession with detail and an almost endless patience, without knowing I was building the skills I would later bring to visual work.</p>
                      <p>That precision eventually found its place in digital art, which I pursued at night until a chance encounter with a director changed everything. He saw something in my personal experiments and opened the door to professional production.</p>
                      <p>Leaving watchmaking for pixels was a personal choice: the same rigor, but with far more room for expression.</p>
                      <p>More than twenty years later, the drive is unchanged. This is not just my job; it is how I work and think — a constant search for precision, from assembling a mechanism to building an image.</p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* === PROFILE === */}
      <section className="py-12 md:py-20 border-t border-border">
        <div className="section-container">
          <AnimateOnScroll>
            <h2
              className="font-bold text-text-primary mb-6"
              style={{ fontSize: 'clamp(1.25rem, 3vw, 1.75rem)' }}
            >
              {isIt ? 'Profilo' : 'Profile'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 lg:gap-16">
              <div className="text-text-secondary text-sm md:text-base leading-relaxed space-y-4">
                {isIt ? (
                  <>
                    <p>Esperto di post-produzione video con oltre 20 anni di esperienza, specializzato in effetti visivi (VFX), montaggio per film, video musicali, cortometraggi e documentari, grafica animata 2D/3D e compositing.</p>
                    <p>Certificato in DaVinci Resolve per Color Correction e Fusion. Esperto in After Effects, 3ds Max, ZBrush, Character Creator, Unreal Engine e Premiere.</p>
                    <p>Sono un profilo ibrido che fonde 3D Generalist, VFX, Editing e Motion Design in un unico flusso di lavoro. Questo approccio mi permette di anticipare i problemi, ottimizzare i tempi e garantire coerenza stilistica.</p>
                    <p>Di base a Roma, disponibile come VFX artist freelance per lavori in tutta Italia e per produzioni internazionali.</p>
                  </>
                ) : (
                  <>
                    <p>Video post-production specialist with over 20 years of experience, working across visual effects (VFX), film editing, music videos, short films, documentaries, 2D/3D motion graphics and compositing.</p>
                    <p>DaVinci Resolve certified in Color Correction and Fusion. Experienced with After Effects, 3ds Max, ZBrush, Character Creator, Unreal Engine and Premiere Pro.</p>
                    <p>I work across 3D, VFX, editing and motion design in one integrated workflow. This allows me to anticipate problems, streamline production and maintain visual consistency from one stage to the next.</p>
                    <p>Based in Rome, available as a freelance VFX artist throughout Italy and for international productions.</p>
                  </>
                )}
              </div>

              {/* Filmography */}
              <div>
                <h3 className="text-sm font-bold text-text-primary uppercase tracking-wider mb-4">
                  {isIt ? 'Filmografia selezionata' : 'Selected filmography'}
                </h3>
                <div className="space-y-3">
                  {filmography.map((film, i) => (
                    <div key={i} className="flex items-baseline justify-between gap-4 py-2 border-b border-border/50">
                      <div>
                        {film.link ? (
                          <a
                            href={film.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-text-primary text-sm font-medium hover:text-accent transition-colors"
                          >
                            {film.title} ↗
                          </a>
                        ) : (
                          <span className="text-text-primary text-sm font-medium">{film.title}</span>
                        )}
                        <span className="text-text-muted text-xs ml-2">— {isIt ? film.detailIt : film.detailEn}</span>
                      </div>
                      <span className="text-accent text-xs font-semibold uppercase tracking-wider shrink-0">
                        {isIt ? film.roleIt : film.roleEn}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-6 mt-6">
                  <a
                    href="https://www.imdb.com/name/nm3859505/credits"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-accent hover:text-text-primary transition-colors uppercase tracking-wider"
                  >
                    IMDB ↗
                  </a>
                  <a
                    href="https://www.behance.net/pieroperilli"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-accent hover:text-text-primary transition-colors uppercase tracking-wider"
                  >
                    Behance ↗
                  </a>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* === CTA === */}
      <section className="relative py-14 md:py-20 lg:py-28 border-t border-border bg-surface overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(245,170,68,0.04)_0%,_transparent_60%)]" />
        <div className="relative section-container text-center">
          <AnimateOnScroll>
            <h2
              className="font-bold text-text-primary mb-2"
              style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)' }}
            >
              {isIt ? 'La Scelta' : 'The Choice'}
            </h2>
            <h3
              className="font-bold text-text-primary mb-6"
              style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)' }}
            >
              {isIt ? 'è Semplice.' : 'is Simple.'}
            </h3>
            <p className="text-text-secondary max-w-xl mx-auto mb-10 text-sm md:text-base">
              {isIt
                ? 'Se la mia storia e il mio approccio al lavoro sono ciò di cui il tuo prossimo progetto ha bisogno, allora non serve aggiungere altro.'
                : "If my experience and approach are what your next project needs, there isn't much more to add."}
            </p>
          </AnimateOnScroll>
          <AnimateOnScroll delay={100}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href={isIt ? '/contatti' : '/en/contact'}
                className="btn-primary"
              >
                {isIt ? 'Scrivimi' : 'Get in touch'}
                <ArrowRight size={16} />
              </Link>
              <a
                href="https://calendly.com/pieroperilli-info/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <Calendar size={16} />
                {isIt ? 'Prenota una call' : 'Book a call'}
              </a>
              <a
                href="https://wa.me/393920187759"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </article>
  );
}