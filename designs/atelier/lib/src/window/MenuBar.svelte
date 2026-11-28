<script>
  // atelier/menu-bar - Menüleiste (B2 .wb-menue): 30 px in --at-leiste mit Linie unten, links Zeichen und Name der App
  // als Verweis, dann die Menüs in fester Reihenfolge, rechts Zustand und höchstens ein Hauptknopf (Snippet end).
  // Menüpunkt 24 px, Ecke 3 px, Überfahren und offen --at-hover; das Aufklappmenü (atelier/menu) steht 1 px unter
  // der Leiste und bleibt im Fenster. Einträge mit Untermenü (Dreieck), Kürzeln, Haken und gesperrten Zeilen mit Grund.
  // Bedienung: Klick öffnet, Klick auf einen anderen Menüpunkt wechselt, ist ein Menü offen, öffnet Überfahren des
  // Nachbarn dessen Menü; Klick daneben und Esc schließen. Tastatur: F10 oder Wahltaste allein holen den Fokus in die
  // Leiste (hotkeys), Pfeil links und rechts wandern und wechseln das offene Menü, Pfeil runter, Enter und Leertaste
  // öffnen, Pfeil hoch öffnet von unten, im Menü Pfeile, Enter, Esc. Bei großer Schrift bricht die Leiste um,
  // kein Menü wandert weg; das Aufklappmenü steht in der obersten Ebene unter der Leiste und rollt, wenn der Platz
  // nach unten nicht reicht.
  // Kürzel (shortcuts): die Leiste führt die Kürzel ihrer Einträge selbst aus (ein Verteiler für alle Menüs, auch in
  // Untermenüs) und meldet sie über onselect wie einen Klick; gesperrte Einträge führt sie nicht aus, sondern meldet
  // sie über onblocked (Grund zeigen, etwa in der Statuszeile). Die Schreibweise der Kürzel ist frei (⌘⇧N wie ⇧⌘N).
  // Textfelder behalten ihre Kürzel; ein Eintrag mit inFields gilt auch dort (true überall, ein Selektor nur in
  // Feldern dieses Bereichs, etwa F5 oder ⌃G im Editor). Solange ein modaler Dialog offen ist, der die Leiste nicht
  // enthält, löst kein Kürzel aus, auch nicht mit dem Fokus im Dialog. Schon behandelte Tastendrücke
  // (defaultPrevented) zählen nicht. shortcutScope beschränkt den Verteiler auf Tastendrücke in einem Bereich.
  // Vorgabe aus (wie bisher).
  import Icon from '../foundations/Icon.svelte';
  import MenuList from '../overlays/MenuList.svelte';
  import { onPointerOutside } from '../helpers/focus.js';
  import { placeMenu, topLayer } from '../helpers/viewport.js';
  import { kuerzelVon, kuerzelImFeld, findeKuerzel, sperrenderDialog } from '../helpers/kuerzel.js';
  import { LAYER } from '../overlays/classes.js';
  import { APP_SIGN, MENUBAR, MENUBAR_ITEM, MENUBAR_LOGO } from './classes.js';

  /**
   * @typedef {import('../overlays/MenuList.svelte').MenuEntry} MenuEntry
   * @type {{
   *   menus: { label: string, items: MenuEntry[] }[], open?: string | null, label?: string,
   *   appName?: string, appHref?: string, appIcon?: string, appTitle?: string, hotkeys?: boolean,
   *   shortcuts?: boolean, shortcutScope?: HTMLElement | null,
   *   onselect?: (menu: string, entry: MenuEntry) => void, onblocked?: (menu: string, entry: MenuEntry) => void,
   *   start?: import('svelte').Snippet, end?: import('svelte').Snippet,
   *   class?: string
   * }}
   */
  let {
    menus,
    open = $bindable(null),
    label = 'Menüleiste',
    appName,
    appHref,
    appIcon = 'palette',
    appTitle,
    hotkeys = true,
    shortcuts = false,
    shortcutScope = null,
    onselect,
    onblocked,
    start,
    end,
    class: className = '',
  } = $props();

  /** @type {HTMLElement} */
  let root = $state(/** @type {any} */ (undefined));
  /** @type {HTMLButtonElement[]} */
  const points = [];
  let focusIndex = $state(0);
  /** @type {false | 'first' | 'last'} */
  let from = $state(false);

  /** @param {number} i @param {false | 'first' | 'last'} where */
  function show(i, where) {
    from = where;
    focusIndex = i;
    open = menus[i].label;
  }
  /** @param {number} [refocus] */
  function hide(refocus) {
    open = null;
    if (refocus !== undefined) points[refocus]?.focus();
  }
  const wrap = (/** @type {number} */ i) => (i + menus.length) % menus.length;

  $effect(() => {
    if (open === null) return;
    return onPointerOutside(() => [root], () => hide());
  });

  // F10 oder die Wahltaste allein holen den Fokus auf den ersten Menüpunkt
  $effect(() => {
    if (!hotkeys) return;
    let altAlone = false;
    const down = (/** @type {KeyboardEvent} */ e) => {
      altAlone = e.key === 'Alt';
      if (e.key === 'F10' && !e.shiftKey) {
        e.preventDefault();
        points[focusIndex]?.focus();
      }
    };
    const up = (/** @type {KeyboardEvent} */ e) => {
      if (e.key === 'Alt' && altAlone) points[focusIndex]?.focus();
      altAlone = false;
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  });

  // Verteiler der Kürzel: sucht den Eintrag zum Tastendruck in allen Menüs und führt ihn aus (gesperrt: onblocked)
  $effect(() => {
    if (!shortcuts) return;
    const down = (/** @type {KeyboardEvent} */ e) => {
      if (e.defaultPrevented || e.isComposing) return;
      const target = /** @type {Node | null} */ (e.target);
      if (shortcutScope && !(target && shortcutScope.contains(target))) return;
      if (sperrenderDialog(root)) return;
      const lesarten = kuerzelVon(e);
      for (const menu of menus) {
        const entry = findeKuerzel(menu.items, lesarten);
        if (!entry?.shortcut) continue;
        if (kuerzelImFeld(e, entry.shortcut, entry.inFields)) return;
        e.preventDefault();
        if (entry.disabled) {
          onblocked?.(menu.label, entry);
        } else {
          const shown = menus.findIndex((m) => m.label === open);
          if (shown !== -1) hide(root.contains(document.activeElement) ? shown : undefined);
          onselect?.(menu.label, entry);
        }
        return;
      }
    };
    window.addEventListener('keydown', down);
    return () => window.removeEventListener('keydown', down);
  });

  /** @param {KeyboardEvent} event @param {number} i */
  function onkeydown(event, i) {
    const isOpen = open !== null;
    const go = (/** @type {number} */ next) => {
      event.preventDefault();
      focusIndex = next;
      points[next]?.focus();
      if (isOpen) show(next, 'first');
    };
    if (event.key === 'ArrowRight') go(wrap(i + 1));
    else if (event.key === 'ArrowLeft') go(wrap(i - 1));
    else if (event.key === 'Home') go(0);
    else if (event.key === 'End') go(menus.length - 1);
    else if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      show(i, 'first');
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      show(i, 'last');
    } else if (event.key === 'Escape' && isOpen) {
      event.preventDefault();
      hide(i);
    }
  }

  /** @param {'escape' | 'left' | 'right' | 'tab'} reason @param {number} i */
  function closed(reason, i) {
    if (reason === 'left' || reason === 'right') {
      const next = wrap(i + (reason === 'right' ? 1 : -1));
      points[next]?.focus();
      show(next, 'first');
    } else {
      hide(i);
    }
  }

  /** @param {{ label: string }} menu @param {number} i @param {MenuEntry} entry */
  function choose(menu, i, entry) {
    onselect?.(menu.label, entry);
    hide(i);
  }
</script>

<header bind:this={root} data-el="atelier/menu-bar" class={[MENUBAR, className]}>
  {#if appName}
    <a class={MENUBAR_LOGO} href={appHref} title={appTitle}>
      <span class={APP_SIGN}><Icon name={appIcon} /></span>{appName}
    </a>
  {/if}
  {@render start?.()}
  <div role="menubar" aria-label={label} class="flex min-w-0 flex-wrap items-center gap-at-l2">
    {#each menus as menu, i (menu.label)}
      <div class="relative">
        <button
          bind:this={points[i]}
          type="button"
          role="menuitem"
          aria-haspopup="menu"
          aria-expanded={open === menu.label ? 'true' : 'false'}
          tabindex={i === focusIndex ? 0 : -1}
          onclick={(e) => {
            // Tastatur löst über onkeydown aus; der nachfolgende Klick der Leertaste (detail 0) zählt nicht
            if (e.detail === 0) return;
            if (open === menu.label) hide();
            else show(i, false);
          }}
          onpointerenter={() => {
            if (open !== null && open !== menu.label) show(i, false);
          }}
          onkeydown={(e) => onkeydown(e, i)}
          onfocus={() => (focusIndex = i)}
          class={MENUBAR_ITEM}
        >
          {menu.label}
        </button>
        {#if open === menu.label}
          <div
            class={['fixed inset-auto m-0 overflow-visible border-0 bg-transparent p-0 text-at-text', LAYER.menue]}
            use:topLayer
            use:placeMenu={{ anchor: points[i], side: 'below', edge: root, offset: 1 }}
          >
            <MenuList
              items={menu.items}
              label={menu.label}
              autofocus={from}
              onselect={(entry) => choose(menu, i, entry)}
              onclose={(reason) => closed(reason, i)}
            />
          </div>
        {/if}
      </div>
    {/each}
  </div>
  {#if end}<div class="ml-auto flex min-w-0 flex-wrap items-center gap-at-l6">{@render end()}</div>{/if}
</header>
