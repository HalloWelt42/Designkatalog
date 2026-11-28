<script>
  // strukturblick/accordion - Akkordeon (Abschnitt 4, ergänzt): Köpfe wie die Tabellenköpfe der SQL-Liste (.af-tab-kopf):
  // erhaben auf der Zweitfläche, Klappzeichen, Name in Mono 600 in Objektfarbe oder als Text, Nebenangabe, rechts eine
  // Zahl. Inhalt darunter ohne Bewegung. Mehrere offen erlaubt (multiple), sonst schließt das Öffnen die anderen.
  // Tastatur: Pfeil auf und ab wandern zwischen den Köpfen, Pos1 und Ende, Enter und Leertaste klappen.
  // size gross setzt die Köpfe in --gross 600 (Häufige Fragen), Vorgabe klein bleibt --klein.
  import Icon from '../foundations/Icon.svelte';
  import { rovingIndex } from '../helpers/roving.js';
  import { FOCUS_RING_INSET } from '../helpers/classes.js';

  /**
   * @typedef {{ id: string, title: string, note?: string, aside?: string, icon?: string, mono?: boolean, disabled?: boolean }} Item
   * @type {{ items: Item[], open?: string[], multiple?: boolean, size?: 'klein' | 'gross', class?: string,
   *   panel: import('svelte').Snippet<[Item]> }}
   */
  let { items, open = $bindable([]), multiple = true, size = 'klein', class: className = '', panel } = $props();

  const HEAD_SIZES = { klein: 'min-h-(--sb-zeile) px-2', gross: 'min-h-(--sb-knopf-hoehe) px-3 py-1.5 text-sb-gross' };

  const uid = $props.id();
  /** @type {HTMLButtonElement[]} */
  const heads = [];

  function toggle(id) {
    if (open.includes(id)) open = open.filter((x) => x !== id);
    else open = multiple ? [...open, id] : [id];
  }
  function onkeydown(event, i) {
    const next = rovingIndex(event, i, items.length, { orientation: 'vertical', isDisabled: (k) => !!items[k].disabled });
    if (next !== -1) heads[next]?.focus();
  }
</script>

<div data-el="strukturblick/accordion" class={['bg-sb-panel text-sb-klein sb-lichtkante', className]}>
  {#each items as item, i (item.id)}
    {@const isOpen = open.includes(item.id)}
    <h3 class="m-0">
      <button
        bind:this={heads[i]}
        type="button"
        id={`${uid}-k${i}`}
        aria-expanded={isOpen}
        aria-controls={`${uid}-p${i}`}
        disabled={item.disabled}
        onclick={() => toggle(item.id)}
        onkeydown={(e) => onkeydown(e, i)}
        class={[
          'flex w-full min-w-0 cursor-pointer items-center gap-2 border-0 bg-sb-panel-2 text-left text-sb-text-1 text-sb-text-1 sb-verlauf sb-linie-unten disabled:cursor-default disabled:opacity-45',
          HEAD_SIZES[size],
          size === 'klein' && 'whitespace-nowrap',
          FOCUS_RING_INSET,
        ]}
      >
        <Icon name={isOpen ? 'caret-down' : 'caret-right'} class="w-3.5 shrink-0 text-center text-sb-text-3" />
        {#if item.icon}<Icon name={item.icon} class="text-sb-text-3" />{/if}
        <span class={[item.mono ? 'font-sb-mono font-semibold text-sb-typ-objekt' : 'font-semibold']}>{item.title}</span>
        {#if item.note}<span class="min-w-0 truncate text-sb-text-3">{item.note}</span>{/if}
        {#if item.aside}<span class="ml-auto font-sb-mono text-sb-marke text-sb-text-3">{item.aside}</span>{/if}
      </button>
    </h3>
    {#if isOpen}
      <div id={`${uid}-p${i}`} role="region" aria-labelledby={`${uid}-k${i}`} class="sb-linie-unten">
        {@render panel(item)}
      </div>
    {/if}
  {/each}
</div>
