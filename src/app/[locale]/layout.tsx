import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/react';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, unstable_setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales, type Locale } from '@/i18n';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CookieConsent, { ConsentProvider } from '@/components/CookieConsent';
import ScrollToTop from '@/components/ScrollToTop';
import ScrollRestoration from '@/components/ScrollRestoration';
import LanguageSuggestion from '@/components/LanguageSuggestion';
import AnalyticsScripts from '@/components/AnalyticsScripts';

import { PersonSchema, LocalBusinessSchema } from '@/components/seo/SchemaMarkup';
import { getPageAlternates, getPageOgUrl } from '@/lib/seo';
import '../../app/globals.css';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const isIt = locale === 'it';

  return {
    title: isIt
      ? 'Piero Perilli | VFX Artist e Post Produzione Roma'
      : 'Piero Perilli | VFX Artist & Post-Production in Rome',
    description: isIt
      ? 'VFX, motion graphics, color grading e post-produzione video a Roma. Artigiano digitale con 20+ anni di esperienza per cinema e advertising.'
      : 'VFX, motion graphics, color grading and video post-production in Rome. Digital artisan with 20+ years of experience in film and advertising.',
    metadataBase: new URL('https://pieroperilli.com'),
    verification: {
      google: 'VTP3HuN2_S1wnwOPyS_RcthDI7UZXCcwuxjkMHk-Oc8',
    },
    alternates: getPageAlternates('/', locale),
    openGraph: {
      type: 'website',
      locale: isIt ? 'it_IT' : 'en_US',
      alternateLocale: isIt ? 'en_US' : 'it_IT',
      url: getPageOgUrl('/', locale),
      siteName: isIt ? 'Piero Perilli — Artigiano Digitale' : 'Piero Perilli — Digital Artisan',
      title: isIt
        ? 'Piero Perilli | VFX Artist e Post Produzione Roma'
        : 'Piero Perilli | VFX Artist & Post-Production in Rome',
      description: isIt
        ? 'VFX, motion graphics, color grading e post-produzione video a Roma. 20+ anni di artigianato visivo.'
        : 'VFX, motion graphics, color grading and video post-production in Rome. 20+ years of visual craftsmanship.',
      images: [
        {
          url: '/images/og-piero-perilli-2026.jpg',
          width: 1200,
          height: 630,
          alt: isIt
            ? 'Piero Perilli — VFX, Motion Graphics, 3D, Post Produzione e AI Video'
            : 'Piero Perilli — VFX, Motion Graphics, 3D, Post Production and AI Video',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: isIt
        ? 'Piero Perilli | VFX Artist e Post Produzione Roma'
        : 'Piero Perilli | VFX Artist & Post-Production in Rome',
      description: isIt
        ? 'Artigiano digitale con 20+ anni di esperienza. VFX, motion graphics, color grading per cinema e advertising.'
        : 'Digital craftsman with 20+ years of experience. VFX, motion graphics, color grading for cinema and advertising.',
      images: ['/images/og-piero-perilli-2026.jpg'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!locales.includes(locale as Locale)) notFound();
  unstable_setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className="font-sans bg-background text-text-primary min-h-screen flex flex-col">
        <PersonSchema locale={locale} />
        <LocalBusinessSchema locale={locale} />
        <NextIntlClientProvider messages={messages}>
          <ConsentProvider>
            <Header />
            <main className="flex-1 pt-16 md:pt-20">
              {children}
            </main>
            <Footer />
            <ScrollToTop />
            <ScrollRestoration />
            <LanguageSuggestion />

            <CookieConsent />
            <AnalyticsScripts /><Analytics />
          </ConsentProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
