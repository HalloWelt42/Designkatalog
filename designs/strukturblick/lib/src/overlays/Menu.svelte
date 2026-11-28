<script>
  // strukturblick/menu, strukturblick/menu-list - Kontextmenü und Aufklappmenü (Vorgabe H2).
  // floating (.km-menue): schwebende Karte, Titel als Etikett, Punkte mit Akzentsymbol, Name, Kürzel in Mono oder
  // Pfeil zum Untermenü, Trenner; Gefahr in der Fehlerfarbe, gesperrt grau. list (Aufklappliste am Knopf):
  // Zweitfläche mit ruhigem Schatten, Punkte in --sb-klein, Hover leise, rechts Marke; Punkte mit checked sind
  // Haken zum Umschalten (bleiben offen).
  // Lage: at {x, y} am Zeiger (Rechtsklick, fixed), sonst unter dem Träger (der ist relative), align start/end.
  // Das Menü bleibt im Fenster (keepInViewport), Untermenüs klappen nach links, wenn rechts kein Platz ist.
  // Tastatur: Fokus beim Öffnen auf den ersten Punkt, Pfeil ab/auf wandert rundum, Pos1/Ende, Pfeil rechts öffnet
  // ein Untermenü, Pfeil links schließt es, Escape schließt und gibt den Fokus zurück, Tab schließt.
  // Klick außerhalb schließt. preview zeigt es offen in der Musterfläche, ohne den Fokus zu nehmen.
  import { onMount, tick } from 'svelte';
  import Icon from '../foundations/Icon.svelte';
  import Badge from '../display/Badge.svelte';
  import Menu from './Menu.svelte';
  import { focusItem, menuKeydown, onPointerOutside } from '../helpers/focus.js';
  import { keepInViewport } from '../helpers/viewport.js';
  import {
    LAYER,
    MENU_FLOATING,
    MENU_LIST,
    MENU_ENTRY,
    MENU_ENTRY_HOVER,
    MENU_ENTRY_OPEN,
    MENU_ENTRY_DANGER,
    MENU_ICON,
    MENU_TITLE,
    MENU_SEPARATOR,
  } from './classes.js';

  /**
   * @typedef {{ label?: string, icon?: string, shortcut?: string, badge?: string, danger?: boolean, disabled?: boolean,
   *   checked?: boolean, items?: MenuEntry[], separator?: boolean, onselect?: () => void }} MenuEntry
   * @type {{
   *   items: MenuEntry[], open?: boolean, title?: string, label?: string, variant?: 'floating' | 'list',
   *   at?: { x: number, y: number } | null, align?: 'start' | 'end', preview?: boolean, nested?: boolean,
   *   onclose?: (reason: 'escape' | 'select' | 'outside' | 'tab' | 'parent') => void, ignore?: () => (Element | null)[],
   *   class?: string
   * }}
   */
  let {
    items,
    open = $bindable(true),
    title,
    label,
    variant = 'floating',
    at = null,
    align = 'start',
    preview = false,
    nested = false,
    onclose,
    ignore = () => [],
    class: className = '',
  } = $props();

  const ids = { floating: 'strukturblick/menu', list: 'strukturblick/menu-list' };
  const surfaces = { floating: MENU_FLOATING, list: MENU_LIST };

  /** @type {HTMLElement | undefined} */
  let root = $state();
  let openSub = $state(-1);
  let flip = $state(false);
  /** @type {HTMLElement | null} */
  let before = null;

  // Im Fenster halten nur, wenn es schwebt; die Vorschau steht im Fluss der Seite und bleibt, wo sie ist
  /** @param {HTMLElement} node @param {boolean} on */
  // Senkrecht nur korrigieren, wenn der Auslöser (Träger) selbst im Fenster steht; sonst nur waagrecht
  const floating = (node, on) => {
    if (!on) return undefined;
    const anchor = node.parentElement?.getBoundingClientRect();
    const visible = !!anchor && anchor.bottom > 0 && anchor.top < document.documentElement.clientHeight;
    return keepInViewport(node, { axis: visible ? 'both' : 'x' });
  };

  // Nur Punkte dieser Ebene, nicht die eines offenen Untermenüs
  const OWN = ':scope > div > [role^=menuitem]:not([aria-disabled=true])';

  /** @param {'escape' | 'select' | 'outside' | 'tab' | 'parent'} reason */
  function close(reason) {
    open = false;
    if (!preview && !nested && (reason === 'escape' || reason === 'select') && before && document.contains(before)) before.focus();
    onclose?.(reason);
  }

  onMount(() => {
    if (preview) return;
    before = /** @type {HTMLElement | null} */ (document.activeElement);
    focusItem(root, 'first', OWN);
    if (nested && root) {
      const box = root.getBoundingClientRect();
      flip = box.right > document.documentElement.clientWidth - 8;
    }
    if (nested) return;
    return onPointerOutside(() => [root, ...ignore()], () => close('outside'));
  });

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (preview) return;
    if (menuKeydown(event, /** @type {HTMLElement} */ (root), OWN)) {
      event.stopPropagation();
      return;
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      close('escape');
    } else if (event.key === 'Tab') {
      close('tab');
    } else if (event.key === 'ArrowLeft' && nested) {
      event.preventDefault();
      event.stopPropagation();
      close('parent');
    } else if (event.key === 'ArrowRight') {
      const index = Number(/** @type {HTMLElement} */ (document.activeElement)?.dataset?.index ?? -1);
      if (index >= 0 && items[index]?.items?.length && !items[index].disabled) {
        event.preventDefault();
        event.stopPropagation();
        openSub = index;
      }
    }
  }

  /** @param {MenuEntry} item @param {number} index */
  function choose(item, index) {
    if (item.disabled) return;
    if (item.items?.length) {
      openSub = openSub === index ? -1 : index;
      return;
    }
    item.onselect?.();
    if (item.checked === undefined) close('select');
  }

  /** @param {number} index */
  async function closeSub(index) {
    openSub = -1;
    await tick();
    /** @type {HTMLElement | null | undefined} */ (root?.querySelector(`[data-index="${index}"]`))?.focus();
  }

  const position = $derived(
    preview && !nested
      ? 'relative'
      : at
        ? 'fixed'
        : nested
          ? ['absolute -top-1', flip ? 'right-[calc(100%-0.25rem)]' : 'left-[calc(100%-0.25rem)]']
          : ['absolute top-[calc(100%+0.25rem)]', align === 'end' ? 'right-0' : 'left-0'],
  );
</script>

{#if open}
  <div
    bind:this={root}
    data-el={ids[variant]}
    role="menu"
    tabindex="-1"
    aria-label={label ?? title}
    style={at ? `left: ${at.x}px; top: ${at.y}px` : undefined}
    use:floating={!preview}
    {onkeydown}
    class={[position, LAYER.floating, surfaces[variant], 'outline-none', variant === 'list' && 'text-sb-klein', className]}
  >
    {#if title}<p class={MENU_TITLE} aria-hidden="true">{title}</p>{/if}
    {#each items as item, i (i)}
      {#if item.separator}
        <div role="separator" class={MENU_SEPARATOR}></div>
      {:else}
        {@const hasSub = !!item.items?.length}
        <div class="relative flex flex-col">
          <button
            type="button"
            data-index={i}
            role={item.checked !== undefined ? 'menuitemcheckbox' : 'menuitem'}
            aria-checked={item.checked}
            aria-disabled={item.disabled ? 'true' : undefined}
            aria-haspopup={hasSub ? 'menu' : undefined}
            aria-expanded={hasSub ? openSub === i : undefined}
            tabindex="-1"
            onclick={() => choose(item, i)}
            class={[MENU_ENTRY, MENU_ENTRY_HOVER[variant], openSub === i && MENU_ENTRY_OPEN, item.danger && MENU_ENTRY_DANGER]}
          >
            {#if item.checked !== undefined}
              <Icon name="check" class={[MENU_ICON, item.checked ? 'text-sb-akzent' : 'text-transparent']} />
            {:else if item.icon || variant === 'floating'}
              <Icon
                name={item.icon ?? 'circle'}
                class={[MENU_ICON, !item.icon && 'invisible', item.disabled ? 'text-sb-text-3' : item.danger ? 'text-sb-fehler' : 'text-sb-akzent']}
              />
            {/if}
            <span class="min-w-0 flex-1 truncate">{item.label}</span>
            {#if item.badge}<Badge tone="accent">{item.badge}</Badge>{/if}
            {#if item.shortcut}<span class="shrink-0 pl-3 font-sb-mono text-sb-klein whitespace-nowrap text-sb-text-3">{item.shortcut}</span>{/if}
            {#if hasSub}<Icon name="chevron-right" class="shrink-0 pl-3 text-sb-marke text-sb-text-3" />{/if}
          </button>
          {#if hasSub && openSub === i}
            <Menu
              items={/** @type {MenuEntry[]} */ (item.items)}
              label={item.label}
              {variant}
              nested
              {preview}
              onclose={(reason) => (reason === 'parent' || reason === 'escape' ? closeSub(i) : close(reason))}
            />
          {/if}
        </div>
      {/if}
    {/each}
  </div>
{/if}
