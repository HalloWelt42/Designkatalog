// Einblenden beim Scrollen (Fußleiste, Vorgabe 3.7): Element oder seine Kinder blenden ein,
// sobald sie sichtbar werden, mit Versatz und Staffel. Bei reduzierter Bewegung bleibt alles ruhig sichtbar.
import { reducedMotion } from '../overlays/motion.js';

/** Kurven aus Vorgabe 3.7 */
export const revealEase = {
  circOut: 'cubic-bezier(.075, .82, .165, 1)',
  backOut: 'cubic-bezier(.33, 1.53, .69, .99)',
  power1Out: 'cubic-bezier(.25, .46, .45, .94)',
};

/**
 * @param {HTMLElement} node
 * @param {{ x?: number, y?: number, duration?: number, easing?: string, stagger?: number, children?: boolean, enabled?: boolean }} options
 */
export function reveal(node, options = {}) {
  const { x = 0, y = 0, duration = 700, easing = revealEase.circOut, stagger = 0, children = false, enabled = true } = options;
  if (!enabled || reducedMotion() || typeof IntersectionObserver === 'undefined') return {};

  const targets = /** @type {HTMLElement[]} */ (children ? [...node.children] : [node]);
  for (const el of targets) el.style.opacity = '0';

  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      targets.forEach((el, i) => {
        el.animate(
          [
            { opacity: 0, translate: `${x}px ${y}px` },
            { opacity: 1, translate: '0 0' },
          ],
          { duration, easing, delay: i * stagger * 1000, fill: 'backwards' },
        );
        el.style.opacity = '';
      });
    },
    { threshold: 0.1 },
  );
  observer.observe(node);

  return {
    destroy() {
      observer.disconnect();
      for (const el of targets) el.style.opacity = '';
    },
  };
}
