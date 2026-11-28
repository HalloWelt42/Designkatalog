<script>
  // kiste/tabs - Reiter (C26): Bereiche einer Ansicht in einer Reihe mit 4 px Lücke, Reiter in Knopfhöhe (34, Tablet
  // und Telefon 44), Schrift klein 500 leise; Hover --ki-papier-weich; aktiv als Tintenfläche 600 (Ersatz 1.15 für
  // Rand und Papier tief). Zwei Arten: als Verweisleiste (mode links, aria-current="page", Tab je Reiter, wie die
  // Quelle) oder als Reiterliste (mode tablist, role tab mit aria-selected und aria-controls; Pfeile wechseln, Pos1
  // und Ende springen, nur der aktive liegt in der Tab-Folge). Reiter mit Symbol und Zahl; gesperrte Reiter werden
  // übersprungen und nennen ihren Grund sichtbar unter der Reihe (DisabledReason) und im title. Viele Reiter brechen um, nichts rollt seitlich.
  import Icon from '../foundations/Icon.svelte';
  import Counter from '../display/Counter.svelte';
  import DisabledReason from '../actions/DisabledReason.svelte';
  import { rovingIndex } from '../helpers/roving.js';
  import { TAB, TAB_IDLE, TAB_ACTIVE } from './classes.js';

  /**
   * @typedef {{ id: string, label: string, icon?: string, count?: number | string, href?: string, disabled?: boolean,
   *   reason?: string, controls?: string }} Item
   * @type {{ items: Item[], value?: string, label: string, mode?: 'links' | 'tablist', onselect?: (id: string) => void, class?: string }}
   */
  let { items, value = $bindable(items[0]?.id), label, mode = 'links', onselect, class: className = '' } = $props();

  /** @type {HTMLElement[]} */
  const parts = [];
  const uid = $props.id();
  const locked = $derived(items.filter((i) => i.disabled && i.reason));
  const selectedIndex = $derived(Math.max(0, items.findIndex((i) => i.id === value)));

  /** @param {Item} item */
  function choose(item) {
    if (item.disabled) return;
    value = item.id;
    onselect?.(item.id);
  }

  /** @param {KeyboardEvent} event @param {number} index */
  function onkeydown(event, index) {
    if (mode !== 'tablist') return;
    const next = rovingIndex(event, index, items.length, { isDisabled: (i) => !!items[i].disabled, orientation: 'horizontal' });
    if (next === -1) return;
    choose(items[next]);
    parts[next]?.focus();
  }
</script>

<svelte:element
  this={mode === 'tablist' ? 'div' : 'nav'}
  data-el="kiste/tabs"
  role={mode === 'tablist' ? 'tablist' : undefined}
  aria-label={label}
  class={['flex flex-wrap items-center gap-1', className]}
>
  {#each items as item, i (item.id)}
    {@const active = item.id === value}
    <svelte:element
      this={mode === 'links' && item.href && !item.disabled ? 'a' : 'button'}
      bind:this={parts[i]}
      href={mode === 'links' && !item.disabled ? item.href : undefined}
      type={mode === 'links' && item.href && !item.disabled ? undefined : 'button'}
      role={mode === 'tablist' ? 'tab' : undefined}
      aria-selected={mode === 'tablist' ? active : undefined}
      aria-controls={mode === 'tablist' ? item.controls : undefined}
      aria-current={mode === 'links' && active ? 'page' : undefined}
      aria-disabled={item.disabled ? 'true' : undefined}
      aria-describedby={item.disabled && item.reason ? `${uid}-grund-${item.id}` : undefined}
      disabled={mode === 'tablist' || !item.href ? item.disabled : undefined}
      tabindex={mode === 'tablist' ? (i === selectedIndex ? 0 : -1) : undefined}
      title={item.disabled && item.reason ? `${item.label}: ${item.reason}` : undefined}
      onclick={(/** @type {MouseEvent} */ e) => {
        if (mode === 'links' && item.href?.startsWith('#')) e.preventDefault();
        choose(item);
      }}
      onkeydown={(/** @type {KeyboardEvent} */ e) => onkeydown(e, i)}
      class={[TAB, active ? TAB_ACTIVE : TAB_IDLE]}
    >
      {#if item.icon}<Icon name={item.icon} />{/if}
      {item.label}
      {#if item.count !== undefined}<Counter value={item.count} tone="pille" />{/if}
    </svelte:element>
  {/each}
</svelte:element>
{#each locked as item (item.id)}
  <DisabledReason id="{uid}-grund-{item.id}" text="{item.label}: {item.reason}" />
{/each}
