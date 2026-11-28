<script>
  // dateiregie/tabs, dateiregie/side-tabs - Reiter (Abschnitt 4). variant="segment": Reiter als Segment (A6, Rolle
  // tablist) über einer Tafel; gewählt wie im Segment (Tafelfläche, Akzent 600, ruhiger Schatten, kein Ring).
  // variant="side": Seitenreiter als senkrechte Leiste aus eintragartigen Reitern (36 px) links neben dem Inhalt,
  // aktiv weicher Akzent mit Akzentschrift 600 (aria-selected); ist das Feld schmaler als 34rem, steht die Leiste
  // über dem Inhalt. Pfeile wechseln sofort (Pos1, Ende), nur der gewählte Reiter liegt in der Tab-Folge,
  // gesperrte Reiter werden übersprungen. Der Inhalt kommt als Snippet children(value).
  import Icon from '../foundations/Icon.svelte';
  import Counter from '../display/Counter.svelte';
  import Segmented from '../actions/Segmented.svelte';
  import { SURFACE } from '../foundations/classes.js';
  import { rovingIndex } from '../helpers/roving.js';
  import {
    NAV_ITEM,
    NAV_ITEM_COLS,
    NAV_ITEM_SIZES,
    NAV_ITEM_IDLE,
    NAV_ITEM_CURRENT,
    NAV_ITEM_DISABLED,
    SIDE_TABS,
    SIDE_TABS_GRID,
  } from './classes.js';

  /**
   * @typedef {{ value: string, label: string, icon?: string, iconVariant?: 'solid' | 'regular', count?: number | string, disabled?: boolean }} Tab
   * @type {{
   *   tabs: Tab[], value?: string, onchange?: (value: string) => void, label: string, variant?: 'segment' | 'side',
   *   size?: 'md' | 'sm', panelClass?: string, children: import('svelte').Snippet<[string]>, class?: string
   * }}
   */
  let {
    tabs,
    value = $bindable(tabs[0]?.value),
    onchange,
    label,
    variant = 'segment',
    size = 'md',
    panelClass = '',
    children,
    class: className = '',
  } = $props();

  const id = $props.id();
  /** @type {HTMLButtonElement[]} */
  const buttons = [];
  const active = $derived(tabs.find((t) => t.value === value) ?? tabs[0]);

  /** @param {string} next */
  function choose(next) {
    if (next === value) return;
    value = next;
    onchange?.(next);
  }

  /** @param {KeyboardEvent} event @param {number} index */
  function onkeydown(event, index) {
    const next = rovingIndex(event, index, tabs.length, { isDisabled: (i) => !!tabs[i].disabled, orientation: 'vertical' });
    if (next === -1) return;
    choose(tabs[next].value);
    buttons[next]?.focus();
  }
</script>

{#if variant === 'segment'}
  <div data-el="dateiregie/tabs" class={['grid gap-2', className]}>
    <Segmented role="tablist" {label} {size} options={tabs} bind:value onchange={(v) => onchange?.(v)} class="justify-self-start" />
    <div role="tabpanel" id="{id}-inhalt" aria-label={active?.label} class={[SURFACE.tafel, 'p-4', panelClass]}>
      {@render children(value ?? '')}
    </div>
  </div>
{:else}
  <div data-el="dateiregie/side-tabs" class={[SIDE_TABS, className]}>
    <div class={SIDE_TABS_GRID}>
      <div role="tablist" aria-label={label} aria-orientation="vertical" class="grid content-start gap-0.5">
        {#each tabs as tab, i (tab.value)}
          {@const selected = tab.value === value}
          <button
            bind:this={buttons[i]}
            type="button"
            role="tab"
            id="{id}-reiter-{i}"
            aria-selected={selected}
            aria-controls="{id}-inhalt"
            tabindex={selected ? 0 : -1}
            disabled={tab.disabled}
            onclick={() => choose(tab.value)}
            onkeydown={(e) => onkeydown(e, i)}
            class={[
              NAV_ITEM,
              tab.icon ? NAV_ITEM_COLS.icon : NAV_ITEM_COLS.plain,
              NAV_ITEM_SIZES.md,
              selected ? NAV_ITEM_CURRENT : NAV_ITEM_IDLE,
              tab.disabled && NAV_ITEM_DISABLED,
            ]}
          >
            {#if tab.icon}<Icon name={tab.icon} variant={tab.iconVariant} class="text-center" />{/if}
            <span class="min-w-0 truncate">{tab.label}</span>
            {#if tab.count !== undefined}<Counter value={tab.count} tone={selected ? 'inherit' : 'leise'} />{:else}<span></span>{/if}
          </button>
        {/each}
      </div>
      <div
        role="tabpanel"
        id="{id}-inhalt"
        aria-labelledby="{id}-reiter-{Math.max(0, tabs.indexOf(active))}"
        class={[SURFACE.tafel, 'min-w-0 p-4', panelClass]}
      >
        {@render children(value ?? '')}
      </div>
    </div>
  </div>
{/if}
