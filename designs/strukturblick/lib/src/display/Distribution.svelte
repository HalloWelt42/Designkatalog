<script>
  // strukturblick/distribution - Verteilung der häufigsten Werte (B13, .verteilung): je Wert Name links, Anzahl rechts in
  // Mono, darunter ein 6 px Balken über beide Spalten. mono setzt die Namen in Mono (Werte), more nennt den Rest
  // ("und 143 weitere Werte"). Mit onselect sind Zeilen wählbar (Hover weicher Akzent), selected hebt eine hervor.
  import Meter from './Meter.svelte';
  import { FOCUS_RING_INSET } from '../helpers/classes.js';

  /**
   * @typedef {{ label: string, count: number }} Item
   * @type {{ items: Item[], max?: number, mono?: boolean, more?: string, selected?: string,
   *   onselect?: (item: Item) => void, class?: string }}
   */
  let { items, max, mono = false, more, selected, onselect, class: className = '' } = $props();

  const ROW = 'col-span-2 grid grid-cols-subgrid items-center gap-y-1.5 px-0 pt-1.5 pb-0.5 text-left text-inherit';
  const top = $derived(max ?? Math.max(1, ...items.map((i) => i.count)));
</script>

<div data-el="strukturblick/distribution" class={['text-sb-klein', className]}>
  <ul class="m-0 grid list-none grid-cols-[minmax(0,1fr)_auto] gap-x-3 p-0">
    {#each items as item (item.label)}
      {@const active = item.label === selected}
      <li class="col-span-2 grid grid-cols-subgrid">
        {#snippet inner()}
          <span class={['min-w-0 truncate', mono && 'font-sb-mono', active && 'font-semibold']}>{item.label}</span>
          <span class="font-sb-mono whitespace-nowrap text-sb-text-2 tabular-nums">{item.count.toLocaleString('de-DE')}</span>
          <Meter value={item.count} max={top} size="xs" tone={selected && !active ? 'muted' : 'accent'} class="col-span-2" />
        {/snippet}
        {#if onselect}
          <button
            type="button"
            aria-pressed={active}
            onclick={() => onselect(item)}
            class={[ROW, 'cursor-pointer border-0 hover:bg-sb-akzent-weich', FOCUS_RING_INSET, active ? 'bg-sb-gewaehlt' : 'bg-transparent']}
          >
            {@render inner()}
          </button>
        {:else}
          <div class={ROW}>{@render inner()}</div>
        {/if}
      </li>
    {/each}
  </ul>
  {#if more}<p class="m-0 mt-2 text-sb-klein text-sb-text-3">{more}</p>{/if}
</div>
