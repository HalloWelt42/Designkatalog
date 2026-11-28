#!/usr/bin/env node
// Baut je Design das Gesamtbild für die Startseite des Katalogs: die Vorschauseite des Designs (design.json "preview")
// auf dem Rechner (1440 x 900) und dem Telefon (382 x 779 unter der Statusleiste), eingesetzt in die Gerätebühne
// (buehne.html, 2400 x 1400, aufgenommen bis 1250),
// verkleinert auf 1600 Punkte Breite, je einmal hell und dunkel.
// Ergebnis: designs/<design>/preview-dark.png und preview-light.png (werden committet, der Bau kopiert sie).
//
//   node tools/build-pages.mjs                  # vorher: alle Seiten nach _site/ bauen
//   node tools/preview/build-previews.mjs        # alle Designs
//   node tools/preview/build-previews.mjs mirage # nur ein Design
//
// Browser: der geteilte unsichtbare Chrome (browser.mjs), nie ein eigener. Die Seiten liefert ein kurzer lokaler
// Dateiserver dieses Laufs aus (Module laden nicht über file://); er endet mit dem Skript.

import { createServer } from 'node:http';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join, normalize } from 'node:path';
import { oeffneSeite } from '/Users/alpha/Entwicklung/Werkzeuge/Appkern/oberflaeche/werkzeuge/browser.mjs';
import { ROOT, readDesigns } from '../designs.mjs';

const SITE = join(ROOT, '_site');
const BUEHNE = join(ROOT, 'tools', 'preview', 'buehne.html');
const ARBEIT = mkdtempSync(join(tmpdir(), 'designkatalog-vorschau-'));
const ZIELBREITE = 1600;
const nur = process.argv[2];

if (!existsSync(join(SITE, 'index.html'))) {
  console.error('Zuerst bauen: node tools/build-pages.mjs');
  process.exit(1);
}

const TYPEN = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.woff': 'font/woff', '.webmanifest': 'application/manifest+json' };

// /site/... aus _site, /arbeit/... aus dem Arbeitsordner, /buehne.html die Bühne
const server = createServer((req, res) => {
  const pfad = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let datei;
  if (pfad === '/buehne.html') datei = BUEHNE;
  else if (pfad.startsWith('/site/')) datei = join(SITE, normalize(pfad.slice(6)));
  else if (pfad.startsWith('/arbeit/')) datei = join(ARBEIT, normalize(pfad.slice(8)));
  if (datei && existsSync(datei) && statSync(datei).isDirectory()) datei = join(datei, 'index.html');
  if (!datei || !existsSync(datei)) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { 'content-type': TYPEN[extname(datei)] ?? 'application/octet-stream' }).end(readFileSync(datei));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const BASIS = `http://127.0.0.1:${server.address().port}`;

const browser = await oeffneSeite();
// Antworten kommen als { result } oder { error }
const seite = {
  rufe: async (method, params) => {
    const antwort = await browser.rufe(method, params);
    if (antwort.error) throw new Error(`${method}: ${antwort.error.message}`);
    return antwort.result;
  },
  beiEreignis: browser.beiEreignis,
  schliesse: browser.schliesse,
};
const warte = (ms) => new Promise((r) => setTimeout(r, ms));
const fehler = [];
seite.beiEreignis((m) => {
  if (m.method === 'Runtime.exceptionThrown') fehler.push(m.params.exceptionDetails.exception?.description ?? 'Fehler');
});
await seite.rufe('Page.enable');
await seite.rufe('Runtime.enable');

async function lade(url, wartezeit) {
  await seite.rufe('Page.navigate', { url });
  await warte(wartezeit);
}

// Bühne nur bis knapp unter den Bodenschatten aufnehmen
const BUEHNE_AUSSCHNITT = { x: 0, y: 0, width: 2400, height: 1250, scale: 1 };

async function foto(datei, ausschnitt = null) {
  const { data } = await seite.rufe('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: false,
    ...(ausschnitt ? { clip: ausschnitt } : {}),
  });
  writeFileSync(datei, Buffer.from(data, 'base64'));
}

async function geraet(breite, hoehe, telefon) {
  await seite.rufe('Emulation.setDeviceMetricsOverride', { width: breite, height: hoehe, deviceScaleFactor: 2, mobile: telefon });
  await seite.rufe('Emulation.setTouchEmulationEnabled', { enabled: telefon, maxTouchPoints: telefon ? 5 : 1 });
  await seite.rufe('Emulation.setEmulatedMedia', {
    features: [{ name: 'pointer', value: telefon ? 'coarse' : 'fine' }, { name: 'hover', value: telefon ? 'none' : 'hover' }],
  });
}


/** Ein Gesamtbild: Seite im Modus thema auf Rechner und Telefon, eingesetzt in die Bühne. */
async function aufnehmen(slug, base, demo, thema) {
  const url = `${BASIS}/site/designs/${slug}/${demo}/?aufnahme`;

  // Einstellungen für die Aufnahme setzen (Erscheinungsbild, 100 %, keine Namen)
  await lade(`${BASIS}/site/`, 300);
  await seite.rufe('Runtime.evaluate', {
    expression: `localStorage.setItem('designkatalog:prefs', JSON.stringify({ theme: '${thema}', scale: 1, names: false }))`,
  });

  await geraet(1440, 900, false);
  await lade(url, 3500);
  await foto(join(ARBEIT, `${slug}-${thema}-rechner.png`));

  await geraet(382, 779, true);
  await lade(url, 3500);
  await foto(join(ARBEIT, `${slug}-${thema}-telefon.png`));
  // Grundfarbe der Seite für die Statusleiste des Telefons
  const { result } = await seite.rufe('Runtime.evaluate', {
    expression: `getComputedStyle(document.body).backgroundColor`,
    returnByValue: true,
  });
  const grund = result.value;

  await seite.rufe('Emulation.setTouchEmulationEnabled', { enabled: false });
  await seite.rufe('Emulation.setDeviceMetricsOverride', { width: 2400, height: 1400, deviceScaleFactor: 1, mobile: false });
  await seite.rufe('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
  const dunkel = thema === 'dark';
  const buehne = new URLSearchParams({
    rechner: `/arbeit/${slug}-${thema}-rechner.png`,
    telefon: `/arbeit/${slug}-${thema}-telefon.png`,
    grund,
    schrift: dunkel ? '#ffffff' : '#111111',
  });
  await lade(`${BASIS}/buehne.html?${buehne}`, 300);
  await seite.rufe('Runtime.evaluate', { expression: 'window.bereit', awaitPromise: true });
  await warte(200);
  const gross = join(ARBEIT, `${slug}-${thema}-buehne.png`);
  await foto(gross, BUEHNE_AUSSCHNITT);
  await seite.rufe('Emulation.setDefaultBackgroundColorOverride', {});

  const ziel = join(base, `preview-${thema}.png`);
  execFileSync('sips', ['--resampleWidth', String(ZIELBREITE), gross, '--out', ziel], { stdio: 'ignore' });
  console.log(`${slug}: ${demo}, ${thema} -> designs/${slug}/preview-${thema}.png (${Math.round(statSync(ziel).size / 1024)} KB)`);
}

try {
  for (const { slug, base, manifest } of readDesigns()) {
    if (nur && slug !== nur) continue;
    const demo = manifest.preview ?? 'kitchensink';
    for (const thema of ['dark', 'light']) {
      await aufnehmen(slug, base, demo, thema);
    }
  }
  if (fehler.length) console.warn('Fehler in Seiten:\n' + [...new Set(fehler)].join('\n'));
} finally {
  await seite.schliesse();
  server.close();
  rmSync(ARBEIT, { recursive: true, force: true });
}
