// Tonausgabe: spielt die zentrale Musikdemo (tools/demo-content/ton, HELF-292) zum Zustand des Abspielers und gibt ihm den Takt.
// Abspielen, Anhalten, Titelwechsel, Springen, Lautstärke und Stumm wirken auf den Ton; die Zeit des Abspielers läuft mit
// dem Ton weiter (stockt der Ton beim Laden, steht auch die Anzeige). Jeder Beispieltitel spielt an seiner eigenen Stelle
// der Aufnahme. Lässt sich der Ton nicht abspielen, läuft die Zeit wie zuvor über einen Takt ohne Ton weiter.
import { stelleImTon, tonFuer } from '@designkatalog/demo-content/ton';

/** Abstand in Sekunden, ab dem die Aufnahme der Anzeige folgt (Springen, Titelwechsel) statt umgekehrt. */
const SPRUNG = 1.5;
/** Größter Zeitschritt, der als laufende Wiedergabe gilt; größere Sprünge kommen vom Spulen. */
const SCHRITT_MAX = 2;

class Tonausgabe {
  /** true, solange der Ton spielt und die Zeit vorgibt; false: Takt ohne Ton (kein Ton vorhanden oder abgelehnt) */
  aktiv = $state(false);
  /** Klartext, wenn der Ton nicht abgespielt werden konnte */
  stoerung = $state('');
}

export const ausgabe = new Tonausgabe();

/**
 * Verbindet den Abspieler mit dem Ton. Aufruf einmal beim Aufbau der App (registriert $effect-Blöcke).
 * @param {import('./player.svelte.js').player} player
 */
export function verbindeTon(player) {
  const ton = tonFuer('musik');
  if (!ton) return;
  const audio = new Audio();
  audio.preload = 'metadata';
  audio.loop = true;
  audio.src = ton.url;
  ausgabe.aktiv = true; // bis zu einer Störung gibt der Ton den Takt vor
  let zuletzt = 0;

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
  audio.addEventListener('error', () => {
    ausgabe.aktiv = false;
    ausgabe.stoerung = 'Die Musikdemo ließ sich nicht laden, die Wiedergabe läuft ohne Ton weiter.';
  });

  // Abspielen und Anhalten
  $effect(() => {
    if (!player.playing) {
      audio.pause();
      return;
    }
    if (abstand(audio.currentTime, ziel()) > SPRUNG) springe();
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
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
  });
}
