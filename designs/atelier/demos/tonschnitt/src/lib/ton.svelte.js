// Tonausgabe des Ton-Schnitts: spielt die gemeinsame Musikdemo (tonFuer('musik'), Bauweise wie die Tonausgabe der
// Musikdemos) an der Stelle, die der Abspielkopf über die Clips der hörbaren Spuren ergibt. Die Zeit gibt der Takt des
// Projekts vor; die Aufnahme folgt ihr und springt nach, wenn sie mehr als SPRUNG abweicht (Springen, Schnitt, Schleife).
// Stille (kein Clip, stumm, solo anderswo) hält den Ton an. Lautstärke aus Fader, Clip, Ein- und Ausblenden und Summe;
// Panorama über den Tonweg des Browsers, sobald er nach dem ersten Klick auf Abspielen bereitsteht.
// Lässt sich der Ton nicht spielen, läuft die Zeit weiter und ausgabe.stoerung nennt den Grund im Klartext.
import { tonFuer } from '@designkatalog/demo-content/ton';

/** Abweichung in Sekunden, ab der die Aufnahme dem Abspielkopf nachspringt */
const SPRUNG = 0.35;

class Tonausgabe {
  /** true, solange Ton spielen kann */
  bereit = $state(false);
  /** true, während gerade Ton erklingt */
  klingt = $state(false);
  /** Klartext, wenn der Ton nicht abgespielt werden kann */
  stoerung = $state('');
  titel = $state('');
}

export const ausgabe = new Tonausgabe();

/** @type {HTMLAudioElement | null} */
let audio = null;
/** @type {{ ctx: AudioContext, gain: GainNode, pan: StereoPannerNode } | null} */
let weg = null;
/** erst nach einer Handlung des Nutzers wieder versuchen, wenn der Browser abgelehnt hat */
let darfVersuchen = true;

/**
 * Nach einem Klick auf Abspielen aufrufen (Handlung des Nutzers): baut den Tonweg mit Panorama auf und erlaubt einen
 * neuen Versuch, falls der Browser zuvor abgelehnt hat.
 */
export function entsperren() {
  darfVersuchen = true;
  if (!audio || weg) return;
  try {
    const ctx = new AudioContext();
    const quelle = ctx.createMediaElementSource(audio);
    const gain = ctx.createGain();
    const pan = ctx.createStereoPanner();
    quelle.connect(gain).connect(pan).connect(ctx.destination);
    weg = { ctx, gain, pan };
  } catch {
    weg = null; // ohne Tonweg spielt der Ton weiter, nur ohne Panorama
  }
}

/** @param {import('./projekt.svelte.js').projekt} projekt */
export function verbindeTon(projekt) {
  const ton = tonFuer('musik');
  if (!ton) {
    ausgabe.stoerung = 'Für diese Seite ist keine Musikdemo hinterlegt, die Wiedergabe läuft ohne Ton.';
    return;
  }
  ausgabe.titel = ton.titel;
  audio = new Audio();
  audio.preload = 'auto';
  audio.src = ton.url;
  ausgabe.bereit = true;
  const a = audio;

  a.addEventListener('error', () => {
    ausgabe.bereit = false;
    ausgabe.klingt = false;
    ausgabe.stoerung = 'Die Musikdemo ließ sich nicht laden, die Wiedergabe läuft ohne Ton weiter.';
  });
  a.addEventListener('playing', () => (ausgabe.klingt = true));
  a.addEventListener('pause', () => (ausgabe.klingt = false));

  // Abspielen, Anhalten, Stille und Springen
  $effect(() => {
    const q = projekt.playing ? projekt.quelleJetzt : null;
    if (!q || !ausgabe.bereit) {
      if (!a.paused) a.pause();
      return;
    }
    if (Math.abs(a.currentTime - q.pos) > SPRUNG) a.currentTime = Math.min(q.pos, ton.dauer - 0.05);
    if (a.paused && darfVersuchen) {
      darfVersuchen = false;
      weg?.ctx.resume();
      a.play().then(
        () => {
          ausgabe.stoerung = '';
          darfVersuchen = true;
        },
        (fehler) => {
          if (fehler?.name === 'AbortError') {
            darfVersuchen = true; // durch Anhalten überholt
            return;
          }
          ausgabe.stoerung = 'Der Browser hat den Ton nicht freigegeben, die Wiedergabe läuft ohne Ton weiter. Abspielen erneut drücken.';
        },
      );
    }
  });

  // Lautstärke und Panorama
  $effect(() => {
    const q = projekt.quelleJetzt;
    const f = q ? q.faktor : 0;
    if (weg) {
      a.volume = 1;
      weg.gain.gain.value = f;
      weg.pan.pan.value = q ? q.pan / 100 : 0;
    } else {
      a.volume = Math.max(0, Math.min(1, f));
    }
  });

  $effect(() => () => {
    a.pause();
    a.removeAttribute('src');
    a.load();
    weg?.ctx.close();
    weg = null;
    audio = null;
  });
}
