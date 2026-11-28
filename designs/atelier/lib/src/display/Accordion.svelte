<script>
  // atelier/accordion - Akkordeon (C8 Filterkategorien als details): Liste auf --at-feld mit 1 px Rand; Kopfzeilen
  // 3 px 8 px in --at-text-2 mit Dreieck (fa-caret-right zu, fa-caret-down offen, 9 px leise) und Anzahl rechts;
  // der Inhalt eingerückt 20 px. Mehrere offen (multiple) oder nur eines. Kopf ist ein Knopf mit aria-expanded:
  // Klick, Enter und Leertaste klappen, Pfeile hoch und runter wandern zwischen den Köpfen. Überfahren und Fokus als
  // Fläche. Gesperrte Köpfe klappen nicht und nennen den Grund. maxHeight lässt die Liste in sich rollen.
  import Icon from '../foundations/Icon.svelte';
  import Counter from './Counter.svelte';
  import Reason from '../helpers/Reason.svelte';
  import { sperre } from '../helpers/sperre.js';
  import { FOCUS, TIP_ANCHOR } from '../helpers/classes.js';

  /**
   * @typedef {{ id: string, title: string, count?: number, icon?: string, disabled?: boolean, reason?: string }} AccordionItem
   * @type {{ items: AccordionItem[], open?: string[], multiple?: boolean, scroll?: boolean, class?: string,
   *   panel: import('svelte').Snippet<[AccordionItem]> }}
   */
  let { items, open = $bindable([]), multiple = true, scroll = false, class: className = '', panel } = $props();

  const uid = $props.id();
  /** @type {HTMLElement} */
  let root;

  function toggle(item) {
    if (item.disabled) return;
    const isOpen = open.includes(item.id);
    open = isOpen ? open.filter((id) => id !== item.id) : multiple ? [...open, item.id] : [item.id];
  }

  function onkeydown(event) {
    const heads = /** @type {HTMLElement[]} */ ([...root.querySelectorAll('[data-akkordeon-kopf]')]);
    const index = heads.indexOf(/** @type {HTMLElement} */ (event.target));
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (index === -1) return;
    if (step) {
      event.preventDefault();
      heads[(index + step + heads.length) % heads.length].focus();
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      heads[event.key === 'Home' ? 0 : heads.length - 1].focus();
    }
  }
</script>

<div
  bind:this={root}
  data-el="atelier/accordion"
  onkeydown={onkeydown}
  role="presentation"
  class={['flex min-w-0 flex-col border border-at-rand bg-at-feld', scroll && 'max-h-[calc(12.5rem*var(--at-faktor))] overflow-y-auto', className]}
>
  {#each items as item (item.id)}
    {@const isOpen = open.includes(item.id)}
    {@const lock = sperre(item.disabled, item.reason, `grund-${uid}-${item.id}`)}
    <div class={TIP_ANCHOR}>
      <button
        type="button"
        data-akkordeon-kopf
        id="kopf-{uid}-{item.id}"
        aria-expanded={isOpen}
        aria-controls="teil-{uid}-{item.id}"
        {...lock.attrs}
        onclick={lock.guard(() => toggle(item))}
        class={[
          'flex min-h-at-zeile w-full cursor-pointer items-center gap-at-l6 border-0 bg-transparent px-at-l8 py-at-l3 text-left',
          isOpen ? 'text-at-text' : 'text-at-text-2',
          item.disabled ? 'cursor-default opacity-45' : ['hover:bg-at-hover hover:text-at-text', FOCUS],
        ]}
      >
        <Icon name={isOpen ? 'caret-down' : 'caret-right'} fixed class="text-at-skala text-at-text-3" />
        {#if item.icon}<Icon name={item.icon} />{/if}
        <span class="min-w-0 flex-1 truncate">{item.title}</span>
        {#if item.count !== undefined}<Counter value={item.count} tone="leise" class="text-at-status" />{/if}
      </button>
      {#if lock.reason}<Reason id={lock.id} text={lock.reason} />{/if}
    </div>
    {#if isOpen}
      <div id="teil-{uid}-{item.id}" role="region" aria-labelledby="kopf-{uid}-{item.id}" class="flex min-w-0 flex-wrap gap-at-l3 pt-at-l2 pr-at-l8 pb-at-l6 pl-[calc(1.25rem*var(--at-faktor))]">
        {@render panel(item)}
      </div>
    {/if}
  {/each}
</div>
