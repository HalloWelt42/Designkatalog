<script>
  // atelier/context-menu - Kontextmenü (B11 .be-kontext): Rechtsklick auf den Bereich (oder Umschalt+F10 und die
  // Menütaste bei Fokus) öffnet das Menü am Zeiger, ohne Ecke, mindestens 230 px, Kopf leise ("Ebenen unter dem
  // Zeiger"), Zeilen 3 px 12 px 3 px 8 px mit Symbol 11 px, Kürzeln, Untermenüs (Dreieck) und gesperrten Zeilen mit
  // Grund. Überfahren --at-wahl mit normaler Schrift wie in der Menüleiste (Festlegung). Lage am Zeiger, im Fenster
  // gehalten (Rand 8 px), oberste Ebene. Klick daneben, Esc und Tab schließen; der Fokus kehrt zum Bereich zurück.
  // Der Bereich ist der Inhalt (children) mit Namen (label); Inhalte je Ort gibt items, auch abhängig vom Ziel
  // (items als Funktion des Ereignisses).
  // Aus dem Programm (bind:this): openAt({ x, y }) öffnet das Menü an einem Punkt im Fenster, openAt(element) unter
  // einem Element (etwa einem Knopf "Mehr"); options.items ersetzt die Einträge für dieses Mal, options.keyboard
  // setzt den Fokus auf die erste Zeile, der Fokus kehrt danach zum Element (sonst zum Bereich) zurück. close()
  // schließt, isOpen() sagt, ob es offen ist.
  import MenuList from '../overlays/MenuList.svelte';
  import { onPointerOutside } from '../helpers/focus.js';
  import { keepInViewport, topLayer } from '../helpers/viewport.js';
  import { LAYER } from '../overlays/classes.js';
  import { FOCUS } from '../helpers/classes.js';

  /**
   * @typedef {import('../overlays/MenuList.svelte').MenuEntry} MenuEntry
   * @type {{
   *   items: MenuEntry[] | ((event: MouseEvent | KeyboardEvent) => MenuEntry[]), label: string,
   *   onselect?: (entry: MenuEntry) => void, onopen?: (event: MouseEvent | KeyboardEvent) => void,
   *   children: import('svelte').Snippet, class?: string
   * }}
   */
  let { items, label, onselect, onopen, children, class: className = '' } = $props();

  /** @type {HTMLDivElement} */
  let area;
  /** @type {HTMLDivElement | undefined} */
  let panel = $state();
  /** @type {{ x: number, y: number, items: MenuEntry[], keyboard: boolean } | null} */
  let at = $state(null);
  /** Ziel des Fokus nach dem Schließen, wenn das Programm das Menü an einem Element geöffnet hat */
  /** @type {HTMLElement | null} */
  let returnTo = null;
  /** Element, an dem das Programm das Menü geöffnet hat (Drücken darauf schließt nicht, der Aufrufer schaltet) */
  /** @type {HTMLElement | null} */
  let opener = null;

  /** @param {MouseEvent | KeyboardEvent} event @param {number} x @param {number} y @param {boolean} keyboard */
  function show(event, x, y, keyboard) {
    event.preventDefault();
    onopen?.(event);
    returnTo = null;
    opener = null;
    at = { x, y, items: typeof items === 'function' ? items(event) : items, keyboard };
  }
  function hide(refocus = true) {
    at = null;
    const back = returnTo;
    returnTo = null;
    opener = null;
    if (refocus) (back?.isConnected ? back : area)?.focus();
  }

  /**
   * Öffnet das Menü aus dem Programm: an einem Punkt (Fensterkoordinaten) oder unter einem Element.
   * @param {{ x: number, y: number } | HTMLElement} target
   * @param {{ items?: MenuEntry[], keyboard?: boolean, event?: MouseEvent | KeyboardEvent }} [options]
   */
  export function openAt(target, options = {}) {
    const element = target instanceof HTMLElement ? target : null;
    const r = element?.getBoundingClientRect();
    const x = r ? r.left : /** @type {{ x: number }} */ (target).x;
    const y = r ? r.bottom + 2 : /** @type {{ y: number }} */ (target).y;
    const event = options.event ?? new MouseEvent('contextmenu', { clientX: x, clientY: y });
    onopen?.(event);
    opener = element;
    returnTo = element ?? (document.activeElement instanceof HTMLElement && document.activeElement !== document.body ? document.activeElement : null);
    at = {
      x: Math.round(x),
      y: Math.round(y),
      items: options.items ?? (typeof items === 'function' ? items(event) : items),
      keyboard: options.keyboard ?? false,
    };
  }
  /** Schließt das Menü (Fokus zurück, wenn er im Menü lag) */
  export function close() {
    if (!at) return;
    hide(!!panel?.contains(document.activeElement));
  }
  /** Ist das Menü offen? */
  export function isOpen() {
    return at !== null;
  }

  /** @param {MouseEvent} event */
  function oncontextmenu(event) {
    show(event, event.clientX, event.clientY, false);
  }
  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if ((event.key === 'F10' && event.shiftKey) || event.key === 'ContextMenu') {
      const r = (/** @type {HTMLElement} */ (document.activeElement) ?? area).getBoundingClientRect();
      show(event, r.left + 8, r.top + Math.min(r.height, 24), true);
    }
  }

  // Der Bereich nimmt den Fokus, damit Umschalt+F10 und die Menütaste das Menü auch ohne Maus öffnen;
  // Fokus und Ereignisse hängen als Aktion am Bereich
  /** @param {HTMLElement} node */
  function bereich(node) {
    node.tabIndex = 0;
    node.addEventListener('contextmenu', oncontextmenu);
    node.addEventListener('keydown', onkeydown);
    return {
      destroy() {
        node.removeEventListener('contextmenu', oncontextmenu);
        node.removeEventListener('keydown', onkeydown);
      },
    };
  }

  $effect(() => {
    if (!at) return;
    return onPointerOutside(() => [panel, opener], () => hide(false));
  });

  /** @param {MenuEntry} entry */
  function choose(entry) {
    onselect?.(entry);
    hide();
  }
</script>

<div
  bind:this={area}
  data-el="atelier/context-menu"
  role="region"
  aria-label={label}
  use:bereich
  class={[FOCUS, 'outline-none', className]}
>
  {@render children()}
</div>

{#if at}
  <div
    bind:this={panel}
    class={['fixed inset-auto m-0 overflow-visible border-0 bg-transparent p-0 text-at-text', LAYER.kontext]}
    style:left="{at.x}px"
    style:top="{at.y}px"
    use:topLayer
    use:keepInViewport={{ axis: 'both', gap: 4 }}
  >
    <MenuList
      variant="kontext"
      items={at.items}
      {label}
      autofocus={at.keyboard ? 'first' : 'root'}
      onselect={choose}
      onclose={(reason) => (reason === 'escape' || reason === 'tab' ? hide() : undefined)}
    />
  </div>
{/if}
