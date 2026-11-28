<script>
  // kiste/tree - Baum der Lagerorte (C11) in der Mittelspalte: Zeile 32 hoch (Tablet und Telefon 44) mit Griff 20
  // (fa-chevron-right dreht beim Öffnen 90 Grad), Ziel mit Symbol 18 und Name (gekürzt), Zahl in Mono klein rechts.
  // Kinder eingerückt 16 + 8 mit gestrichelter Linie --ki-papier-linie. Hover --ki-papier-weich, aktiv (der gezeigte
  // Ort, value) Tintenfläche mit allen Teilen in --ki-auf-tinte. Zustände (r09, Ersatz 1.15): Ziehziel (target:
  // Messingfläche, Name Messingschrift 600, Symbol fa-arrow-right-to-bracket vorn, kein Rand), gezogen (dragged, 45 %),
  // leer (empty: Name leise), Suchtreffer (query: Messingfläche ohne Ring, 600). expanded (bindbar) sind die offenen
  // Knoten; ist value gesetzt, öffnen sich beim Einhängen alle Vorfahren. Namen werden einzeilig gekürzt; ist der Baum
  // schmal (Telefon bei großer Schrift, unter 16rem), brechen sie um, statt abgeschnitten zu werden.
  // Tastatur (role tree): Pfeil hoch und runter bewegt, rechts klappt auf oder geht zum ersten Kind, links klappt zu
  // oder geht zum Elternteil, Pos1 und Ende, Eingabe öffnet den Ort (onselect), ein Buchstabe springt zum nächsten
  // Namen mit diesem Anfang. Fokus als Messingfläche der Zeile (auf Tinte --ki-tinte-weich), nie als Ring.
  import Icon from '../foundations/Icon.svelte';
  import Counter from '../display/Counter.svelte';
  import { rolleInBereich } from '../helpers/scroll.js';
  import {
    TREE_ROW,
    TREE_ROW_IDLE,
    TREE_ROW_ACTIVE,
    TREE_ROW_TARGET,
    TREE_ROW_DRAGGED,
    TREE_TOGGLE,
    TREE_LINK,
    TREE_ICON,
    TREE_CHILDREN,
    TREE_MARK,
    NAV_COUNT,
  } from './classes.js';

  /**
   * @typedef {{ id: string, label: string, icon?: string, count?: number, href?: string, empty?: boolean, children?: Node[] }} Node
   * @type {{
   *   nodes: Node[], value?: string, expanded?: string[], target?: string, dragged?: string, query?: string,
   *   label: string, onselect?: (id: string) => void, class?: string
   * }}
   */
  let {
    nodes,
    value = $bindable(),
    expanded = $bindable([]),
    target,
    dragged,
    query = '',
    label,
    onselect,
    class: className = '',
  } = $props();

  const uid = $props.id();
  /** @type {HTMLElement | undefined} */
  let root = $state();
  /** Knoten mit dem Fokusplatz in der Tab-Folge */
  let focusId = $state(/** @type {string | undefined} */ (undefined));

  /** Eltern je Knoten, für Pfeil links und das Öffnen der Vorfahren */
  const parents = $derived.by(() => {
    const map = new Map();
    const walk = (list, parent) => list.forEach((n) => (map.set(n.id, parent), n.children && walk(n.children, n.id)));
    walk(nodes, undefined);
    return map;
  });
  const byId = $derived.by(() => {
    const map = new Map();
    const walk = (list) => list.forEach((n) => (map.set(n.id, n), n.children && walk(n.children)));
    walk(nodes);
    return map;
  });
  const open = $derived(new Set(expanded));
  /** sichtbare Knoten in Reihenfolge */
  const visible = $derived.by(() => {
    /** @type {Node[]} */
    const out = [];
    const walk = (list) => list.forEach((n) => (out.push(n), n.children?.length && open.has(n.id) && walk(n.children)));
    walk(nodes);
    return out;
  });
  const tabId = $derived(visible.some((n) => n.id === focusId) ? focusId : visible.some((n) => n.id === value) ? value : visible[0]?.id);

  // Vorfahren des gezeigten Orts aufklappen (einmal beim Einhängen, wie _gemeinsam.js aus data-baum)
  $effect.pre(() => {
    if (!value) return;
    const add = [];
    for (let p = parents.get(value); p; p = parents.get(p)) if (!expanded.includes(p)) add.push(p);
    if (add.length) expanded = [...expanded, ...add];
  });

  function toggle(id, force) {
    const isOpen = open.has(id);
    const next = force ?? !isOpen;
    if (next === isOpen) return;
    expanded = next ? [...expanded, id] : expanded.filter((x) => x !== id);
  }

  function focusNode(id) {
    focusId = id;
    const el = root?.querySelector(`[data-knoten="${CSS.escape(id)}"]`);
    if (el instanceof HTMLElement) {
      el.focus();
      rolleInBereich(el.firstElementChild);
    }
  }

  function choose(id) {
    value = id;
    focusId = id;
    onselect?.(id);
  }

  /** @param {KeyboardEvent} event @param {Node} node */
  function onkeydown(event, node) {
    if (event.target !== event.currentTarget) return;
    const index = visible.findIndex((n) => n.id === node.id);
    const hasKids = !!node.children?.length;
    let handled = true;
    switch (event.key) {
      case 'ArrowDown':
        if (index < visible.length - 1) focusNode(visible[index + 1].id);
        break;
      case 'ArrowUp':
        if (index > 0) focusNode(visible[index - 1].id);
        break;
      case 'ArrowRight':
        if (hasKids && !open.has(node.id)) toggle(node.id, true);
        else if (hasKids) focusNode(node.children[0].id);
        break;
      case 'ArrowLeft':
        if (hasKids && open.has(node.id)) toggle(node.id, false);
        else if (parents.get(node.id)) focusNode(parents.get(node.id));
        break;
      case 'Home':
        focusNode(visible[0].id);
        break;
      case 'End':
        focusNode(visible[visible.length - 1].id);
        break;
      case 'Enter':
        choose(node.id);
        if (node.href) /** @type {HTMLElement} */ (event.currentTarget).querySelector('a')?.click();
        break;
      default:
        handled = false;
        if (event.key.length === 1 && /\S/.test(event.key) && !event.ctrlKey && !event.metaKey && !event.altKey) {
          const letter = event.key.toLocaleLowerCase('de');
          const order = [...visible.slice(index + 1), ...visible.slice(0, index + 1)];
          const hit = order.find((n) => n.label.toLocaleLowerCase('de').startsWith(letter));
          if (hit) {
            focusNode(hit.id);
            handled = true;
          }
        }
    }
    if (handled) event.preventDefault();
  }

  const NAME =
    'min-w-0 truncate @max-[16rem]:overflow-visible @max-[16rem]:whitespace-normal @max-[16rem]:[overflow-wrap:break-word] @max-[16rem]:hyphens-auto';

  /** Name in Teile mit und ohne Treffer */
  function parts(text) {
    const q = query.trim();
    if (!q) return [{ text, hit: false }];
    const lower = text.toLocaleLowerCase('de');
    const needle = q.toLocaleLowerCase('de');
    const out = [];
    let at = 0;
    for (let i = lower.indexOf(needle); i !== -1; i = lower.indexOf(needle, at)) {
      if (i > at) out.push({ text: text.slice(at, i), hit: false });
      out.push({ text: text.slice(i, i + needle.length), hit: true });
      at = i + needle.length;
    }
    if (at < text.length) out.push({ text: text.slice(at), hit: false });
    return out;
  }
</script>

{#snippet branch(/** @type {Node[]} */ list, /** @type {number} */ level)}
  {#each list as node, i (node.id)}
    {@const hasKids = !!node.children?.length}
    {@const isOpen = hasKids && open.has(node.id)}
    {@const active = node.id === value}
    {@const isTarget = node.id === target}
    <li
      role="treeitem"
      data-knoten={node.id}
      aria-level={level}
      aria-setsize={list.length}
      aria-posinset={i + 1}
      aria-expanded={hasKids ? isOpen : undefined}
      aria-selected={active}
      aria-labelledby="{uid}-{node.id}"
      tabindex={node.id === tabId ? 0 : -1}
      onkeydown={(e) => onkeydown(e, node)}
      onfocus={(e) => e.target === e.currentTarget && (focusId = node.id)}
      class={[
        'outline-none',
        active
          ? '[&:focus-visible>div]:bg-ki-tinte-weich'
          : '[&:focus-visible>div]:bg-ki-messing [&:focus-visible>div]:text-ki-auf-messing [&:focus-visible>div_.ki-baum-leise]:text-ki-auf-messing',
      ]}
    >
      <div
        class={[
          TREE_ROW,
          active ? TREE_ROW_ACTIVE : isTarget ? TREE_ROW_TARGET : TREE_ROW_IDLE,
          node.id === dragged && TREE_ROW_DRAGGED,
        ]}
      >
        {#if hasKids}
          <button
            type="button"
            tabindex="-1"
            title="{node.label} auf- oder zuklappen"
            aria-hidden="true"
            onclick={() => toggle(node.id)}
            class={[TREE_TOGGLE, !active && 'ki-baum-leise text-ki-tinte-leise', active && 'hover:bg-ki-tinte-weich']}
          >
            <Icon name="chevron-right" class={['transition-transform duration-(--ki-dauer) motion-reduce:transition-none', isOpen && 'rotate-90']} />
          </button>
        {:else}
          <span aria-hidden="true"></span>
        {/if}
        <!-- immer ein Verweis oder eine Taste -->
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <svelte:element
          this={node.href ? 'a' : 'button'}
          href={node.href}
          type={node.href ? undefined : 'button'}
          tabindex="-1"
          onclick={(e) => {
            if (node.href?.startsWith('#')) e.preventDefault();
            choose(node.id);
          }}
          class={[TREE_LINK, 'cursor-pointer text-left']}
        >
          {#if isTarget && !active}
            <Icon name="arrow-right-to-bracket" class={TREE_ICON} />
          {:else}
            <Icon name={node.icon ?? 'box'} class={[TREE_ICON, !active && !isTarget && 'ki-baum-leise text-ki-tinte-leise']} />
          {/if}
          <span id="{uid}-{node.id}" class={[NAME, node.empty && !active && !isTarget && 'ki-baum-leise text-ki-tinte-leise']}>
            {#each parts(node.label) as part, p (p)}{#if part.hit}<mark class={TREE_MARK}>{part.text}</mark>{:else}{part.text}{/if}{/each}
          </span>
        </svelte:element>
        {#if node.count !== undefined}
          <Counter value={node.count} class={[NAV_COUNT, !active && !isTarget && 'ki-baum-leise text-ki-tinte-leise']} />
        {/if}
      </div>
      {#if isOpen}
        <ul role="group" class={TREE_CHILDREN}>
          {@render branch(node.children ?? [], level + 1)}
        </ul>
      {/if}
    </li>
  {/each}
{/snippet}

<ul bind:this={root} data-el="kiste/tree" role="tree" aria-label={label} class={['@container text-ki-grund', className]}>
  {@render branch(nodes, 1)}
</ul>
