<script>
  // atelier/document-tabs - Reiter offener Dokumente (B6 .dok-reiter): Zeile 26 px in --at-leiste, Reiter 24 px. Der
  // aktive hat die Fläche der Arbeitsfläche (--at-grund) mit neutraler Linie --at-rand und geht nahtlos in sie über;
  // hintere sind durchsichtig in --at-text-3, überfahren --at-text-2 auf halber Grundfläche (Vorschlag B6).
  // Titel: Name, Zoom in Chakra Petch, in Klammern Ebene und Farbmodus; der Pfad steht im Hinweis. Lange Namen kürzen,
  // höchstens 520 px. Schließen (CloseButton 18 x 18) am aktiven Reiter und beim Überfahren; ein geänderter Reiter zeigt
  // stattdessen einen Punkt in --at-akzent ("geändert"), beim Überfahren wieder Schließen.
  // Überlauf rollt waagrecht (auch mit dem Mausrad), der aktive Reiter rollt in Sicht. placement bottom spiegelt die
  // Zeile für Blattreiter unter einer Tabelle (Linie oben). Snippet end für Knöpfe rechts (Neues Dokument, Liste).
  // Tastatur: Pfeil links und rechts wechseln, Pos1 und Ende, Entf schließt den Reiter mit Fokus; Mittelklick schließt.
  import Icon from '../foundations/Icon.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import { rovingIndex } from '../helpers/roving.js';
  import { TRUNCATE, VISUALLY_HIDDEN } from '../helpers/classes.js';
  import { NUMERIC } from '../foundations/classes.js';
  import { DOC_ROW, DOC_TAB, DOC_TAB_ACTIVE, DOC_TAB_IDLE, DOC_TAB_LABEL, DOC_MODIFIED } from './classes.js';

  /**
   * @typedef {{ id: string, name: string, path?: string, zoom?: string, detail?: string, icon?: string, modified?: boolean,
   *   closable?: boolean }} DocTab
   * @type {{
   *   tabs: DocTab[], value?: string, label?: string, placement?: 'top' | 'bottom',
   *   onchange?: (id: string) => void, onclose?: (id: string) => void, end?: import('svelte').Snippet, class?: string
   * }}
   */
  let { tabs, value = $bindable(tabs[0]?.id), label = 'Offene Dokumente', placement = 'top', onchange, onclose, end, class: className = '' } = $props();

  /** @type {HTMLDivElement} */
  let row;
  /** @type {HTMLButtonElement[]} */
  const labels = [];

  /** @param {string} id */
  function choose(id) {
    if (id === value) return;
    value = id;
    onchange?.(id);
  }

  // Aktiver Reiter in Sicht: nur die Zeile rollt, nie die Seite
  $effect(() => {
    const index = tabs.findIndex((t) => t.id === value);
    const el = labels[index]?.closest('[data-reiter]');
    if (!row || !el) return;
    const r = el.getBoundingClientRect();
    const b = row.getBoundingClientRect();
    if (r.left < b.left) row.scrollLeft -= b.left - r.left;
    else if (r.right > b.right) row.scrollLeft += r.right - b.right;
  });

  /** @param {KeyboardEvent} event @param {number} index */
  function onkeydown(event, index) {
    if (event.key === 'Delete' && tabs[index].closable !== false) {
      event.preventDefault();
      onclose?.(tabs[index].id);
      return;
    }
    const next = rovingIndex(event, index, tabs.length, { orientation: 'horizontal' });
    if (next === -1) return;
    labels[next]?.focus();
    choose(tabs[next].id);
  }

  /** Mausrad senkrecht rollt die Zeile waagrecht */
  /** @param {WheelEvent} event */
  function onwheel(event) {
    if (Math.abs(event.deltaY) <= Math.abs(event.deltaX) || row.scrollWidth <= row.clientWidth) return;
    event.preventDefault();
    row.scrollLeft += event.deltaY;
  }
</script>

<div
  data-el="atelier/document-tabs"
  class={['flex min-w-0 bg-at-leiste', placement === 'top' ? 'shadow-[inset_0_-1px_0_var(--at-rand)]' : 'shadow-[inset_0_1px_0_var(--at-rand)]', className]}
>
  <div bind:this={row} role="tablist" aria-label={label} class={[DOC_ROW[placement], 'min-w-0 flex-1']} {onwheel}>
    {#each tabs as tab, i (tab.id)}
      {@const active = tab.id === value}
      {@const closable = tab.closable !== false}
      <div
        data-reiter
        role="presentation"
        title={tab.path}
        onauxclick={(e) => {
          if (e.button === 1 && closable) onclose?.(tab.id);
        }}
        class={[DOC_TAB[placement], active ? DOC_TAB_ACTIVE : DOC_TAB_IDLE, 'has-focus-visible:bg-at-hover has-focus-visible:text-at-text']}
      >
        <button
          bind:this={labels[i]}
          type="button"
          role="tab"
          aria-selected={active}
          tabindex={active ? 0 : -1}
          onclick={() => choose(tab.id)}
          onkeydown={(e) => onkeydown(e, i)}
          class={[DOC_TAB_LABEL, active && 'cursor-default']}
        >
          {#if tab.icon}<Icon name={tab.icon} class="text-at-reiter text-at-text-3" />{/if}
          <span class={TRUNCATE}>{tab.name}</span>
          {#if tab.zoom}<span class="flex-none whitespace-nowrap">bei <span class={NUMERIC}>{tab.zoom}</span></span>{/if}
          {#if tab.detail}<span class="flex-none whitespace-nowrap text-at-text-2">({tab.detail})</span>{/if}
          {#if tab.modified}<span class={VISUALLY_HIDDEN}>, geändert</span>{/if}
        </button>
        {#if closable}
          <span class="grid flex-none place-items-center">
            {#if tab.modified}
              <span class={[DOC_MODIFIED, '[grid-area:1/1] group-hover/reiter:invisible group-focus-within/reiter:invisible']} aria-hidden="true"></span>
            {/if}
            <CloseButton
              size="xs"
              label="{tab.name} schließen"
              tabindex={-1}
              onclick={() => onclose?.(tab.id)}
              class={[
                '[grid-area:1/1]',
                !active || tab.modified ? 'invisible group-hover/reiter:visible group-focus-within/reiter:visible' : '',
              ]}
            />
          </span>
        {/if}
      </div>
    {/each}
  </div>
  {#if end}<div class="flex flex-none items-center gap-at-l1 px-at-l4">{@render end()}</div>{/if}
</div>
