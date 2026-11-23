import { NextResponse } from 'next/server';
import sitemap from '@/app/sitemap';

// IndexNow: avvisa Bing (e gli altri motori che lo usano) delle pagine nuove o modificate.
// Lo chiama ogni mattina il cron di Vercel (vercel.json). Segnala gli URL della sitemap con
// un lastmod nelle ultime 72 ore: articoli (date / dateModified) e pagine in src/data/lastModified.ts.
// Con un cron giornaliero ogni modifica viene segnalata fino a 3 volte: se un invio va storto,
// quello del giorno dopo recupera. Reinviare lo stesso URL non è un problema per IndexNow.
// Prova senza inviare nulla: /api/indexnow?dry=1 (aggiungere &hours=720 per vedere l'ultimo mese).
// Invio manuale: Vercel → progetto → Schedules → Cron Jobs → "Run" sulla riga /api/indexnow.
// Ogni esecuzione scrive una riga "[indexnow]" nei log di Vercel (Logs, cerca "indexnow").
// Google non usa IndexNow: per Google restano sitemap e Search Console.
// v0.9.34: finestra 48 → 72 ore, invio diretto a Bing, log di ogni esecuzione (anche se rifiutata).

export const dynamic = 'force-dynamic';

const HOST = 'pieroperilli.com';
const KEY = '110ba79e2e85c790ca1ed6ec954f4542'; // stesso valore del file public/110ba79e2e85c790ca1ed6ec954f4542.txt
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://www.bing.com/indexnow'; // Bing condivide gli URL con gli altri motori IndexNow
const DEFAULT_HOURS = 72;

type AuthCheck = { ok: boolean; reason: string };

function checkAuth(request: Request): AuthCheck {
  const secret = process.env.CRON_SECRET;
  const ua = request.headers.get('user-agent') || '';
  if (secret) {
    const ok = request.headers.get('authorization') === `Bearer ${secret}`;
    return { ok, reason: ok ? 'cron_secret' : request.headers.has('authorization') ? 'cron_secret_mismatch' : 'cron_secret_missing_header' };
  }
  const ok = ua.toLowerCase().includes('vercel-cron');
  return { ok, reason: ok ? 'user_agent' : 'user_agent_not_cron' };
}

function log(data: Record<string, unknown>) {
  // Una riga JSON per esecuzione: facile da cercare nei log di Vercel. Nessun segreto nei log.
  console.log(`[indexnow] ${JSON.stringify(data)}`);
}

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const dryRun = params.get('dry') === '1';
  const requested = Number(params.get('hours'));
  const hours = Number.isFinite(requested) && requested > 0 ? Math.min(requested, 24 * 30) : DEFAULT_HOURS;
  const ua = (request.headers.get('user-agent') || '').slice(0, 80);

  if (!dryRun) {
    const auth = checkAuth(request);
    if (!auth.ok) {
      log({ result: 'unauthorized', reason: auth.reason, ua });
      return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
    }
  }

  const now = Date.now();
  const since = now - hours * 60 * 60 * 1000;
  const urlList = sitemap()
    .filter((entry) => {
      if (!entry.lastModified) return false;
      const t = new Date(entry.lastModified).getTime();
      return t >= since && t <= now;
    })
    .map((entry) => entry.url);

  if (dryRun) {
    return NextResponse.json({ dryRun, hours, submitted: 0, urlList });
  }

  if (urlList.length === 0) {
    log({ result: 'nothing_to_send', hours });
    return NextResponse.json({ dryRun, hours, submitted: 0, urlList });
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
      signal: AbortSignal.timeout(10000),
    });
    // 200 = ricevuti, 202 = ricevuti in attesa di verifica della chiave. Altri codici = problema.
    const body = res.ok ? '' : (await res.text().catch(() => '')).slice(0, 300);
    log({ result: res.ok ? 'sent' : 'rejected', status: res.status, count: urlList.length, urlList, body });
    return NextResponse.json({ status: res.status, submitted: urlList.length, urlList }, { status: res.ok ? 200 : 502 });
  } catch (err) {
    log({ result: 'unreachable', error: String(err).slice(0, 200), count: urlList.length });
    return NextResponse.json({ error: 'indexnow_unreachable', urlList }, { status: 502 });
  }
}
