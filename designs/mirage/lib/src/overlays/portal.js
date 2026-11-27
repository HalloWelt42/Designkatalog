// Hängt ein Element an das Ende von <body>, damit Überlagerungen über allem liegen
// und von keinem `overflow` oder Stapelkontext der Umgebung beschnitten werden.

/** @param {HTMLElement} node @param {string | HTMLElement} [target] */
export function portal(node, target = 'body') {
  const host = typeof target === 'string' ? document.querySelector(target) : target;
  host?.appendChild(node);
  return {
    destroy() {
      node.remove();
    },
  };
}
