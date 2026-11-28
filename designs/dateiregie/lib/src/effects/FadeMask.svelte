<script>
  // dateiregie/fade-mask - Ausblendmaske (Abschnitt 4, ergänzt): eine rollende Reihe blendet an der Kante, hinter der
  // noch Inhalt liegt, auf 24 px weich aus (mask-image). Am Anfang nur das Ende, nach dem Rollen auch der Anfang,
  // am Ende nur der Anfang; passt alles hinein, gibt es keine Maske und keinen Tab-Halt. Die Reihe rollt ohne Leiste
  // (Mausrad, Wischen, Pfeiltasten nach dem Fokus); der Fokus zeigt sich als Fläche, nie als Ring.
  // axis y für senkrechte Listen (Höhe setzt der Aufrufer). Sonst kürzt die Vorlage mit Auslassung (Truncate).
  import { FOCUS } from '../helpers/classes.js';

  /** @type {{ label: string, axis?: 'x' | 'y', class?: string, children: import('svelte').Snippet }} */
  let { label, axis = 'x', class: className = '', children } = $props();

  const KANTE = '24px';
  let before = $state(false);
  let after = $state(false);

  const mask = $derived.by(() => {
    const dir = axis === 'x' ? 'to right' : 'to bottom';
    if (before && after) return `linear-gradient(${dir}, transparent, #000 ${KANTE}, #000 calc(100% - ${KANTE}), transparent)`;
    if (after) return `linear-gradient(${dir}, #000 calc(100% - ${KANTE}), transparent)`;
    if (before) return `linear-gradient(${dir}, transparent, #000 ${KANTE})`;
    return undefined;
  });

  /** @param {HTMLElement} node */
  function watch(node) {
    const update = () => {
      const pos = axis === 'x' ? node.scrollLeft : node.scrollTop;
      const max = axis === 'x' ? node.scrollWidth - node.clientWidth : node.scrollHeight - node.clientHeight;
      before = pos > 1;
      after = pos < max - 1;
    };
    const observer = new ResizeObserver(update);
    observer.observe(node);
    for (const child of node.children) observer.observe(child);
    node.addEventListener('scroll', update, { passive: true });
    update();
    return {
      destroy() {
        observer.disconnect();
        node.removeEventListener('scroll', update);
      },
    };
  }
</script>

<!-- Rollfeld mit verborgenem Inhalt: per Tastatur erreichbar, damit es sich mit Pfeiltasten rollen lässt -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div
  data-el="dateiregie/fade-mask"
  role="region"
  aria-label={label}
  tabindex={before || after ? 0 : undefined}
  use:watch
  style:mask-image={mask}
  style:-webkit-mask-image={mask}
  class={[
    'min-w-0 rounded-dr-r2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
    axis === 'x' ? 'overflow-x-auto overflow-y-hidden' : 'overflow-y-auto overflow-x-hidden',
    FOCUS,
    className,
  ]}
>
  {@render children()}
</div>
