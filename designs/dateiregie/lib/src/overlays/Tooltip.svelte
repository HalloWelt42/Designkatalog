<script>
  // dateiregie/tooltip - Kurzinfo (Abschnitt 4, G3): Grund --dr-text, Schrift --dr-hg, 13 px, Innenrand 4 px 8 px,
  // Ecke 4 px, höchstens 20rem, 6 px vom Auslöser. Erscheint beim Tastaturfokus sofort und beim Verweilen mit dem
  // Zeiger nach 400 ms, ohne Bewegung; Verlassen, Fokusverlust und Escape blenden sie aus. Bleibt im Fenster.
  // Der Auslöser kommt als Snippet und bekommt aria-describedby:
  //   <Tooltip text="Darstellung und Leitstelle" shortcut="⌘,">{#snippet children(attrs)}<IconButton {...attrs} />{/snippet}</Tooltip>
  // reason: Sperrgrund an einem gesperrten Teil. Gesperrte Knöpfe nehmen keinen Fokus und keinen Zeiger; darum wird
  // die Hülle selbst fokussierbar und trägt den Grund, damit er mit Tastatur und Zeiger erreichbar ist.
  // open hält sie sichtbar (Musterfläche).
  import { keepInViewport } from '../helpers/viewport.js';
  import { LAYER, TOOLTIP } from './classes.js';

  /**
   * @type {{
   *   text: string, shortcut?: string, reason?: boolean, open?: boolean, delay?: number,
   *   placement?: 'bottom' | 'top', align?: 'start' | 'center' | 'end',
   *   children: import('svelte').Snippet<[{ 'aria-describedby': string }]>, class?: string
   * }}
   */
  let {
    text,
    shortcut,
    reason = false,
    open = false,
    delay = 400,
    placement = 'bottom',
    align = 'start',
    children,
    class: className = '',
  } = $props();

  const id = $props.id();
  let shown = $state(false);
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let timer;
  const visible = $derived(open || shown);
  const aligns = { start: 'left-0', center: 'left-1/2 -translate-x-1/2', end: 'right-0' };
  const placements = { bottom: 'top-[calc(100%+6px)]', top: 'bottom-[calc(100%+6px)]' };

  function later() {
    clearTimeout(timer);
    timer = setTimeout(() => (shown = true), delay);
  }
  function hide() {
    clearTimeout(timer);
    shown = false;
  }
  /** @param {FocusEvent} event */
  function onfocusin(event) {
    const target = /** @type {HTMLElement} */ (event.target);
    if (target.matches(':focus-visible')) {
      clearTimeout(timer);
      shown = true;
    }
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

<!-- Sperrgrund: gesperrte Knöpfe nehmen keinen Fokus, darum trägt die Hülle Fokus und Beschreibung -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<span
  data-el="dateiregie/tooltip"
  class={['relative inline-flex max-w-full', reason && 'rounded-dr-r2 dr-fokus [&>*]:pointer-events-none', className]}
  role={reason ? 'note' : 'presentation'}
  tabindex={reason ? 0 : undefined}
  aria-describedby={reason ? id : undefined}
  onpointerenter={later}
  onpointerleave={hide}
  {onfocusin}
  onfocusout={hide}
  {onkeydown}
>
  {@render children({ 'aria-describedby': id })}
  <span
    {id}
    role="tooltip"
    hidden={!visible}
    use:keepInViewport={{ open: visible }}
    class={['pointer-events-none absolute', placements[placement], aligns[align], LAYER.floating, TOOLTIP]}
  >
    {text}{#if shortcut}<span class="dr-zahl ml-2 whitespace-nowrap opacity-80">{shortcut}</span>{/if}
  </span>
</span>
