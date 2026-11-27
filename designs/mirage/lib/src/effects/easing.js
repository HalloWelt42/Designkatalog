// Kurven der Vorlage (Vorgabe 3.7) als Funktionen t -> Wert, dazu die Umwandlung in CSS-Zeitfunktionen.
// GSAP-Kurven entsprechen den Funktionen aus svelte/easing, Motion-Kurven kommen direkt aus der Bibliothek motion.
// Für die Web Animations API wird jede Kurve als CSS linear() abgetastet; ältere Browser bekommen die
// cubic-bezier-Näherung aus der Vorgabe.
import { linear, quadOut, cubicOut, quartOut, circOut, sineInOut, quadInOut } from 'svelte/easing';
import { easeOut as motionEaseOut, backOut as motionBackOut, circOut as motionCircOut } from 'motion';

/** GSAP back.out(s): 1 + (s + 1)(t - 1)^3 + s(t - 1)^2 */
export function backOutWith(s) {
  return (t) => 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2);
}

/** Feder stiffness 100, damping 20, Masse 1: kritisch gedämpft, auf 0.7 s abgebildet (Vorgabe 3.7). */
function criticalSpring(t) {
  const w = 7; // Eigenkreisfrequenz 10/s mal 0.7 s
  const value = (p) => 1 - (1 + w * p) * Math.exp(-w * p);
  return value(t) / value(1);
}

/**
 * Alle Kurven der Vorgabe. Schlüssel wie in der Vorlage geschrieben.
 * @type {Record<string, { fn: (t: number) => number, bezier: string }>}
 */
export const EASINGS = {
  linear: { fn: linear, bezier: 'linear' },
  'power1.out': { fn: quadOut, bezier: 'cubic-bezier(.25,.46,.45,.94)' },
  'power2.out': { fn: cubicOut, bezier: 'cubic-bezier(.215,.61,.355,1)' },
  'power3.out': { fn: quartOut, bezier: 'cubic-bezier(.165,.84,.44,1)' },
  'circ.out': { fn: circOut, bezier: 'cubic-bezier(.075,.82,.165,1)' },
  'back.out(1.2)': { fn: backOutWith(1.2), bezier: 'cubic-bezier(.34,1.35,.64,1)' },
  'back.out(1.4)': { fn: backOutWith(1.4), bezier: 'cubic-bezier(.34,1.45,.64,1)' },
  'back.out(2)': { fn: backOutWith(2), bezier: 'cubic-bezier(.34,1.7,.64,1)' },
  'sine.inOut': { fn: sineInOut, bezier: 'cubic-bezier(.37,0,.63,1)' },
  'power1.inOut': { fn: quadInOut, bezier: 'cubic-bezier(.455,.03,.515,.955)' },
  easeOut: { fn: motionEaseOut, bezier: 'cubic-bezier(0,0,.58,1)' },
  circOut: { fn: motionCircOut, bezier: 'cubic-bezier(.075,.82,.165,1)' },
  backOut: { fn: motionBackOut, bezier: 'cubic-bezier(.33,1.53,.69,.99)' },
  spring: { fn: criticalSpring, bezier: 'cubic-bezier(0,0,.2,1)' },
};

/** @typedef {keyof typeof EASINGS} EaseName */

const SAMPLES = 40;
const cache = new Map();
let linearSupported;

function supportsLinear() {
  if (linearSupported === undefined) {
    linearSupported = typeof CSS !== 'undefined' && CSS.supports('animation-timing-function', 'linear(0, 1)');
  }
  return linearSupported;
}

/** Tastet eine Kurve als CSS linear() ab. */
export function toLinear(fn) {
  const points = [];
  for (let i = 0; i <= SAMPLES; i += 1) points.push(Math.round(fn(i / SAMPLES) * 10000) / 10000);
  return `linear(${points.join(', ')})`;
}

/**
 * CSS-Zeitfunktion für die Web Animations API.
 * @param {EaseName | ((t: number) => number)} ease
 */
export function cssEasing(ease) {
  if (typeof ease === 'function') return supportsLinear() ? toLinear(ease) : 'ease-out';
  const entry = EASINGS[ease] ?? EASINGS['power2.out'];
  if (!supportsLinear()) return entry.bezier;
  if (!cache.has(ease)) cache.set(ease, toLinear(entry.fn));
  return cache.get(ease);
}

/** true, wenn das System reduzierte Bewegung wünscht. */
export function prefersReducedMotion() {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}
