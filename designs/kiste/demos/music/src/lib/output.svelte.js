// Tonausgabe: spielt die eigene KI-Musik aus tools/demo-content/ton (tonFuer('musik')) zum Zustand des Abspielers und
// gibt ihm den Takt. Abspielen, Anhalten, Titelwechsel, Springen, Lautstärke und Stumm wirken auf den Ton; die Zeit des
// Abspielers läuft mit dem Ton (stockt der Ton beim Laden, steht auch die Anzeige). Jeder Beispieltitel spielt an seiner
// eigenen Stelle der Aufnahme. Ohne Ton (keiner hinterlegt, Laden gescheitert, vom Browser abgelehnt) läuft die Zeit über
// einen Zeitgeber weiter, und stoerung nennt den Grund. Bauweise wie die Tonausgabe der Musikdemo von Mirage.
import { untrack } from 'svelte';
import { stelleImTon, tonFuer } from '@designkatalog/demo-content';

/** Abstand in Sekunden, ab dem die Aufnahme der Anzeige folgt (Springen, Titelwechsel) statt umgekehrt. */
const SPRUNG = 1.5;
/** Größter Zeitschritt, der als laufende Wiedergabe gilt; größere Sprünge kommen vom Spulen. */
const SCHRITT_MAX = 2;

class Tonausgabe {
  /** true, solange der Ton spielt und die Zeit vorgibt; false: Zeitgeber ohne Ton */
  aktiv = $state(false);
  /** Klartext, warum kein Ton zu hören ist; leer, solange alles läuft */
  stoerung = $state('');
  /** Titel der Aufnahme, für die Anzeige im Abspieler */
  quelle = $state('');
}

export const ausgabe = new Tonausgabe();

/**
 * Verbindet den Abspieler mit dem Ton. Aufruf einmal beim Aufbau der App (registriert $effect-Blöcke).
 * @param {import('./player.svelte.js').player} player
 */
export function verbindeTon(player) {
  const ton = tonFuer('musik');
  if (!ton) {
    ausgabe.stoerung = 'Für diese Demo ist keine Aufnahme hinterlegt, die Wiedergabe läuft ohne Ton.';
    return;
  }
  ausgabe.quelle = ton.titel;
  const audio = new Audio();
  audio.preload = 'metadata';
  audio.loop = true;
  audio.src = ton.url;
  ausgabe.aktiv = true; // bis zu einer Störung gibt der Ton den Takt vor
  let zuletzt = 0;
  /** true, wenn die Aufnahme nicht lädt; eine Ablehnung des Browsers dagegen wird beim nächsten Abspielen neu versucht */
  let kaputt = false;

  const ziel = () => stelleImTon(player.key, player.position, ton.dauer);
  const abstand = (a, b) => {
    const d = Math.abs(a - b) % ton.dauer;
    return Math.min(d, ton.dauer - d);
  };
  const springe = () => {
    const t = ziel();
    audio.currentTime = t;
    zuletzt = t;
  };

  // Laufende Wiedergabe treibt die Zeit des Abspielers
  audio.addEventListener('timeupdate', () => {
    if (!player.playing || audio.paused) return;
    let schritt = audio.currentTime - zuletzt;
    if (schritt < 0) schritt += ton.dauer; // Aufnahme beginnt von vorn
    zuletzt = audio.currentTime;
    if (schritt > 0 && schritt < SCHRITT_MAX) player.tick(schritt);
  });
  // Hält der Browser oder das Gerät den Ton von sich aus an (Medientaste, Kopfhörer gezogen), hält auch der Abspieler an,
  // damit Anzeige und Ton nie auseinanderlaufen
  let selbstAngehalten = false;
  audio.addEventListener('pause', () => {
    if (selbstAngehalten) {
      selbstAngehalten = false;
      return;
    }
    if (player.playing && ausgabe.aktiv) player.playing = false;
  });
  audio.addEventListener('error', () => {
    kaputt = true;
    ausgabe.aktiv = false;
    ausgabe.stoerung = 'Die Aufnahme ließ sich nicht laden, die Wiedergabe läuft ohne Ton weiter.';
  });

  // Abspielen und Anhalten: hängt nur an player.playing, nicht an jedem Zeitschritt
  $effect(() => {
    if (!player.playing) {
      if (!audio.paused) {
        selbstAngehalten = true;
        audio.pause();
      }
      return;
    }
    if (kaputt) return;
    untrack(() => {
      ausgabe.aktiv = true;
      if (abstand(audio.currentTime, ziel()) > SPRUNG) springe();
    });
    audio.play().then(
      () => {
        ausgabe.stoerung = '';
      },
      (fehler) => {
        if (fehler?.name === 'AbortError') return; // durch Anhalten oder Titelwechsel überholt
        ausgabe.aktiv = false;
        ausgabe.stoerung = 'Der Browser hat den Ton nicht freigegeben, die Wiedergabe läuft ohne Ton weiter.';
      },
    );
  });

  // Titelwechsel und Springen: die Aufnahme folgt der Anzeige
  $effect(() => {
    const t = ziel();
    if (abstand(audio.currentTime, t) > SPRUNG) springe();
  });

  // Lautstärke und Stumm
  $effect(() => {
    audio.volume = player.muted ? 0 : Math.max(0, Math.min(1, player.volume / 100));
  });

  $effect(() => () => {
    selbstAngehalten = true;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
  });
}
