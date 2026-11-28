<script>
  // strukturblick/document-tabs - Reiter der geöffneten Dokumente (Vorgabe B3). Füllen die Kopfhöhe ab 8 px unter der
  // Oberkante; der gewählte ist erhaben in der Panelfarbe des Hauptbereichs und wirkt wie aus dem Kopf gezogen.
  // Je Reiter Formatsymbol, Name (gekürzt), Punkt "wird abgelegt" und ein Schließen. Im Vergleich beteiligt:
  // Strich unten (now Akzent, before Zweitfarbe). Zu viele Reiter rollen waagrecht ohne sichtbare Leiste.
  // Tastatur: Pfeile links und rechts wandern, Pos1 und Ende an die Ränder, Enter oder Leertaste öffnen,
  // Entf schließt den Reiter mit dem Fokus. Rechtsklick ruft oncontextmenu (für das Kontextmenü H2).
  import Icon from '../foundations/Icon.svelte';
  import StatusDot from '../display/StatusDot.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import { FORMATS } from '../display/formats.js';
  import { rovingIndex } from '../helpers/roving.js';
  import { FOCUS_RING_INSET } from '../helpers/classes.js';
  import { DOC_TAB, DOC_TAB_IDLE, DOC_TAB_ACTIVE, DOC_TAB_INVOLVED } from './classes.js';

  /**
   * @typedef {{ id: string, name: string, format?: string, icon?: string, saving?: boolean,
   *   involved?: 'now' | 'before', title?: string }} DocumentTab
   * @type {{
   *   items: DocumentTab[], value?: string, label?: string,
   *   onchange?: (id: string) => void, onclose?: (id: string) => void, onadd?: () => void,
   *   oncontextmenu?: (event: MouseEvent, id: string) => void, addLabel?: string, class?: string
   * }}
   */
  let {
    items,
    value = $bindable(items[0]?.id),
    label = 'Geöffnete Dokumente',
    onchange,
    onclose,
    onadd,
    oncontextmenu,
    addLabel = 'Neues Dokument',
    class: className = '',
  } = $props();

  /** @type {HTMLButtonElement[]} */
  const tabs = [];
  let focusIndex = $state(-1);
  const selectedIndex = $derived(Math.max(0, items.findIndex((t) => t.id === value)));
  const tabStop = $derived(focusIndex >= 0 && focusIndex < items.length ? focusIndex : selectedIndex);

  /** @param {string} id */
  function select(id) {
    if (id === value) return;
    value = id;
    onchange?.(id);
  }

  /** @param {DocumentTab} item */
  const iconFor = (item) => item.icon ?? FORMATS[item.format ?? '']?.icon ?? 'file';

  /** @param {KeyboardEvent} event @param {number} index */
  function onkeydown(event, index) {
    if (event.key === 'Delete' && onclose) {
      event.preventDefault();
      onclose(items[index].id);
      return;
    }
    const next = rovingIndex(event, index, items.length, { orientation: 'horizontal' });
    if (next === -1) return;
    focusIndex = next;
    tabs[next]?.focus();
  }
</script>

<div
  data-el="strukturblick/document-tabs"
  role="tablist"
  aria-label={label}
  class={['flex min-w-0 items-stretch gap-0.5 self-stretch overflow-x-auto pt-2 sb-ohne-leiste', className]}
>
  {#each items as item, i (item.id)}
    {@const active = item.id === value}
    <span
      class={[DOC_TAB, active ? DOC_TAB_ACTIVE : DOC_TAB_IDLE, item.involved && DOC_TAB_INVOLVED[item.involved]]}
      oncontextmenu={oncontextmenu ? (e) => oncontextmenu(e, item.id) : undefined}
      role="presentation"
    >
      <button
        bind:this={tabs[i]}
        type="button"
        role="tab"
        aria-selected={active}
        tabindex={i === tabStop ? 0 : -1}
        title={item.title ?? item.name}
        onclick={() => select(item.id)}
        onfocus={() => (focusIndex = i)}
        onkeydown={(e) => onkeydown(e, i)}
        class={[
          'flex min-w-0 items-center gap-2 border-0 bg-transparent pl-3 text-inherit cursor-pointer',
          onclose ? 'pr-1' : 'pr-3',
          FOCUS_RING_INSET,
        ]}
      >
        <Icon name={iconFor(item)} class={item.involved === 'before' ? 'text-sb-zweit' : undefined} />
        <span class="min-w-0 truncate">{item.name}</span>
        {#if item.saving}<StatusDot tone="warn" plain label="Wird gerade abgelegt" />{/if}
      </button>
      {#if onclose}
        <CloseButton size="inline" label="{item.name} schließen" tabindex={-1} onclick={() => onclose(item.id)} />
      {/if}
    </span>
  {/each}
  {#if onadd}
    <button
      type="button"
      title={addLabel}
      aria-label={addLabel}
      onclick={onadd}
      class={['flex shrink-0 items-center border-0 bg-transparent px-3 text-sb-text-2 cursor-pointer hover:bg-sb-wechsel hover:text-sb-text-1', FOCUS_RING_INSET]}
    >
      <Icon name="plus" />
    </button>
  {/if}
</div>
