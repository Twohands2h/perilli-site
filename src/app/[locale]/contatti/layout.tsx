import type { Metadata } from 'next';
import { getPageAlternates, getPageOpenGraph, getPageTwitter } from '@/lib/seo';
import { BreadcrumbSchema } from '@/components/seo/SchemaMarkup';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
    const isIt = locale === 'it';
    const title = isIt
        ? 'Contatti | Piero Perilli — VFX e Post Produzione Roma'
        : 'Contact | Piero Perilli — VFX & Post-Production in Rome';
    const description = isIt
        ? 'Contattami per il tuo progetto. VFX, motion graphics, color grading e post-produzione video a Roma. Rispondo personalmente entro 24 ore.'
        : 'Get in touch about your project. VFX, motion graphics, color grading and video post-production in Rome. I\'ll reply personally within 24 hours.';

    return {
        title,
        description,
        alternates: getPageAlternates('/contatti', locale),
        openGraph: {
            ...getPageOpenGraph('/contatti', locale),
            title,
            description,
        },
        twitter: getPageTwitter(title, description),
    };
}

export default function ContattiLayout({ children, params: { locale } }: { children: React.ReactNode; params: { locale: string } }) {
    const isIt = locale === 'it';
    return (
        <>
            <BreadcrumbSchema items={[
                { name: 'Home', url: isIt ? '/' : '/en' },
                { name: isIt ? 'Contatti' : 'Contact', url: isIt ? '/contatti' : '/en/contact' },
            ]} />
            {children}
        </>
    );
}
