<script>
  // kiste/popover - kleines Infofenster (Abschnitt 4, 5.6 Schriftgröße im Seitenfuß): Fläche --ki-papier-weich mit
  // Rand, Ecke 4, Schatten Karte, höchstens 20rem breit, in der obersten Ebene am Auslöser auf der bevorzugten Seite
  // (side: bottom, top, left, right, ohne Platz auf der Gegenseite; align end rechtsbündig), im Fenster gehalten (keepInViewport). Kopf mit Titel (Titelschrift 3) und Schließen,
  // darunter der Inhalt (children) und wahlweise Handlungen (actions). Der Auslöser kommt als Snippet trigger und
  // bekommt { open, toggle, id }: er setzt aria-expanded und aria-controls. Öffnen setzt den Fokus ins Infofenster,
  // Esc, Schließen und ein Druck außerhalb schließen, der Fokus kehrt zum Auslöser zurück. Nicht modal: die Seite
  // bleibt bedienbar. preview zeigt es offen unter dem Auslöser in einer Musterfläche.
  import CloseButton from '../actions/CloseButton.svelte';
  import { keepInViewport, topLayer } from '../helpers/viewport.js';
  import { onPointerOutside } from '../helpers/focus.js';
  import { POPOVER } from './classes.js';

  /**
   * @type {{ title: string, open?: boolean, align?: 'start' | 'end', side?: 'bottom' | 'top' | 'left' | 'right', preview?: boolean, onclose?: () => void, class?: string,
   *   trigger: import('svelte').Snippet<[{ open: boolean, toggle: () => void, id: string }]>,
   *   children: import('svelte').Snippet, actions?: import('svelte').Snippet }}
   */
  let { title, open = $bindable(false), align = 'start', side = 'bottom', preview = false, onclose, class: className = '', trigger, children, actions } = $props();

  const id = $props.id();
  /** @type {HTMLElement | undefined} */
  let wrap = $state();
  /** @type {HTMLElement | undefined} */
  let panel = $state();

  function close(refocus = true) {
    if (!open) return;
    open = false;
    onclose?.();
    if (refocus) /** @type {HTMLElement | null | undefined} */ (wrap?.querySelector('[aria-controls]'))?.focus();
  }
  const toggle = () => (open ? close() : (open = true));

  $effect(() => {
    if (!open || preview || !panel) return;
    const node = panel;
    queueMicrotask(() => node.focus());
    return onPointerOutside(() => [node, wrap], () => close(false));
  });

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    event.stopPropagation();
    close();
  }
  // seitliche Lage in der Musterfläche (ohne oberste Ebene); oben und unten richten sich nach align
  const PREVIEW_SIDE = { left: 'top-0 right-full mr-1.5', right: 'top-0 left-full ml-1.5' };
</script>

{#snippet body()}
  <div class="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
    <h3 id="{id}-titel" class="text-ki-titel-3 leading-tight">{title}</h3>
    <CloseButton size="sm" class="-mt-1 -mr-1" onclick={() => close()} />
  </div>
  <div class="grid gap-2 text-ki-klein text-ki-tinte-weich">{@render children()}</div>
  {#if actions}<div class="flex flex-wrap items-center justify-end gap-2 pt-1">{@render actions()}</div>{/if}
{/snippet}

<span bind:this={wrap} data-el="kiste/popover" class={['relative inline-flex max-w-full', className]}>
  {@render trigger({ open, toggle, id: `${id}-fenster` })}
  {#if open && preview}
    <div id="{id}-fenster" role="dialog" aria-labelledby="{id}-titel" class={[POPOVER, 'absolute z-10', side === 'bottom' || side === 'top' ? [side === 'top' ? 'bottom-full mb-1.5' : 'top-full mt-1.5', align === 'end' ? 'right-0' : 'left-0'] : PREVIEW_SIDE[side]]}>
      {@render body()}
    </div>
  {:else if open}
    <div
      bind:this={panel}
      id="{id}-fenster"
      role="dialog"
      aria-labelledby="{id}-titel"
      tabindex="-1"
      {onkeydown}
      use:topLayer
      use:keepInViewport={{ anchor: wrap, axis: 'both', align, side }}
      class={[POPOVER, 'fixed inset-auto h-fit outline-none']}
    >
      {@render body()}
    </div>
  {/if}
</span>
