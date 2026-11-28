<script>
  // strukturblick/tree-row - Zeile des Baums (Vorgabe C1, .knoten): Einrückung 8 px plus 22 px je Ebene, Klappzeichen
  // (offen, zu, leer bei Blättern), Wurzel $, Schlüssel mit Doppelpunkt oder Index [n], dann der Wert in Typfarbe oder
  // bei Behältern die eingelassene Typmarke und die Vorschau. Rechts Hinweismarken und Knöpfe (Snippet aside).
  // Zustände: Zebra (durch den Baum), Hover, gewählt (Creme, Dunkel weicher Akzent), Treffer (Zweitfarbe weich),
  // markierte Fundstelle. Bricht nie um; lange Vorschauen kürzen mit Auslassung. Auf Tippgeräten mindestens 44 px hoch,
  // das Klappzeichen hat eine unsichtbare Trefferfläche von 44 px.
  import Icon from '../foundations/Icon.svelte';
  import TypeBadge from './TypeBadge.svelte';
  import Mark from '../content/Mark.svelte';
  import { TYPE_TEXT } from '../foundations/classes.js';
  import { ROW_STATES } from './classes.js';
  import { TOUCH_ROW, TOUCH_TARGET } from '../helpers/classes.js';

  /**
   * @type {{ id?: string, depth?: number, label?: string | number | null, root?: boolean, type: import('./values.js').ValueType,
   *   value?: string, info?: string, container?: boolean, open?: boolean, selected?: boolean, match?: boolean, query?: string,
   *   ontoggle?: () => void, onselect?: () => void, aside?: import('svelte').Snippet, class?: string, [key: string]: any }}
   */
  let {
    id,
    depth = 0,
    label = null,
    root = false,
    type,
    value,
    info,
    container = false,
    open = false,
    selected = false,
    match = false,
    query = '',
    ontoggle,
    onselect,
    aside,
    class: className = '',
    ...rest
  } = $props();

  const state = $derived(selected ? ROW_STATES.selected : match ? ROW_STATES.match : ['even:bg-sb-wechsel', ROW_STATES.idle]);
</script>

<div
  data-el="strukturblick/tree-row"
  {id}
  class={['flex min-h-(--sb-zeile) cursor-pointer items-center gap-2 pr-3 whitespace-nowrap', TOUCH_ROW, state, className]}
  style:padding-left={`calc(0.5rem + ${depth} * 22px)`}
  onclick={onselect}
  role="treeitem"
  aria-level={depth + 1}
  aria-expanded={container ? open : undefined}
  aria-selected={selected}
  tabindex="-1"
  {...rest}
>
  <span class="w-[18px] shrink-0 text-center text-sb-text-3">
    {#if container}
      <button
        type="button"
        tabindex="-1"
        aria-label={open ? 'Zuklappen' : 'Aufklappen'}
        class={['inline-flex w-full cursor-pointer justify-center border-0 bg-transparent p-0 text-inherit hover:text-sb-akzent', TOUCH_TARGET]}
        onclick={(e) => (e.stopPropagation(), ontoggle?.())}
      >
        <Icon name={open ? 'caret-down' : 'caret-right'} />
      </button>
    {/if}
  </span>
  {#if root}
    <span class={TYPE_TEXT.objekt}>$</span>
  {:else if typeof label === 'number'}
    <span class="text-sb-text-3">[{label}]</span>
  {:else if label !== null}
    <span class={TYPE_TEXT.schluessel}><Mark text={label} {query} /><span class="font-normal text-sb-text-3">:</span></span>
  {/if}
  {#if container}
    <TypeBadge {type} />
    {#if info}<span class="min-w-0 truncate text-sb-text-3">{info}</span>{/if}
  {:else}
    <span class={['min-w-0 truncate', TYPE_TEXT[type]]}><Mark text={value ?? ''} {query} /></span>
  {/if}
  {#if aside}<span class="ml-auto flex shrink-0 items-center gap-1 pl-2">{@render aside()}</span>{/if}
</div>
