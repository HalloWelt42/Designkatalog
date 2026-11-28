<script>
  // atelier/tree-view - Baum mit Auf- und Zuklappen (G6 .at-baum): auf --at-feld mit 1 px Rand, Knoten 22 px mit
  // Dreieck (fa-caret-right zu, fa-caret-down offen, 9 px leise), Symbol 16 px, Name und Zahl rechts; je Tiefe 14 px
  // eingerückt. Ordner zeigen fa-folder und fa-folder-open (regular), Dateien das Symbol ihrer Art in deren Farbe.
  // Einfachwahl: gewählt --at-wahl, Überfahren --at-hover, Fokus als Fläche. Tastatur (tree): Pfeil hoch und runter
  // wandern, rechts klappt auf oder springt zum ersten Kind, links klappt zu oder springt zum Eltern, Pos1 und Ende,
  // Enter und Leertaste wählen. Ein Klick auf das Dreieck klappt nur, ein Klick auf die Zeile wählt (Doppelklick klappt).
  // Gesperrte Knoten reagieren nicht und nennen den Grund im Hinweis. scroll lässt den Baum in sich rollen.
  // Die Zahl steht leise am Zeilenende oder mit countBoxed als Marke (Zähler der Postfächer); ein eigenes Symbol
  // (icon) darf mit iconVariant regular gezeichnet werden.
  import Icon from '../foundations/Icon.svelte';
  import Counter from '../display/Counter.svelte';
  import { ART_BY_ID, artVon } from '../display/arten.js';
  import { rolleInBereich } from '../helpers/scroll.js';
  import { FOCUS, FOCUS_SELECTED } from '../helpers/classes.js';
  import { SCROLLBARS, ROW_SELECTED } from './classes.js';

  /**
   * @typedef {{ id: string, label: string, icon?: string, iconVariant?: 'solid' | 'regular', count?: number, art?: import('../display/arten.js').Art,
   *   children?: TreeNode[], disabled?: boolean, reason?: string }} TreeNode
   * @type {{ nodes: TreeNode[], label: string, selected?: string | null, expanded?: string[], onselect?: (id: string) => void,
   *   scroll?: boolean, bare?: boolean, countBoxed?: boolean, class?: string }}
   */
  let { nodes, label, selected = $bindable(null), expanded = $bindable([]), onselect, scroll = false, bare = false, countBoxed = false, class: className = '' } = $props();

  /** @type {Record<string, HTMLElement>} */
  const rows = {};
  let focusId = $state(/** @type {string | null} */ (null));

  /** Sichtbare Knoten in Reihenfolge mit Tiefe und Eltern */
  const visible = $derived.by(() => {
    const out = [];
    const walk = (list, depth, parent) => {
      for (const node of list) {
        out.push({ node, depth, parent });
        if (node.children?.length && expanded.includes(node.id)) walk(node.children, depth + 1, node.id);
      }
    };
    walk(nodes, 0, null);
    return out;
  });

  const current = $derived(focusId && visible.some((v) => v.node.id === focusId) ? focusId : (selected ?? visible[0]?.node.id));

  const isFolder = (node) => !!node.children;
  function iconOf(node) {
    if (node.icon) return { name: node.icon, variant: node.iconVariant ?? 'solid', cls: 'text-at-text-2' };
    if (isFolder(node)) return { name: expanded.includes(node.id) ? 'folder-open' : 'folder', variant: 'regular', cls: 'text-at-datei-ordner' };
    const art = ART_BY_ID[node.art ?? artVon(node.label)];
    return { name: art.icon, variant: art.iconVariant, cls: art.text };
  }

  function toggle(node, open = !expanded.includes(node.id)) {
    if (!node.children?.length) return;
    expanded = open ? [...new Set([...expanded, node.id])] : expanded.filter((id) => id !== node.id);
  }

  function choose(node) {
    if (node.disabled) return;
    selected = node.id;
    onselect?.(node.id);
  }

  function move(id) {
    focusId = id;
    rows[id]?.focus();
    rolleInBereich(rows[id]);
  }

  function onkeydown(event, entry, index) {
    const { node, parent } = entry;
    const key = event.key;
    if (key === 'ArrowDown' || key === 'ArrowUp') {
      const next = visible[index + (key === 'ArrowDown' ? 1 : -1)];
      if (next) move(next.node.id);
    } else if (key === 'ArrowRight') {
      if (node.children?.length && !expanded.includes(node.id)) toggle(node, true);
      else if (node.children?.length) move(node.children[0].id);
    } else if (key === 'ArrowLeft') {
      if (node.children?.length && expanded.includes(node.id)) toggle(node, false);
      else if (parent) move(parent);
    } else if (key === 'Home' || key === 'End') {
      move(visible[key === 'Home' ? 0 : visible.length - 1].node.id);
    } else if (key === 'Enter' || key === ' ') {
      choose(node);
    } else return;
    event.preventDefault();
  }
</script>

<div
  data-el="atelier/tree-view"
  role="tree"
  aria-label={label}
  class={[
    'flex min-w-0 flex-col py-at-l2',
    !bare && 'border border-at-rand bg-at-feld',
    scroll && ['max-h-[calc(15rem*var(--at-faktor))] overflow-y-auto', SCROLLBARS],
    className,
  ]}
>
  {#each visible as entry, i (entry.node.id)}
    {@const node = entry.node}
    {@const on = node.id === selected}
    {@const ic = iconOf(node)}
    <div
      bind:this={rows[node.id]}
      role="treeitem"
      aria-level={entry.depth + 1}
      aria-expanded={node.children?.length ? expanded.includes(node.id) : undefined}
      aria-selected={on}
      aria-disabled={node.disabled ? 'true' : undefined}
      tabindex={node.id === current ? 0 : -1}
      onclick={() => choose(node)}
      ondblclick={() => toggle(node)}
      onkeydown={(e) => onkeydown(e, entry, i)}
      onfocus={() => (focusId = node.id)}
      style="padding-left: calc((0.25rem + {entry.depth} * 0.875rem) * var(--at-faktor))"
      class={[
        'grid h-[calc(1.375rem*var(--at-faktor))] shrink-0 cursor-default grid-cols-[calc(0.875rem*var(--at-faktor))_calc(1rem*var(--at-faktor))_minmax(0,1fr)_auto] items-center gap-at-l4 pr-at-l6 whitespace-nowrap',
        on ? [ROW_SELECTED, FOCUS_SELECTED] : [FOCUS, !node.disabled && 'hover:bg-at-hover'],
      ]}
    >
      {#if node.children?.length}
        <button
          type="button"
          tabindex="-1"
          aria-hidden="true"
          onclick={(e) => {
            e.stopPropagation();
            toggle(node);
          }}
          class="grid size-full cursor-pointer place-items-center border-0 bg-transparent p-0 text-at-skala text-at-text-3 hover:text-at-text"
        >
          <Icon name={expanded.includes(node.id) ? 'caret-down' : 'caret-right'} />
        </button>
      {:else}
        <span></span>
      {/if}
      <Icon name={ic.name} variant={ic.variant} fixed class={['text-at-zahl', ic.cls, node.disabled && 'opacity-45']} />
      <span class={['min-w-0 truncate', node.disabled && 'opacity-45']}>{node.label}</span>
      <!-- Grund der Sperre sichtbar am Ende der Zeile, ohne Deckkraft der Sperre -->
      {#if node.disabled && node.reason}
        <span class="truncate text-at-einheit text-at-text-2">{node.reason}</span>
      {:else if node.count !== undefined}
        <Counter value={node.count} tone={countBoxed ? 'inherit' : 'leise'} boxed={countBoxed} class={countBoxed ? '' : 'text-at-status'} />
      {:else}
        <span></span>
      {/if}
    </div>
  {/each}
</div>
