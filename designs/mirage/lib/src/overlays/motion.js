// Bewegung der Überlagerungen (Vorgabe 1.9 und 3.6): Kurven der Vorlage, Svelte-Übergänge,
// reduzierte Bewegung. Navigation und Überlagerungen nutzen dieselben Übergänge.

/** Kubische Bezierkurve wie in CSS (`cubic-bezier(x1, y1, x2, y2)`) als Funktion t -> Fortschritt. */
export function cubicBezier(x1, y1, x2, y2) {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  const sampleX = (t) => ((ax * t + bx) * t + cx) * t;
  const sampleY = (t) => ((ay * t + by) * t + cy) * t;
  const slopeX = (t) => (3 * ax * t + 2 * bx) * t + cx;

  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const error = sampleX(t) - x;
      if (Math.abs(error) < 1e-5) return sampleY(t);
      const slope = slopeX(t);
      if (Math.abs(slope) < 1e-6) break;
      t -= error / slope;
    }
    let low = 0;
    let high = 1;
    t = x;
    while (high - low > 1e-5) {
      if (sampleX(t) < x) low = t;
      else high = t;
      t = (low + high) / 2;
    }
    return sampleY(t);
  };
}

/** Kurven aus Vorgabe 1.9 */
export const ease = {
  standard: cubicBezier(0.4, 0, 0.2, 1),
  out: cubicBezier(0, 0, 0.2, 1),
  in: cubicBezier(0.4, 0, 1, 1),
};

/** true, wenn das System reduzierte Bewegung wünscht */
export function reducedMotion() {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Aufklappendes Panel (Nav-Dropdown, Aufklappmenü, Infofenster):
 * von `-translate-y-2 scale-y-90 opacity-0` zu Ruhe, Ursprung oben.
 * Eintritt 150 ms ease-out, Austritt 100 ms ease-in.
 */
export function dropdown(node, { duration = 150, easing = ease.out } = {}) {
  if (reducedMotion()) return { duration: 0 };
  return {
    duration,
    easing,
    css: (t) => `opacity: ${t}; transform: translateY(${(1 - t) * -0.5}rem) scaleY(${0.9 + 0.1 * t});`,
  };
}

/** Abdunklung: nur Deckkraft. Eintritt 300 ms ease-out, Austritt 200 ms ease-in. */
export function fade(node, { duration = 300, easing = ease.out } = {}) {
  if (reducedMotion()) return { duration: 0 };
  return { duration, easing, css: (t) => `opacity: ${t};` };
}

/** Dialog: `scale-95 opacity-0` zu Ruhe. Eintritt 300 ms ease-out, Austritt 200 ms ease-in. */
export function zoom(node, { duration = 300, easing = ease.out, start = 0.95 } = {}) {
  if (reducedMotion()) return { duration: 0 };
  return {
    duration,
    easing,
    css: (t) => `opacity: ${t}; transform: scale(${start + (1 - start) * t});`,
  };
}

/** Schublade: fährt von der Kante herein (rechts oder unten), dazu Deckkraft. */
export function slideFrom(node, { side = 'right', duration = 300, easing = ease.out } = {}) {
  if (reducedMotion()) return { duration: 0 };
  const axis = side === 'bottom' ? 'Y' : 'X';
  return {
    duration,
    easing,
    css: (t, u) => `opacity: ${0.4 + 0.6 * t}; transform: translate${axis}(calc(${u * 100}% + ${u * 0.75}rem));`,
  };
}

/** Auf- und Zuklappen der Höhe wie `x-collapse` (250 ms). */
export function collapse(node, { duration = 250, easing = ease.standard } = {}) {
  if (reducedMotion()) return { duration: 0 };
  const style = getComputedStyle(node);
  const height = parseFloat(style.height);
  const paddingTop = parseFloat(style.paddingTop);
  const paddingBottom = parseFloat(style.paddingBottom);
  const marginTop = parseFloat(style.marginTop);
  return {
    duration,
    easing,
    css: (t) =>
      `overflow: hidden; height: ${t * height}px; padding-top: ${t * paddingTop}px; padding-bottom: ${t * paddingBottom}px; margin-top: ${t * marginTop}px;`,
  };
}
