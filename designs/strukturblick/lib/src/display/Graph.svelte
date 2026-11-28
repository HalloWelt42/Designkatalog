<script>
  // strukturblick/graph - Graph (Vorgabe C7): Ausschnitt um einen Fokus statt des ganzen Dokuments auf der Leinwand mit
  // Punktraster. Links eingelassen der Elternknoten (Klick hebt den Fokus eine Ebene höher), in der Mitte der Fokus mit
  // Akzentrahmen und Lichthof, rechts die Kinder in Dokumentreihenfolge bis zur gewählten Tiefe, verbunden durch 2 px
  // Linien, die mit der Schriftstufe mitwachsen. Klick auf ein Objekt oder eine Liste setzt den Fokus, Klick auf einen
  // Wert wählt ihn. Ein Plus zeigt Zweige, die tiefer reichen, als die Tiefe zeigt. Die Leinwand rollt in beide Richtungen.
  import GraphNode from './GraphNode.svelte';
  import { typeOf, isContainer, jqPath, describe, literal, valueAt } from './values.js';

  /**
   * @type {{ data: any, focus?: (string | number)[], depth?: number, selected?: string, label?: string,
   *   onfocus?: (segments: (string | number)[]) => void, onselect?: (path: string, value: any) => void, class?: string }}
   */
  let {
    data,
    focus = $bindable([]),
    depth = 2,
    selected = $bindable(''),
    label = 'Graph',
    onfocus,
    onselect,
    class: className = '',
  } = $props();

  const focusValue = $derived(valueAt(data, focus));
  const parentSegs = $derived(focus.slice(0, -1));
  const parentValue = $derived(focus.length ? valueAt(data, parentSegs) : undefined);

  const nameOf = (segs) => {
    const last = segs[segs.length - 1];
    return segs.length === 0 ? '$' : typeof last === 'number' ? `[${last}]` : String(last);
  };
  /** erster einfacher Wert eines Objekts als Vorschau ("B-24018") */
  const firstPrimitive = (v) => (typeOf(v) === 'objekt' ? Object.values(v).find((x) => !isContainer(x)) : undefined);
  const children = (v, segs) => (isContainer(v) ? Object.entries(v).map(([k, c]) => ({ segs: [...segs, Array.isArray(v) ? Number(k) : k], value: c })) : []);

  function setFocus(segs) {
    focus = segs;
    selected = jqPath(segs);
    onfocus?.(segs);
  }
  function pick(segs, value) {
    selected = jqPath(segs);
    onselect?.(selected, value);
  }
</script>

{#snippet node(segs, value, level)}
  {@const container = isContainer(value)}
  {@const path = jqPath(segs)}
  {@const isFocus = level === 0}
  {@const first = firstPrimitive(value)}
  {@const kids = children(value, segs)}
  <GraphNode
    label={nameOf(segs)}
    type={typeOf(value)}
    value={container ? (first !== undefined ? literal(first) : undefined) : literal(value)}
    valueType={container && first !== undefined ? typeOf(first) : undefined}
    info={container ? describe(value) : undefined}
    more={container && level >= depth && kids.length > 0}
    state={isFocus ? 'focus' : path === selected ? 'selected' : 'idle'}
    title={isFocus ? 'Fokus' : container && level >= depth ? `${describe(value)}, mehr Tiefe zeigt sie` : undefined}
    onclick={() => (container && !isFocus ? setFocus(segs) : pick(segs, value))}
  />
  {#if container && level < depth && kids.length}
    <div class="kinder">
      {#each kids as kid (jqPath(kid.segs))}
        <div class="zweig">{@render node(kid.segs, kid.value, level + 1)}</div>
      {/each}
    </div>
  {/if}
{/snippet}

<div data-el="strukturblick/graph" class={['min-h-0 min-w-0 overflow-auto bg-sb-panel', className]} role="group" aria-label={label}>
  <div class="leinwand sb-punktraster">
    <div class="zweig">
      {#if focus.length}
        <GraphNode
          label={nameOf(parentSegs)}
          type={typeOf(parentValue)}
          info={describe(parentValue)}
          state="context"
          title="Fokus eine Ebene höher"
          onclick={() => setFocus(parentSegs)}
        />
        <div class="kinder">
          <div class="zweig">{@render node(focus, focusValue, 0)}</div>
        </div>
      {:else}
        {@render node(focus, focusValue, 0)}
      {/if}
    </div>
  </div>
</div>

<style>
  /* Verbinder als Pseudo-Elemente (C6, C7): 2 px in --sb-rand-2, wachsen mit der Schriftstufe mit */
  .leinwand {
    --spalt: calc(var(--sb-a6) * 2);
    display: flex;
    min-width: max-content;
    min-height: 100%;
    padding: var(--sb-a5);
  }
  .leinwand > :global(*) {
    margin: auto;
  }
  .zweig {
    display: flex;
    align-items: center;
  }
  .kinder {
    position: relative;
    display: flex;
    flex-direction: column;
    padding-left: var(--spalt);
  }
  .kinder::before {
    content: '';
    position: absolute;
    left: 0;
    top: 50%;
    width: calc(var(--spalt) / 2);
    height: 2px;
    translate: 0 -50%;
    background: var(--sb-rand-2);
  }
  .kinder > .zweig {
    position: relative;
    padding-block: var(--sb-a1);
  }
  .kinder > .zweig::before {
    content: '';
    position: absolute;
    left: calc(var(--spalt) / -2);
    top: 50%;
    width: calc(var(--spalt) / 2);
    height: 2px;
    translate: 0 -50%;
    background: var(--sb-rand-2);
  }
  .kinder > .zweig::after {
    content: '';
    position: absolute;
    left: calc(var(--spalt) / -2);
    top: 0;
    bottom: 0;
    width: 2px;
    translate: -50% 0;
    background: var(--sb-rand-2);
  }
  .kinder > .zweig:first-child::after {
    top: 50%;
  }
  .kinder > .zweig:last-child::after {
    bottom: 50%;
  }
  .kinder > .zweig:only-child::after {
    display: none;
  }
</style>
