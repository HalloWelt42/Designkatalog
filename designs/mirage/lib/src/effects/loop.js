// Dauerbewegung (Vorgabe 3.7: gsap.to mit repeat -1, yoyo): Leuchtflecken treiben, Abspiel-Dreieck pendelt,
// Sternchen dreht, Strichellinie wandert. Läuft über die Web Animations API mit den exakten Kurven aus easing.js.
// yoyo spielt jede zweite Runde rückwärts (wie GSAP), ohne yoyo springt die Bewegung an den Anfang zurück.
// Bei reduzierter Bewegung steht alles still.
//
//   <div use:loop={{ to: { x: 50, y: -30 }, duration: 8, ease: 'sine.inOut' }}>
//   <path use:loop={{ keyframes: [{ strokeDashoffset: 0 }, { strokeDashoffset: 20 }], duration: 1.5, ease: 'linear', yoyo: false }}>
import { cssEasing, prefersReducedMotion } from './easing.js';

/**
 * @typedef {{ x?: number, y?: number, scale?: number, rotate?: number }} Pose
 * @typedef {object} LoopOptions
 * @property {Pose} [to] Zielpose (Start ist die Ruhelage)
 * @property {Keyframe[]} [keyframes] freie Schlüsselbilder statt `to`, z. B. für strokeDashoffset
 * @property {number} [duration] Dauer einer Runde in s; Standard 1
 * @property {number} [delay] Verzögerung in s
 * @property {import('./easing.js').EaseName} [ease] Kurve; Standard 'sine.inOut'
 * @property {boolean} [yoyo] hin und her; Standard true
 * @property {boolean} [enabled] false hält die Bewegung an
 */

function poseTransform({ x = 0, y = 0, scale = 1, rotate = 0 }) {
  return `translate(${x}px, ${y}px) rotate(${rotate}deg) scale(${scale})`;
}

/**
 * @param {Element} node
 * @param {LoopOptions} options
 */
export function loop(node, options) {
  /** @type {Animation | null} */
  let animation = null;

  function start(settings) {
    animation?.cancel();
    animation = null;
    const { to, keyframes, duration = 1, delay = 0, ease = 'sine.inOut', yoyo = true, enabled = true } = settings ?? {};
    if (!enabled || prefersReducedMotion() || typeof node.animate !== 'function') return;
    const frames = keyframes ?? [{ transform: poseTransform({}) }, { transform: poseTransform(to ?? {}) }];
    animation = node.animate(frames, {
      duration: duration * 1000,
      delay: delay * 1000,
      easing: cssEasing(ease),
      iterations: Infinity,
      direction: yoyo ? 'alternate' : 'normal',
    });
  }

  start(options);
  return {
    update: start,
    destroy() {
      animation?.cancel();
    },
  };
}
