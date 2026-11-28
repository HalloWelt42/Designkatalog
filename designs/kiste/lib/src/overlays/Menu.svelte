<script>
  // kiste/menu - Aufklappmenü über eine Kennung in zwei Fassungen (C4, B25, Abschnitt 4 nav-dropdown):
  //  - liste (Rechner, Tablet): wie die Auswahlliste (.r-auswahlliste): Papier, Rand, Ecke 4, Schatten Karte, höchstens
  //    280 hoch und rollend; Einträge (.r-option) 34 / 44 hoch mit Symbol, Wort und rechts Kürzel in Mono oder Haken.
  //    Liegt in der obersten Ebene (topLayer) am Auslöser (anchor), unter ihm oder darüber, wo Platz ist, und bleibt
  //    im Fenster (keepInViewport aus helpers); align end legt die rechten Kanten bündig.
  //  - blatt (Telefon): Aktions-Blatt (.h-aktion): Halbblatt mit Titel, je Handlung eine Zeile 56 hoch mit Symbol 28.
  // presentation auto nimmt am Telefon das Blatt. Einträge: { id, label, icon, shortcut, detail, danger, checked,
  // disabled, reason }, Trenner ({ separator }) und Gruppenköpfe ({ heading }). checked macht menuitemradio mit Haken.
  // Gefahr in Ochsenblut 600. Gesperrte Einträge bleiben erreichbar, reagieren nicht und nennen ihren Grund darunter.
  // Tastatur (role menu): Fokus beim Öffnen auf dem ersten Eintrag, Pfeile, Pos1 und Ende wandern, Eingabe wählt,
  // Esc und Tab schließen, der Fokus kehrt zum Auslöser zurück; ein Druck außerhalb schließt. Hover --ki-papier-tief,
  // Fokus Messingfläche. preview zeigt die Liste offen in einer Musterfläche ohne Ebene und ohne Fokus.
  import Icon from '../foundations/Icon.svelte';
  import Dialog from './Dialog.svelte';
  import { keepInViewport, topLayer } from '../helpers/viewport.js';
  import { menuKeydown, focusItem, onPointerOutside } from '../helpers/focus.js';
  import { isPhoneWidth } from './modal.js';
  import {
    MENU_PANEL,
    MENU_LIMIT,
    MENU_OPTION,
    MENU_ICON,
    MENU_DANGER,
    MENU_SHORTCUT,
    MENU_HEADING,
    MENU_SEPARATOR,
    ACTION_ROW,
  } from './classes.js';

  /**
   * @typedef {{ id: string, label: string, icon?: string, iconVariant?: 'solid' | 'regular', shortcut?: string, detail?: string,
   *   danger?: boolean, checked?: boolean, disabled?: boolean, reason?: string }} Item
   * @type {{
   *   items: (Item | { separator: true } | { heading: string })[], open?: boolean, anchor?: HTMLElement | null,
   *   label: string, title?: string, presentation?: 'auto' | 'liste' | 'blatt', align?: 'start' | 'end', preview?: boolean,
   *   onselect?: (id: string) => void, onclose?: () => void, class?: string
   * }}
   */
  let {
    items,
    open = $bindable(false),
    anchor = null,
    label,
    title,
    presentation = 'auto',
    align = 'start',
    preview = false,
    onselect,
    onclose,
    class: className = '',
  } = $props();

  const shape = $derived(presentation === 'auto' ? (isPhoneWidth() ? 'blatt' : 'liste') : presentation);
  /** @type {HTMLElement | undefined} */
  let panel = $state();

  function close(refocus = true) {
    open = false;
    onclose?.();
    if (refocus && !preview) anchor?.focus();
  }

  /** @param {Item} item */
  function choose(item) {
    if (item.disabled) return;
    onselect?.(item.id);
    close();
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (menuKeydown(event, /** @type {HTMLElement} */ (panel))) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      close();
    } else if (event.key === 'Tab') {
      close(false);
    }
  }

  // Fokus auf den ersten Eintrag; Druck außerhalb schließt (Auslöser ausgenommen, der schaltet selbst)
  $effect(() => {
    if (!open || preview || shape !== 'liste' || !panel) return;
    const node = panel;
    queueMicrotask(() => focusItem(node, 'first'));
    return onPointerOutside(() => [node, anchor], () => close(false));
  });

  const isItem = (/** @type {any} */ x) => !('separator' in x) && !('heading' in x);
</script>

{#snippet rows(/** @type {boolean} */ sheet)}
  {#each items as item, i ('heading' in item ? `h-${i}` : 'separator' in item ? `s-${i}` : item.id)}
    {#if 'separator' in item}
      <div role="separator" class={sheet ? 'h-2' : MENU_SEPARATOR}></div>
    {:else if 'heading' in item}
      <div role="presentation" class={MENU_HEADING}>{item.heading}</div>
    {:else if isItem(item)}
      <button
        type="button"
        role={item.checked !== undefined ? 'menuitemradio' : 'menuitem'}
        aria-checked={item.checked !== undefined ? item.checked : undefined}
        aria-disabled={item.disabled ? 'true' : undefined}
        title={item.disabled && item.reason ? `${item.label}: ${item.reason}` : undefined}
        tabindex="-1"
        onclick={() => choose(item)}
        class={[sheet ? ACTION_ROW : MENU_OPTION, item.danger && MENU_DANGER, item.checked && 'font-semibold', item.disabled && 'opacity-45 cursor-default']}
      >
        <Icon
          name={item.icon ?? (item.checked ? 'check' : 'circle')}
          variant={item.iconVariant}
          class={[MENU_ICON, !item.icon && !item.checked && 'invisible', item.danger && 'text-ki-ochsenblut', sheet && 'text-ki-icon']}
        />
        <span class="grid min-w-0">
          <span class="truncate">{item.label}</span>
          {#if item.disabled && item.reason}
            <small class="flex items-center gap-1.5 text-ki-klein font-normal text-ki-tinte-leise group-focus-visible/option:text-ki-auf-messing"><Icon name="lock" />{item.reason}</small>
          {:else if item.detail}
            <small class="truncate text-ki-klein font-normal text-ki-tinte-leise group-focus-visible/option:text-ki-auf-messing">{item.detail}</small>
          {/if}
        </span>
        {#if item.shortcut}
          <kbd class={MENU_SHORTCUT}>{item.shortcut}</kbd>
        {:else if item.checked && item.icon}
          <Icon name="check" class="text-ki-moos group-focus-visible/option:text-ki-auf-messing" />
        {:else}
          <span></span>
        {/if}
      </button>
    {/if}
  {/each}
{/snippet}

{#if shape === 'blatt'}
  <Dialog bind:open form="blatt" title={title ?? label} {preview} initial="[role=menuitem], [role=menuitemradio]" {onclose}>
    <div data-el="kiste/menu" role="menu" aria-label={label} tabindex="-1" class={['grid', className]} {onkeydown} bind:this={panel}>
      {@render rows(true)}
    </div>
  </Dialog>
{:else if open}
  {#if preview}
    <div data-el="kiste/menu" role="menu" aria-label={label} tabindex="-1" bind:this={panel} {onkeydown} class={[MENU_PANEL, 'w-fit', className]}>
      {@render rows(false)}
    </div>
  {:else}
    <div
      data-el="kiste/menu"
      role="menu"
      aria-label={label}
      tabindex="-1"
      bind:this={panel}
      {onkeydown}
      use:topLayer
      use:keepInViewport={{ anchor, axis: 'both', align }}
      class={[MENU_PANEL, MENU_LIMIT, 'fixed inset-auto m-0 h-fit w-max max-w-[min(22rem,calc(100vw-1rem))]', className]}
    >
      {@render rows(false)}
    </div>
  {/if}
{/if}
