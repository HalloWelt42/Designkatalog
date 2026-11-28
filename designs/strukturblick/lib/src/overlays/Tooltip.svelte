<script>
  // strukturblick/tooltip - Kurzinfo (Vorgabe H3, Form .tb-tipp): erhaben schwebend, 4 px 8 px, Etikettgröße,
  // --sb-text-2, optional mit Tasten. Steht 4 px unter dem Auslöser, ohne Pfeil, bleibt im Fenster.
  // Erscheint nach 500 ms Verweilen mit dem Zeiger oder sofort beim Tastaturfokus; Verlassen, Fokusverlust und
  // Escape blenden sie aus. Der Auslöser kommt als Snippet und bekommt aria-describedby zum Ausbreiten:
  //   <Tooltip text="Spalte sortieren">{#snippet children(attrs)}<IconButton {...attrs} ... />{/snippet}</Tooltip>
  // open hält sie sichtbar (Musterfläche).
  import Kbd from '../content/Kbd.svelte';
  import { keepInViewport } from '../helpers/viewport.js';
  import { LAYER, TOOLTIP } from './classes.js';

  /**
   * @type {{
   *   text: string, keys?: string[], open?: boolean, delay?: number, align?: 'start' | 'center' | 'end',
   *   children: import('svelte').Snippet<[{ 'aria-describedby': string }]>, class?: string
   * }}
   */
  let { text, keys, open = false, delay = 500, align = 'start', children, class: className = '' } = $props();

  const id = $props.id();
  let shown = $state(false);
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let timer;
  const visible = $derived(open || shown);
  const aligns = { start: 'left-0', center: 'left-1/2 -translate-x-1/2', end: 'right-0' };

  function later() {
    clearTimeout(timer);
    timer = setTimeout(() => (shown = true), delay);
  }
  function now() {
    clearTimeout(timer);
    shown = true;
  }
  function hide() {
    clearTimeout(timer);
    shown = false;
  }
  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (event.key === 'Escape' && shown) {
      event.stopPropagation();
      hide();
    }
  }

  $effect(() => () => clearTimeout(timer));
</script>

<span
  data-el="strukturblick/tooltip"
  class={['relative inline-flex', className]}
  role="presentation"
  onpointerenter={later}
  onpointerleave={hide}
  onfocusin={(e) => (/** @type {HTMLElement} */ (e.target).matches(':focus-visible') ? now() : undefined)}
  onfocusout={hide}
  {onkeydown}
>
  {@render children({ 'aria-describedby': id })}
  <span
    {id}
    role="tooltip"
    hidden={!visible}
    use:keepInViewport={{ open: visible }}
    class={['pointer-events-none absolute top-[calc(100%+0.25rem)] inline-flex items-center gap-2', aligns[align], LAYER.floating, TOOLTIP]}
  >
    {text}
    {#if keys}<Kbd {keys} />{/if}
  </span>
</span>
