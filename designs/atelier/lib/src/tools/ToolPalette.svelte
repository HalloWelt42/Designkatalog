<script>
  // atelier/tool-palette - Werkzeugpalette (B5 .wb-werkzeuge): Spalte 36 px auf --at-leiste mit Griff oben, je Gruppe ein
  // Werkzeug 30 x 28 (Symbol 13 px, --at-text-2), Abstand 6 px nach Gruppen mit gap. Das gewählte Werkzeug steht auf
  // --at-wahl ohne Ring (Abweichung B5). Eine Gruppe zeigt ihr zuletzt gewähltes Werkzeug; das Dreieck unten rechts sagt,
  // dass es weitere gibt. Rechtsklick, 450 ms Halten oder Pfeil rechts öffnen den Ausklapper (Menü B3) rechts daneben
  // mit Symbol, Name, "Leitstelle" in Flieder und Kürzel; Esc und Pfeil links schließen, der Fokus kehrt zurück.
  // Pfeil hoch und runter wandern durch die Werkzeuge, Enter und Leertaste wählen; die Einzeltasten der Werkzeuge
  // (V, M, B ...) wählen, solange der Fokus in der Palette liegt oder keys global ist; schon behandelte Tastendrücke
  // (defaultPrevented, etwa ein Kürzel der Menüleiste) und Tasten bei offenem modalem Dialog zählen nicht. Unten (Snippet footer) bleiben
  // Farbpaar und Maskierungsmodus stehen; wird die Höhe knapp, rollt nur die Liste. Gesperrte Werkzeuge nennen ihren
  // Grund als Kurzinfo und im Ausklapper als zweite Zeile. Klick auf das schon gewählte Werkzeug (auch im Ausklapper)
  // meldet onreselect(id), etwa um die Werkzeugoptionen zu zeigen oder das Werkzeug zurückzusetzen.
  import Icon from '../foundations/Icon.svelte';
  import Reason from '../helpers/Reason.svelte';
  import MenuList from '../overlays/MenuList.svelte';
  import { onPointerOutside } from '../helpers/focus.js';
  import { sperrenderDialog } from '../helpers/kuerzel.js';
  import { keepInViewport, topLayer } from '../helpers/viewport.js';
  import { TIP_ANCHOR } from '../helpers/classes.js';
  import { DISABLED } from '../actions/classes.js';
  import { TOOL_PALETTE, TOOL_PALETTE_GRIP, TOOL, TOOL_IDLE, TOOL_ON, TOOL_MORE } from './classes.js';

  /**
   * @typedef {{ id: string, label: string, icon: string, iconVariant?: 'solid' | 'regular', key?: string, leitstelle?: boolean,
   *   disabled?: boolean, reason?: string }} Tool
   * @typedef {{ id: string, tools: Tool[], gap?: boolean }} Group
   * @type {{
   *   groups: Group[], value?: string, label?: string, keys?: boolean, grip?: boolean,
   *   onchange?: (id: string) => void, onreselect?: (id: string) => void, class?: string, footer?: import('svelte').Snippet
   * }}
   */
  let { groups, value = $bindable(), label = 'Werkzeuge', keys = false, grip = true, onchange, onreselect, class: className = '', footer } = $props();

  const uid = $props.id();
  /** zuletzt gewähltes Werkzeug je Gruppe */
  let last = $state(/** @type {Record<string, string>} */ ({}));
  let focusIndex = $state(0);
  let flyout = $state(-1);
  let flyoutPos = $state({ left: 0, top: 0 });
  /** @type {HTMLButtonElement[]} */
  const buttons = $state([]);
  /** @type {HTMLDivElement | undefined} */
  let panel = $state();
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let holdTimer;
  /** Halten hat den Ausklapper geöffnet: der folgende Klick meldet kein erneutes Wählen */
  let held = false;

  /** @param {Group} group */
  const shownTool = (group) =>
    group.tools.find((t) => t.id === value) ?? group.tools.find((t) => t.id === last[group.id]) ?? group.tools[0];
  const selectedGroup = $derived(groups.findIndex((g) => g.tools.some((t) => t.id === value)));

  $effect(() => {
    if (selectedGroup !== -1) focusIndex = selectedGroup;
  });

  /** @param {Group} group @param {Tool} tool @param {boolean} [pointed] gewählt per Klick oder Ausklapper */
  function choose(group, tool, pointed = false) {
    if (tool.disabled) return;
    last[group.id] = tool.id;
    if (tool.id === value) {
      if (pointed) onreselect?.(tool.id);
      return;
    }
    value = tool.id;
    onchange?.(tool.id);
  }

  /** @param {number} i */
  function openFlyout(i) {
    if (groups[i].tools.length < 2) return;
    const r = buttons[i].getBoundingClientRect();
    flyoutPos = { left: Math.round(r.right + 2), top: Math.round(r.top) };
    flyout = i;
  }
  function closeFlyout(refocus = true) {
    const i = flyout;
    flyout = -1;
    if (refocus && i !== -1) buttons[i]?.focus();
  }

  $effect(() => {
    if (flyout === -1) return;
    const stop = onPointerOutside(() => [panel, buttons[flyout]], () => closeFlyout(false));
    const scroll = () => closeFlyout(false);
    window.addEventListener('scroll', scroll, { passive: true, capture: true });
    return () => {
      stop();
      window.removeEventListener('scroll', scroll, { capture: true });
    };
  });

  /** @param {KeyboardEvent} event @param {number} i */
  function keydown(event, i) {
    const move = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (move) {
      event.preventDefault();
      focusIndex = (i + move + groups.length) % groups.length;
      buttons[focusIndex]?.focus();
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      focusIndex = event.key === 'Home' ? 0 : groups.length - 1;
      buttons[focusIndex]?.focus();
    } else if (event.key === 'ArrowRight' || (event.key === 'F10' && event.shiftKey) || event.key === 'ContextMenu') {
      event.preventDefault();
      openFlyout(i);
    } else if (!keys) {
      shortcut(event);
    }
  }

  /** Einzeltaste wählt das Werkzeug; mehrfach drücken wechselt in der Gruppe @param {KeyboardEvent} event */
  function shortcut(event) {
    if (event.defaultPrevented || event.isComposing) return false;
    if (event.metaKey || event.ctrlKey || event.altKey || event.key.length !== 1) return false;
    const key = event.key.toUpperCase();
    for (const group of groups) {
      const hits = group.tools.filter((t) => t.key?.toUpperCase() === key && !t.disabled);
      if (!hits.length) continue;
      const at = hits.findIndex((t) => t.id === value);
      event.preventDefault();
      choose(group, hits[(at + 1) % hits.length]);
      return true;
    }
    return false;
  }

  $effect(() => {
    if (!keys) return;
    const handler = (/** @type {KeyboardEvent} */ e) => {
      const t = /** @type {HTMLElement} */ (e.target);
      if (t.closest('input, textarea, select, [contenteditable="true"], [role="menu"]')) return;
      if (sperrenderDialog(root)) return;
      shortcut(e);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  });

  /** @type {HTMLElement | undefined} */
  let root = $state();

  const items = $derived(
    flyout === -1
      ? []
      : groups[flyout].tools.map((t) => ({
          id: t.id,
          label: t.label,
          icon: t.icon,
          iconVariant: t.iconVariant,
          shortcut: t.key,
          ort: t.leitstelle ? 'Leitstelle' : undefined,
          disabled: t.disabled,
          reason: t.reason,
        })),
  );
</script>

<nav bind:this={root} data-el="atelier/tool-palette" aria-label={label} class={[TOOL_PALETTE, className]}>
  {#if grip}<span class={TOOL_PALETTE_GRIP} title="Werkzeugleiste ziehen" aria-hidden="true"><Icon name="grip-lines" /></span>{/if}
  <div class="flex min-h-0 flex-1 flex-col items-center gap-at-l1 overflow-y-auto [scrollbar-width:none]">
    {#each groups as group, i (group.id)}
      {@const tool = shownTool(group)}
      {@const on = group.tools.some((t) => t.id === value)}
      {@const more = group.tools.length > 1}
      {@const reasonId = `${uid}-grund-${i}`}
      <span class={[TIP_ANCHOR, 'inline-flex shrink-0']}>
        <button
          bind:this={buttons[i]}
          type="button"
          aria-label={tool.label}
          aria-pressed={on}
          aria-haspopup={more ? 'menu' : undefined}
          aria-expanded={more ? flyout === i : undefined}
          aria-disabled={tool.disabled ? 'true' : undefined}
          aria-describedby={tool.disabled && tool.reason ? reasonId : undefined}
          aria-keyshortcuts={tool.key}
          title={`${tool.label}${tool.key ? ` (${tool.key})` : ''}${more ? '; gedrückt halten oder Rechtsklick für weitere' : ''}`}
          tabindex={i === focusIndex ? 0 : -1}
          onclick={() => {
            focusIndex = i;
            choose(group, tool, !held);
            held = false;
          }}
          oncontextmenu={(e) => {
            e.preventDefault();
            openFlyout(i);
          }}
          onpointerdown={(e) => {
            held = false;
            if (e.button === 0 && more)
              holdTimer = setTimeout(() => {
                held = true;
                openFlyout(i);
              }, 450);
          }}
          onpointerup={() => clearTimeout(holdTimer)}
          onpointerleave={() => clearTimeout(holdTimer)}
          onkeydown={(e) => keydown(e, i)}
          class={[TOOL, on ? TOOL_ON : TOOL_IDLE, more && TOOL_MORE, DISABLED]}
        >
          <Icon name={tool.icon} variant={tool.iconVariant} />
        </button>
        {#if tool.disabled && tool.reason}<Reason id={reasonId} text={tool.reason} />{/if}
      </span>
      {#if group.gap}<span class="h-at-l6 shrink-0" aria-hidden="true"></span>{/if}
    {/each}
  </div>
  {#if footer}<div class="flex shrink-0 flex-col items-center gap-at-l4 pt-at-l6">{@render footer()}</div>{/if}
</nav>

{#if flyout !== -1}
  <div
    bind:this={panel}
    use:topLayer
    use:keepInViewport={{ open: flyout !== -1, axis: 'both' }}
    class="fixed inset-auto z-60 m-0 overflow-visible border-0 bg-transparent p-0 text-at-text"
    style:left="{flyoutPos.left}px"
    style:top="{flyoutPos.top}px"
  >
    <MenuList
      {items}
      label={`Werkzeuggruppe ${groups[flyout].tools[0].label}`}
      autofocus="first"
      onselect={(entry) => {
        const group = groups[flyout];
        const tool = group.tools.find((t) => t.id === entry.id);
        if (tool) choose(group, tool, true);
        closeFlyout();
      }}
      onclose={(reason) => (reason === 'escape' || reason === 'left' || reason === 'tab' ? closeFlyout(reason !== 'tab') : undefined)}
    />
  </div>
{/if}
