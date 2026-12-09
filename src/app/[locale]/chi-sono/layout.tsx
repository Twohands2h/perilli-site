import type { Metadata } from 'next';
import { getPageAlternates, getPageOpenGraph, getPageTwitter } from '@/lib/seo';
import { BreadcrumbSchema, ProfilePageSchema } from '@/components/seo/SchemaMarkup';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
    const isIt = locale === 'it';
    const title = isIt
        ? 'Chi è Piero Perilli | Artigiano Digitale e VFX Artist Roma'
        : 'About Piero Perilli | Digital Artisan & VFX Artist in Rome';
    const description = isIt
        ? 'Da orologiaio a VFX artist: 20+ anni di post-produzione professionale a Roma. Effetti visivi, color grading e motion graphics per cinema e advertising.'
        : 'From watchmaker to VFX artist: 20+ years of professional post-production in Rome. Visual effects, color grading and motion graphics for film and ads.';

    return {
        title,
        description,
        alternates: getPageAlternates('/chi-sono', locale),
        openGraph: {
            ...getPageOpenGraph('/chi-sono', locale),
            title,
            description,
        },
        twitter: getPageTwitter(title, description),
    };
}

export default function ChiSonoLayout({ children, params: { locale } }: { children: React.ReactNode; params: { locale: string } }) {
    const isIt = locale === 'it';
    return (
        <>
            <BreadcrumbSchema items={[
                { name: 'Home', url: isIt ? '/' : '/en' },
                { name: isIt ? 'Chi Sono' : 'About', url: isIt ? '/chi-sono' : '/en/about' },
            ]} />
            <ProfilePageSchema locale={locale} />
            {children}
        </>
    );
}
