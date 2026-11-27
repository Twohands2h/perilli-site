import { unstable_setRequestLocale } from 'next-intl/server';
import { BreadcrumbSchema } from '@/components/seo/SchemaMarkup';
import { getAllProjects, categories } from '@/lib/data';
import PortfolioGrid from '@/components/portfolio/PortfolioGrid';
import { stanza247PortfolioCard } from '@/data/stanza247';

// Ordine della griglia (decisione di Piero, 27/11/2026). I primi 10 sono visibili subito
// (questi 9 + la scheda Stanza 247 in posizione 1); gli altri compaiono con "Mostra tutti i progetti",
// nell'ordine di projects.ts. Gli URL dei case study non cambiano.
const PORTFOLIO_ORDER = [
  'vecchio-amaro-del-capo',
  'along-came-ruby',
  'guerciotti-60-anni',
  'ipotesi-metaverso',
  'radio-caterina',
  'jor',
  'doppelganger',
  'i-am-curious-johnny',
  'giardina-haute-couture-summer-22',
  'breaking-olimpiadi',
  'roche-jingle-ai',
];
const INITIAL_VISIBLE = 10;

export default async function PortfolioPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);

  const allProjects = await getAllProjects();
  const rank = (slug: string) => {
    const i = PORTFOLIO_ORDER.indexOf(slug);
    return i === -1 ? PORTFOLIO_ORDER.length : i;
  };
  // sort stabile: chi non è in PORTFOLIO_ORDER resta nell'ordine di projects.ts
  const projects = [...allProjects].sort((a, b) => rank(a.slug) - rank(b.slug));

  const isIt = locale === 'it';

  return (
    <>
      <BreadcrumbSchema items={[
        { name: 'Home', url: isIt ? '/' : '/en' },
        { name: 'Portfolio', url: isIt ? '/portfolio' : '/en/portfolio' },
      ]} />
      <PortfolioGrid projects={projects} categories={categories} features={[stanza247PortfolioCard]} initialVisible={INITIAL_VISIBLE} />
    </>
  );
}
