<script>
  // atelier/menu - Aufklappmenü (B3 .wb-aufklapp, B11 .be-kontext): Tafel mit Zeilen aus Symbol oder Haken, Name und
  // Kürzel, dazu Trennlinien, Kopfzeilen und Untermenüs (Dreieck). Art menue (Menüleiste, Ausklapper, Knopfmenü:
  // mindestens 250 px, Zeile 4 px 12 px, Ecke 3 px) oder kontext (Kontextmenü: 230 px, Zeile 3 px 12 px 3 px 8 px,
  // ohne Ecke, Symbole 11 px). Überfahren und Fokus einheitlich --at-wahl mit normaler Schrift (Festlegung).
  // Schalter-Einträge zeigen ihren Zustand nur über den Haken (checked; radio für eine Einfachwahl wie Hell, Dunkel,
  // System). Kürzel stehen in der Grundform (⌃⌥⇧⌘ vor der Taste), wie auch immer sie geschrieben sind.
  // "Leitstelle" steht als Zusatz in Flieder (ort). Gesperrte Zeilen bleiben mit Pfeilen erreichbar, reagieren
  // nicht und nennen ihren Grund als zweite Zeile (F3).
  // Tastatur: Pfeil hoch und runter, Pos1, Ende, Anfangsbuchstabe; Enter und Leertaste führen aus; Pfeil rechts öffnet
  // ein Untermenü, Pfeil links schließt es; Esc schließt. Was die Tafel nicht selbst behandelt, meldet onclose(grund)
  // an den Aufrufer ('escape', 'left', 'right', 'tab'), der Menüleiste und Kontextmenü damit führen.
  // Die Lage setzt der Aufrufer (Menüleiste, Knopfmenü, Kontextmenü). Untermenüs stehen in der obersten Ebene ganz
  // im Fenster (placeMenu): rechts neben der Zeile, ohne Platz links neben der Tafel, unten zu knapp nach oben gerückt,
  // höher als das Fenster rollen sie in sich; auch bei Schrift 140 %.
  import Icon from '../foundations/Icon.svelte';
  import Badge from '../display/Badge.svelte';
  import Self from './MenuList.svelte';
  import { SHORTCUT } from '../foundations/classes.js';
  import { placeMenu, topLayer } from '../helpers/viewport.js';
  import { normalisiereKuerzel } from '../helpers/kuerzel.js';
  import {
    MENU_PANEL,
    MENU_ROW,
    MENU_ROW_ACTIVE,
    MENU_ICON,
    MENU_SEPARATOR,
    MENU_HEADER,
    MENU_SUBMENU_MARK,
    MENU_REASON,
  } from './classes.js';

  /**
   * @typedef {{
   *   id?: string, type?: 'item' | 'separator' | 'header', label?: string, icon?: string, iconVariant?: 'solid' | 'regular',
   *   shortcut?: string, inFields?: boolean | string, checked?: boolean, radio?: boolean, ort?: string, disabled?: boolean,
   *   reason?: string, items?: MenuEntry[], [key: string]: any
   * }} MenuEntry
   * @type {{
   *   items: MenuEntry[], label?: string, variant?: 'menue' | 'kontext',
   *   onselect?: (entry: MenuEntry) => void, onclose?: (reason: 'escape' | 'left' | 'right' | 'tab') => void,
   *   autofocus?: false | 'first' | 'last' | 'root', id?: string, class?: string, [key: string]: any
   * }}
   */
  let { items, label, variant = 'menue', onselect, onclose, autofocus = false, id, class: className = '', ...rest } = $props();

  const uid = $props.id();
  /** @type {HTMLDivElement} */
  let root;
  let openSub = $state(-1);
  /** @type {false | 'first'} */
  let subFocus = $state(false);

  /** Zeilen mit Untermenü: Auslöser für dessen Lage */
  /** @type {HTMLDivElement[]} */
  const subAnchors = [];

  const rows = () => /** @type {HTMLElement[]} */ ([...root.querySelectorAll(':scope > div > [role^="menuitem"]')]);
  const roleOf = (/** @type {MenuEntry} */ entry) =>
    entry.radio ? 'menuitemradio' : entry.checked !== undefined ? 'menuitemcheckbox' : 'menuitem';

  /** @param {'first' | 'last'} which */
  function focusRow(which) {
    const list = rows();
    (which === 'last' ? list.at(-1) : list[0])?.focus();
  }

  // root: Fokus auf die Tafel selbst ohne Zeile (nach Öffnen mit der Maus), damit Pfeile sofort greifen
  $effect(() => {
    if (autofocus === 'root') root.focus({ preventScroll: true });
    else if (autofocus) focusRow(autofocus);
  });

  /** @param {number} i */
  function activate(i) {
    const entry = items[i];
    if (!entry || entry.disabled) return;
    if (entry.items?.length) {
      openSub = i;
      subFocus = 'first';
      return;
    }
    onselect?.(entry);
  }

  /** @param {number} i */
  function hover(i) {
    const entry = items[i];
    if (entry.items?.length && !entry.disabled) {
      if (openSub !== i) subFocus = false;
      openSub = i;
    } else {
      openSub = -1;
    }
  }

  /** @param {'escape' | 'left' | 'right' | 'tab'} reason @param {number} i */
  function subClosed(reason, i) {
    if (reason === 'left' || reason === 'escape') {
      openSub = -1;
      root.querySelector(`[data-index="${i}"]`)?.focus();
      return;
    }
    onclose?.(reason);
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    const list = rows();
    const current = /** @type {HTMLElement} */ (document.activeElement);
    const index = list.indexOf(current);
    const entryIndex = index === -1 ? -1 : Number(current.dataset.index);
    const move = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    const stop = () => {
      event.preventDefault();
      event.stopPropagation();
    };
    if (move) {
      stop();
      const next = index === -1 ? (move > 0 ? 0 : list.length - 1) : (index + move + list.length) % list.length;
      list[next]?.focus();
    } else if (event.key === 'Home' || event.key === 'End') {
      stop();
      focusRow(event.key === 'Home' ? 'first' : 'last');
    } else if (event.key === 'ArrowRight') {
      stop();
      if (entryIndex !== -1 && items[entryIndex].items?.length && !items[entryIndex].disabled) activate(entryIndex);
      else onclose?.('right');
    } else if (event.key === 'ArrowLeft') {
      stop();
      onclose?.('left');
    } else if (event.key === 'Escape') {
      stop();
      onclose?.('escape');
    } else if (event.key === 'Tab') {
      stop();
      onclose?.('tab');
    } else if (event.key === 'Enter' || event.key === ' ') {
      stop();
      if (entryIndex !== -1) activate(entryIndex);
    } else if (event.key.length === 1 && /\S/.test(event.key) && !event.metaKey && !event.ctrlKey && !event.altKey) {
      // Anfangsbuchstabe: zur nächsten Zeile, deren Name so beginnt
      const key = event.key.toLocaleLowerCase('de-DE');
      const order = [...list.slice(index + 1), ...list.slice(0, index + 1)];
      const hit = order.find((row) => row.textContent?.trim().toLocaleLowerCase('de-DE').startsWith(key));
      if (hit) {
        stop();
        hit.focus();
      }
    }
  }
</script>

<div
  bind:this={root}
  data-el="atelier/menu"
  role="menu"
  {id}
  aria-label={label}
  tabindex="-1"
  {onkeydown}
  class={[MENU_PANEL[variant], 'outline-none', className]}
  {...rest}
>
  {#each items as entry, i (entry.id ?? `${i}-${entry.label ?? entry.type}`)}
    {#if entry.type === 'separator'}
      <div role="separator" class={MENU_SEPARATOR[variant]}></div>
    {:else if entry.type === 'header'}
      <div role="presentation" class={MENU_HEADER[variant]}>{entry.label}</div>
    {:else}
      {@const hasSub = !!entry.items?.length}
      {@const reasonId = `${uid}-grund-${i}`}
      {@const dim = entry.disabled ? 'opacity-45' : ''}
      <div class="relative" bind:this={subAnchors[i]}>
        <div
          role={roleOf(entry)}
          tabindex="-1"
          data-index={i}
          aria-checked={entry.checked === undefined ? undefined : entry.checked ? 'true' : 'false'}
          aria-disabled={entry.disabled ? 'true' : undefined}
          aria-describedby={entry.disabled && entry.reason ? reasonId : undefined}
          aria-haspopup={hasSub ? 'menu' : undefined}
          aria-expanded={hasSub ? (openSub === i ? 'true' : 'false') : undefined}
          data-offen={openSub === i ? '' : undefined}
          onclick={() => activate(i)}
          onpointerenter={() => hover(i)}
          class={[MENU_ROW[variant], MENU_ROW_ACTIVE]}
        >
          <span class={[MENU_ICON[variant], dim]}>
            {#if entry.checked !== undefined}
              {#if entry.checked}<Icon name="check" />{/if}
            {:else if entry.icon}
              <Icon name={entry.icon} variant={entry.iconVariant} />
            {/if}
          </span>
          <span class={['inline-flex min-w-0 items-center gap-at-l6', dim]}>
            <span>{entry.label}</span>
            {#if entry.ort}<Badge plain tone="flieder">{entry.ort}</Badge>{/if}
          </span>
          <span class={['inline-flex items-center justify-self-end', dim]}>
            {#if hasSub}<span class={MENU_SUBMENU_MARK} aria-hidden="true"></span>{:else if entry.shortcut}<span class={SHORTCUT}>{normalisiereKuerzel(entry.shortcut)}</span>{/if}
          </span>
          {#if entry.disabled && entry.reason}<span id={reasonId} class={MENU_REASON}>{entry.reason}</span>{/if}
        </div>
        {#if hasSub && openSub === i}
          <div
            class="fixed inset-auto m-0 overflow-visible border-0 bg-transparent p-0 text-at-text"
            use:topLayer
            use:placeMenu={{ anchor: subAnchors[i], side: 'right' }}
          >
            <Self
              items={entry.items ?? []}
              {variant}
              label={entry.label}
              {onselect}
              onclose={(/** @type {any} */ reason) => subClosed(reason, i)}
              autofocus={subFocus}
            />
          </div>
        {/if}
      </div>
    {/if}
  {/each}
</div>
