import type { Metadata } from 'next';
import { getPageAlternates, getPageOpenGraph, getPageTwitter } from '@/lib/seo';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
    const isIt = locale === 'it';
    const title = isIt
        ? 'Blog VFX, AI e Post Produzione | Piero Perilli'
        : 'VFX, AI & Post Production Blog | Piero Perilli';
    const description = isIt
        ? 'Articoli su VFX, motion graphics, AI video production, color grading e post-produzione. Breakdown di progetti, workflow e trend del settore.'
        : 'Articles on VFX, motion graphics, AI video production, color grading and post-production. Project breakdowns, workflows and industry trends.';

    return {
        title,
        description,
        alternates: getPageAlternates('/blog', locale),
        openGraph: {
            ...getPageOpenGraph('/blog', locale),
            title,
            description,
        },
        twitter: getPageTwitter(title, description),
    };
}

export default function BlogLayout({ children }: { children: React.ReactNode; params: { locale: string } }) {
    // Il breadcrumb Home > Blog sta nella pagina indice: qui si sommava a quello delle pagine interne
    return <>{children}</>;
}
