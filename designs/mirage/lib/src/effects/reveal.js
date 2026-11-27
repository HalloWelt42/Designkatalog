// Gemeinsame Einblendung beim Laden oder beim Hereinrollen (Vorgabe 3.7).
// Entspricht motion.inView + gsap.fromTo / motion.animate der Vorlage: einmalig, sobald ein Teil sichtbar ist,
// von Versatz, Größe, Drehung und Deckkraft zum Ruhezustand. Der Anfangszustand wird sofort beim Einhängen
// gesetzt (vor dem ersten Zeichnen), bei reduzierter Bewegung bleibt alles sofort im Endzustand.
//
// Als Svelte-Aktion:   <div use:reveal={{ y: 10, duration: 0.5, ease: 'power2.out' }}>
// Als Attachment:      <div {@attach revealing({ x: -10 })}>
// Kinder gestaffelt:   <ul use:reveal={{ targets: 'children', y: 10, stagger: 0.1, ease: 'backOut' }}>
import { cssEasing, prefersReducedMotion } from './easing.js';

/**
 * @typedef {object} RevealOptions
 * @property {number} [x] Versatz waagrecht in px (Start)
 * @property {number} [y] Versatz senkrecht in px (Start)
 * @property {number} [scale] Startgröße (1 = unverändert)
 * @property {number} [rotate] Startdrehung in Grad
 * @property {boolean} [fade] Deckkraft 0 -> 1 (autoAlpha); Standard true
 * @property {number} [duration] Dauer in s; Standard 0.7
 * @property {number} [delay] Verzögerung in s; Standard 0
 * @property {number} [stagger] Staffel je Kind in s (nur mit targets 'children')
 * @property {'self' | 'children'} [targets] das Element selbst oder seine direkten Kinder
 * @property {import('./easing.js').EaseName | ((t: number) => number)} [ease] Kurve; Standard 'power2.out'
 * @property {'view' | 'load'} [trigger] beim Hereinrollen (Standard) oder sofort beim Laden
 * @property {number} [amount] Anteil, der sichtbar sein muss (0 = sobald ein Teil sichtbar ist)
 * @property {boolean} [enabled] false lässt das Element unangetastet
 */

const DEFAULTS = {
  fade: true,
  duration: 0.7,
  delay: 0,
  stagger: 0,
  targets: 'self',
  ease: 'power2.out',
  trigger: 'view',
  amount: 0,
  enabled: true,
};

/** Startwert der Verschiebung als CSS transform. */
function fromTransform({ x = 0, y = 0, scale = 1, rotate = 0 }) {
  const parts = [];
  if (x || y) parts.push(`translate(${x}px, ${y}px)`);
  if (rotate) parts.push(`rotate(${rotate}deg)`);
  if (scale !== 1) parts.push(`scale(${scale})`);
  return parts.length ? parts.join(' ') : 'none';
}

/**
 * @param {HTMLElement} node
 * @param {RevealOptions} [options]
 */
export function reveal(node, options = {}) {
  const given = Object.fromEntries(Object.entries(options).filter(([, value]) => value !== undefined));
  const settings = { ...DEFAULTS, ...given };
  if (!settings.enabled || prefersReducedMotion() || typeof window === 'undefined') {
    return { update() {}, destroy() {} };
  }

  const transform = fromTransform(settings);
  /** @type {HTMLElement[]} */
  const targets = settings.targets === 'children' ? /** @type {HTMLElement[]} */ (Array.from(node.children)) : [node];
  /** @type {Animation[]} */
  const running = [];
  let observer = null;

  const clear = (el) => {
    el.style.removeProperty('opacity');
    el.style.removeProperty('visibility');
    el.style.removeProperty('transform');
  };

  // Anfangszustand sofort setzen, damit nichts aufblitzt
  for (const el of targets) {
    if (settings.fade) {
      el.style.opacity = '0';
      el.style.visibility = 'hidden';
    }
    if (transform !== 'none') el.style.transform = transform;
  }

  function play() {
    const easing = cssEasing(settings.ease);
    targets.forEach((el, i) => {
      const from = { transform };
      const to = { transform: 'none' };
      if (settings.fade) {
        from.opacity = 0;
        to.opacity = 1;
        el.style.visibility = 'visible';
      }
      const animation = el.animate([from, to], {
        duration: settings.duration * 1000,
        delay: (settings.delay + i * settings.stagger) * 1000,
        easing,
        fill: 'both',
      });
      running.push(animation);
      animation.finished
        .then(() => {
          clear(el);
          animation.cancel();
        })
        .catch(() => {});
    });
  }

  if (settings.trigger === 'load' || typeof IntersectionObserver === 'undefined') {
    play();
  } else {
    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer?.disconnect();
          observer = null;
          play();
        }
      },
      { threshold: settings.amount },
    );
    observer.observe(node);
  }

  return {
    update() {},
    destroy() {
      observer?.disconnect();
      for (const animation of running) animation.cancel();
      for (const el of targets) clear(el);
    },
  };
}

/**
 * Dieselbe Einblendung als Attachment ({@attach revealing({...})}).
 * @param {RevealOptions} [options]
 */
export function revealing(options = {}) {
  return (/** @type {HTMLElement} */ node) => reveal(node, options).destroy;
}

/**
 * Verzögerung für gestaffelte Einzelkarten, die nach `wrap` Karten wieder bei 0 beginnt
 * (Mauerwerk der Startseite: 0, 0.1, ... 0.9 s, dann von vorn).
 * @param {number} index
 * @param {number} [step]
 * @param {number} [wrap]
 */
export function wrappedDelay(index, step = 0.1, wrap = 10) {
  return (index % wrap) * step;
}
