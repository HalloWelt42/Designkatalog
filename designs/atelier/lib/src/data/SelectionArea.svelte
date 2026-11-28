<script>
  // atelier/selection - Mehrfachauswahl und Ziehen (G6, C5): eine Fläche aus wählbaren Teilen. Klick wählt allein,
  // Befehlstaste nimmt dazu oder heraus, Umschalt wählt die Spanne; Ziehen auf freier Fläche zieht einen Auswahlrahmen
  // auf und wählt alles, was er berührt (mit Befehlstaste oder Umschalt zusätzlich). Befehlstaste-A wählt alles, Esc hebt
  // die Wahl auf, Pfeile wandern, Leertaste schaltet das Teil im Fokus. Gewählt zeigt sich nur als Fläche (--at-wahl),
  // der Rahmen beim Ziehen ist eine getönte Fläche mit neutraler Linie. Die Teile gestaltet der Aufrufer über das
  // Snippet item ({ item, selected }); layout setzt das Raster der Fläche (class). Enter und Doppelklick öffnen (onopen).
  import { waehle, mods, sortiert, ueberschneidet } from './auswahl.js';
  import { LASSO } from './classes.js';

  /**
   * @type {{ items: { id: string, label: string }[], selected?: string[], label: string, class?: string,
   *   onopen?: (id: string) => void, item: import('svelte').Snippet<[{ item: any, selected: boolean }]> }}
   */
  let { items, selected = $bindable([]), label, onopen, class: className = '', item } = $props();

  /** @type {HTMLElement} */
  let root;
  let anchor = $state(/** @type {string | null} */ (null));
  let focusId = $state(/** @type {string | null} */ (null));
  let lasso = $state(/** @type {{ x0: number, y0: number, x1: number, y1: number } | null} */ (null));

  const order = $derived(items.map((i) => i.id));
  const current = $derived(focusId ?? selected[0] ?? order[0]);

  function click(event, id) {
    const next = waehle(order, selected, id, mods(event), anchor);
    selected = next.selected;
    anchor = next.anchor;
    focusId = id;
  }

  function tiles() {
    return /** @type {HTMLElement[]} */ ([...root.querySelectorAll('[data-auswahl-id]')]);
  }

  function onpointerdown(event) {
    if (event.button !== 0 || /** @type {HTMLElement} */ (event.target).closest('[data-auswahl-id]')) return;
    const box = root.getBoundingClientRect();
    const base = event.metaKey || event.ctrlKey || event.shiftKey ? [...selected] : [];
    const x0 = event.clientX - box.left;
    const y0 = event.clientY - box.top;
    lasso = { x0, y0, x1: x0, y1: y0 };
    root.setPointerCapture(event.pointerId);
    const onmove = (e) => {
      lasso = { x0, y0, x1: e.clientX - box.left, y1: e.clientY - box.top };
      const rect = { left: box.left + Math.min(x0, lasso.x1), right: box.left + Math.max(x0, lasso.x1), top: box.top + Math.min(y0, lasso.y1), bottom: box.top + Math.max(y0, lasso.y1) };
      const hit = tiles().filter((t) => ueberschneidet(t.getBoundingClientRect(), rect)).map((t) => t.dataset.auswahlId);
      selected = sortiert(order, [...base, ...hit]);
    };
    const onup = () => {
      lasso = null;
      root.removeEventListener('pointermove', onmove);
      root.removeEventListener('pointerup', onup);
    };
    root.addEventListener('pointermove', onmove);
    root.addEventListener('pointerup', onup);
  }

  function onkeydown(event) {
    const meta = event.metaKey || event.ctrlKey;
    if (meta && event.key.toLowerCase() === 'a') {
      selected = [...order];
    } else if (event.key === 'Enter' && onopen && current) {
      onopen(current);
    } else if (event.key === 'Escape') {
      selected = [];
    } else if (event.key === ' ' && focusId) {
      selected = sortiert(order, selected.includes(focusId) ? selected.filter((s) => s !== focusId) : [...selected, focusId]);
      anchor = focusId;
    } else if (['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
      const list = tiles();
      const index = order.indexOf(current);
      const next = neighbour(list, index, event.key);
      if (next === -1) return;
      const id = order[next];
      focusId = id;
      list[next].focus();
      if (event.shiftKey) selected = waehle(order, selected, id, { shift: true }, anchor ?? current).selected;
      else if (!meta) {
        selected = [id];
        anchor = id;
      }
    } else return;
    event.preventDefault();
  }

  /** Nachbar im Raster: links und rechts in der Reihenfolge, hoch und runter nach Lage auf dem Schirm */
  function neighbour(list, index, key) {
    if (key === 'Home') return 0;
    if (key === 'End') return list.length - 1;
    if (key === 'ArrowRight') return Math.min(list.length - 1, index + 1);
    if (key === 'ArrowLeft') return Math.max(0, index - 1);
    const here = list[index].getBoundingClientRect();
    const down = key === 'ArrowDown';
    let best = -1;
    let bestScore = Infinity;
    list.forEach((el, i) => {
      const r = el.getBoundingClientRect();
      if (down ? r.top <= here.top + 1 : r.top >= here.top - 1) return;
      const score = Math.abs(r.top - here.top) * 4 + Math.abs(r.left - here.left);
      if (score < bestScore) {
        bestScore = score;
        best = i;
      }
    });
    return best === -1 ? index : best;
  }
</script>

<div
  bind:this={root}
  data-el="atelier/selection"
  role="listbox"
  aria-label={label}
  aria-multiselectable="true"
  tabindex="-1"
  {onpointerdown}
  {onkeydown}
  class={['relative min-w-0 touch-none select-none [&_img]:pointer-events-none', className]}
>
  {#each items as it (it.id)}
    {@const on = selected.includes(it.id)}
    <!-- Tasten nimmt die Fläche selbst an (Pfeile, Leertaste, Befehlstaste-A, Esc) -->
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <div
      data-auswahl-id={it.id}
      role="option"
      aria-selected={on}
      aria-label={it.label}
      tabindex={it.id === current ? 0 : -1}
      onclick={(e) => click(e, it.id)}
      ondblclick={() => onopen?.(it.id)}
      onfocus={() => (focusId = it.id)}
      class="min-w-0 outline-none [&:focus-visible>*]:bg-at-hover aria-selected:[&:focus-visible>*]:bg-at-wahl-fokus"
    >
      {@render item({ item: it, selected: on })}
    </div>
  {/each}
  {#if lasso}
    <span
      class={LASSO}
      style="left: {Math.min(lasso.x0, lasso.x1)}px; top: {Math.min(lasso.y0, lasso.y1)}px; width: {Math.abs(lasso.x1 - lasso.x0)}px; height: {Math.abs(lasso.y1 - lasso.y0)}px"
    ></span>
  {/if}
</div>
