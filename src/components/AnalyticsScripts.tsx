'use client';

import { useEffect } from 'react';
import { useConsent } from './CookieConsent';

// ── GA4 Measurement ID ──────────────────────────────────────
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-XXXXXXXXXX';

// ── Microsoft Clarity Project ID ────────────────────────────
const CLARITY_PROJECT_ID = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || 'XXXXXXXXXX';

// ── Dove si misura ──────────────────────────────────────────
// Solo sul dominio di produzione: niente dati da localhost né dalle anteprime Vercel.
const PRODUCTION_HOST = 'pieroperilli.com';
// Aree private: mai misurate.
const PRIVATE_PATH = /^\/(en\/)?(crm|studio)(\/|$)/;
// Pagine di revisione dei clienti: restano in GA (eventi review), ma Clarity non le registra.
// Clarity serve a capire come si muove chi valuta di lavorare con me; le revisioni dei clienti
// erano un terzo delle pagine viste e quasi tutti i "clic a vuoto".
const CLARITY_EXCLUDED_PATH = /^\/(en\/)?review(\/|$)/;
// Per escludere il proprio browser: aprire una volta https://pieroperilli.com/?pp_noga=1
// (per riattivare: ?pp_noga=0). Vale per quel browser, finché non si cancellano i dati del sito.
// La scelta è salvata in localStorage e in un cookie tecnico pp_noga=1: il cookie serve solo
// a far sapere anche al server (/api/contact) di non inviare generate_lead. Non è un cookie
// di tracciamento: memorizza la scelta di NON essere misurati, quindi si salva anche senza consenso.
const OPT_OUT_KEY = 'pp_noga';
const OPT_OUT_COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 anno (Safari lo limita a 7 giorni: si rinnova a ogni visita)

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
    clarity: (...args: unknown[]) => void;
  }
}

function isPrivatePath(): boolean {
  return PRIVATE_PATH.test(window.location.pathname);
}

function hasOptOutCookie(): boolean {
  return document.cookie.split(';').some((c) => c.trim() === `${OPT_OUT_KEY}=1`);
}

function writeOptOutCookie(on: boolean) {
  document.cookie = on
    ? `${OPT_OUT_KEY}=1; path=/; max-age=${OPT_OUT_COOKIE_MAX_AGE}; SameSite=Lax; Secure`
    : `${OPT_OUT_KEY}=; path=/; max-age=0; SameSite=Lax; Secure`;
}

// Legge ?pp_noga=1 / ?pp_noga=0 e allinea localStorage e cookie.
// Gira al primo caricamento, indipendentemente dal consenso, e solo sul dominio di produzione.
function syncOptOut(): void {
  if (typeof window === 'undefined') return;
  if (window.location.hostname !== PRODUCTION_HOST) return;
  let flag: string | null = null;
  try {
    flag = new URLSearchParams(window.location.search).get(OPT_OUT_KEY);
  } catch {
    // URL non leggibile: nessun cambio
  }
  let optedOut = flag === '1';
  try {
    if (flag === '1') localStorage.setItem(OPT_OUT_KEY, '1');
    if (flag === '0') localStorage.removeItem(OPT_OUT_KEY);
    if (flag === null && localStorage.getItem(OPT_OUT_KEY) === '1') optedOut = true;
  } catch {
    // storage non disponibile: resta il cookie
  }
  try {
    if (flag === '0') writeOptOutCookie(false);
    else if (optedOut || (flag === null && hasOptOutCookie())) writeOptOutCookie(true);
  } catch {
    // cookie non scrivibili: resta localStorage
  }
}

function isOptedOut(): boolean {
  try {
    if (localStorage.getItem(OPT_OUT_KEY) === '1') return true;
  } catch {
    // storage non disponibile: si controlla il cookie
  }
  try {
    return hasOptOutCookie();
  } catch {
    return false;
  }
}

function trackingAllowed(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.location.hostname !== PRODUCTION_HOST) return false;
  if (isPrivatePath()) return false;
  if (isOptedOut()) return false;
  return true;
}

// Link che sono un contatto diretto. Il form contatti è contato dal server (vedi /api/contact).
function contactMethod(href: string): string | null {
  if (href.startsWith('mailto:')) return 'email';
  if (href.startsWith('tel:')) return 'phone';
  if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//i.test(href)) return 'whatsapp';
  if (/^https?:\/\/(www\.)?calendly\.com\//i.test(href)) return 'calendly';
  return null;
}

function videoParams(video: HTMLVideoElement): Record<string, string> {
  const src = video.currentSrc || video.getAttribute('src') || '';
  const path = src.startsWith(window.location.origin) ? src.slice(window.location.origin.length) : src;
  const file = decodeURIComponent((path.split('/').pop() || '').split('?')[0]);
  return {
    video_title: video.dataset.title || video.getAttribute('aria-label') || file || document.title,
    video_url: path.slice(0, 200),
    video_provider: 'html5',
  };
}

export default function AnalyticsScripts() {
  const { consented } = useConsent();

  // ── Opt-out personale (pp_noga) ───────────────────────────
  // Prima di tutto e senza aspettare il consenso: chi apre ?pp_noga=1 senza aver accettato
  // i cookie deve risultare escluso anche per il generate_lead inviato dal server.
  useEffect(() => {
    syncOptOut();
  }, []);

  // ── Google Analytics 4 ────────────────────────────────────
  useEffect(() => {
    if (!consented) {
      // Consenso revocato dopo il caricamento: GA smette di usare i cookie
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('consent', 'update', { analytics_storage: 'denied' });
      }
      return;
    }
    if (GA_MEASUREMENT_ID === 'G-XXXXXXXXXX') return; // ID non configurato
    if (!trackingAllowed()) return;

    if (document.getElementById('ga4-script')) {
      window.gtag?.('consent', 'update', { analytics_storage: 'granted' });
      return;
    }

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer.push(arguments);
    };
    // Il banner chiede il consenso solo per le statistiche: niente cookie pubblicitari
    window.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID, {
      send_page_view: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });

    const gaScript = document.createElement('script');
    gaScript.id = 'ga4-script';
    gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    gaScript.async = true;
    document.head.appendChild(gaScript);
  }, [consented]);

  // ── Contatti diretti e video ──────────────────────────────
  // Un solo ascoltatore per tutto il sito: ogni link email, telefono, WhatsApp o Calendly
  // diventa un evento contact_click, senza toccare i singoli componenti.
  useEffect(() => {
    if (!consented || !trackingAllowed()) return;

    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const link = target?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!link || isPrivatePath()) return;
      // I link con un evento dedicato (TrackedLink) restano solo con il loro evento
      if (link.dataset.gaEvent) return;
      const method = contactMethod(link.getAttribute('href') || '');
      if (method) trackEvent('contact_click', { contact_method: method });
    };

    // Solo i player con i controlli: i loop decorativi in autoplay non contano
    const userVideo = (e: Event): HTMLVideoElement | null => {
      const v = e.target;
      return v instanceof HTMLVideoElement && v.controls && !isPrivatePath() ? v : null;
    };
    const onPlay = (e: Event) => {
      const v = userVideo(e);
      if (!v || v.dataset.gaStarted) return;
      v.dataset.gaStarted = '1';
      trackEvent('video_start', videoParams(v));
    };
    const onTimeUpdate = (e: Event) => {
      const v = userVideo(e);
      if (!v || !v.duration || !isFinite(v.duration)) return;
      const percent = (v.currentTime / v.duration) * 100;
      for (const mark of [25, 50, 75]) {
        const key = `gaP${mark}` as const;
        if (percent >= mark && !v.dataset[key]) {
          v.dataset[key] = '1';
          trackEvent('video_progress', { ...videoParams(v), video_percent: mark });
        }
      }
    };
    const onEnded = (e: Event) => {
      const v = userVideo(e);
      if (!v || v.dataset.gaCompleted) return;
      v.dataset.gaCompleted = '1';
      trackEvent('video_complete', videoParams(v));
    };

    document.addEventListener('click', onClick, true);
    // Gli eventi dei video non risalgono il DOM: si ascoltano in fase di cattura
    document.addEventListener('play', onPlay, true);
    document.addEventListener('timeupdate', onTimeUpdate, true);
    document.addEventListener('ended', onEnded, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('play', onPlay, true);
      document.removeEventListener('timeupdate', onTimeUpdate, true);
      document.removeEventListener('ended', onEnded, true);
    };
  }, [consented]);

  // ── Microsoft Clarity ─────────────────────────────────────
  // Il banner chiede il consenso per le statistiche, non per la pubblicità: a Clarity si
  // passa il via per i suoi cookie (_clck, _clsk), che legano le pagine di una stessa visita,
  // e non per MUID (cookie pubblicitario Microsoft). Senza questo segnale, per chi visita
  // dall'Europa Clarity conta ogni pagina come una visita a sé: pagine per sessione sempre 1,
  // nessun utente di ritorno, nessun percorso tra le pagine.
  useEffect(() => {
    if (!consented) {
      // Consenso revocato dopo il caricamento: Clarity cancella i suoi cookie
      // e torna alla modalità senza cookie.
      if (typeof window !== 'undefined' && window.clarity) {
        window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
      }
      return;
    }
    if (CLARITY_PROJECT_ID === 'XXXXXXXXXX') return; // ID non configurato
    if (!trackingAllowed()) return;
    if (CLARITY_EXCLUDED_PATH.test(window.location.pathname)) return;

    const consentSignal = { ad_Storage: 'denied', analytics_Storage: 'granted' };
    if (document.getElementById('clarity-script')) {
      window.clarity?.('consentv2', consentSignal);
      return;
    }

    const clarityScript = document.createElement('script');
    clarityScript.id = 'clarity-script';
    clarityScript.textContent = `
      (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      })(window,document,"clarity","script","${CLARITY_PROJECT_ID}");
    `;
    document.head.appendChild(clarityScript);
    // Lo script qui sopra crea subito la coda window.clarity: il segnale viene letto
    // appena Clarity finisce di caricarsi.
    window.clarity?.('consentv2', consentSignal);
  }, [consented]);

  return null;
}

// ── Helper: eventi GA4 personalizzati ───────────────────────
// Uso: trackEvent('film_trailer_play', { film: 'stanza-247' })
export function trackEvent(eventName: string, params?: Record<string, string | number>) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, params);
  }
}
