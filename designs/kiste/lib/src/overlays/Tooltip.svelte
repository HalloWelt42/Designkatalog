<script>
  // kiste/tooltip - Schwebehinweis (.r-schwebehinweis, C9): Tintenfläche, höchstens 280 breit, Schrift klein,
  // Zeilenhöhe 1,4, Schatten Karte. Erscheint beim Überfahren (nach delay ms) und beim Fokus des Auslösers (children),
  // verschwindet beim Verlassen und mit Esc. Liegt in der obersten Ebene, damit nichts sie abschneidet, auf der
  // bevorzugten Seite (side: bottom, top, left, right) und weicht ohne Platz auf die Gegenseite aus; align end öffnet nach links (am rechten Rand). Der Auslöser bekommt
  // aria-describedby. Auch für Sperrgründe: ein gesperrter Knopf nimmt keine Zeiger an, der Hinweis hängt deshalb am
  // umgebenden Rahmen und nennt den Grund (zusätzlich zur sichtbaren Zeile DisabledReason). Am Telefon gibt es kein
  // Überfahren (5.2): dort tritt der Hilfepunkt an seine Stelle. preview zeigt ihn dauerhaft in einer Musterfläche.
  import { keepInViewport, topLayer } from '../helpers/viewport.js';
  import { TOOLTIP } from './classes.js';

  /**
   * @type {{ text: string, align?: 'start' | 'end', side?: 'bottom' | 'top' | 'left' | 'right', delay?: number, preview?: boolean, class?: string,
   *   children: import('svelte').Snippet }}
   */
  let { text, align = 'start', side = 'bottom', delay = 300, preview = false, class: className = '', children } = $props();

  const id = $props.id();
  /** @type {HTMLElement | undefined} */
  let wrap = $state();
  let shown = $state(false);
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let timer;

  const show = (wait = 0) => {
    clearTimeout(timer);
    timer = setTimeout(() => (shown = true), wait);
  };
  const hide = () => {
    clearTimeout(timer);
    shown = false;
  };

  // Beschreibung am ersten bedienbaren Teil des Auslösers
  $effect(() => {
    const target = wrap?.querySelector('a, button, input, select, textarea, [tabindex]');
    if (!target) return;
    const before = target.getAttribute('aria-describedby');
    target.setAttribute('aria-describedby', [before, `${id}-hinweis`].filter(Boolean).join(' '));
    return () => (before ? target.setAttribute('aria-describedby', before) : target.removeAttribute('aria-describedby'));
  });

  $effect(() => () => clearTimeout(timer));

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (event.key === 'Escape' && shown) {
      event.stopPropagation();
      hide();
    }
  }
  // seitliche Lage in der Musterfläche (ohne oberste Ebene); oben und unten richten sich nach align
  const PREVIEW_SIDE = { left: 'top-0 right-full mr-1.5', right: 'top-0 left-full ml-1.5' };
</script>

<!-- Der Rahmen fängt Überfahren und Fokus des Auslösers; bedient wird der Auslöser selbst -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<span
  bind:this={wrap}
  data-el="kiste/tooltip"
  class={['relative inline-flex max-w-full', className]}
  onpointerenter={(e) => e.pointerType === 'mouse' && show(delay)}
  onpointerleave={hide}
  onfocusin={() => show()}
  onfocusout={hide}
  {onkeydown}
>
  {@render children()}
  {#if preview}
    <span id="{id}-hinweis" role="tooltip" class={[TOOLTIP, 'absolute w-max', side === 'bottom' || side === 'top' ? [side === 'top' ? 'bottom-full mb-1.5' : 'top-full mt-1.5', align === 'end' ? 'right-0' : 'left-0'] : PREVIEW_SIDE[side]]}>{text}</span>
  {:else if shown}
    <span
      id="{id}-hinweis"
      role="tooltip"
      use:topLayer
      use:keepInViewport={{ anchor: wrap, axis: 'both', align, side }}
      class={[TOOLTIP, 'fixed inset-auto h-fit w-max']}>{text}</span
    >
  {:else}
    <span id="{id}-hinweis" class="ki-nur-vorleser">{text}</span>
  {/if}
</span>
