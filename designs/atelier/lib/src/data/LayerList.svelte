<script>
  // atelier/layer-list - Ebenenliste mit Sichtbarkeit und Sperre (C5): Zeilen 32 px mit 1 px Linie, Spalten Auge (22 px),
  // Vorschau 34 x 22 auf Schachbrett (Bild über das Snippet preview; Einstellungs-, Filter-, Text-, Form- und
  // Gruppenebenen als Symbol), Maske 22 x 22 als Schwarzweiß-Vorschau, Name mit benannter Maske darunter (10,5 px),
  // Zusatz (Schloss, Verknüpfung). Gruppen rücken ihre Ebenen 16 px je Tiefe ein, ausgeblendete Ebenen zeigen den Namen
  // leise. Wahl nur über Fläche: die zuletzt gewählte Ebene --at-wahl, weitere gewählte heller (Abweichung C5 .mit),
  // Überfahren --at-hover, Fokus als Fläche; nie ein Rand. Mehrfachauswahl mit Befehlstaste und Umschalt.
  // Umordnen durch Ziehen: Vorschau unter dem Zeiger und Einfügelinie (3 px Bernstein mit Punkt, eingerückt auf die
  // Tiefe); fixierte Ebenen bleiben liegen und nennen den Grund. Kopf (head): Mischmodus, Deckkraft und Fläche der
  // gewählten Ebene (Zahlfeld mit Werteziehen), Fixieren (Transparente Pixel, Bildpixel, Position, Alles).
  // Fuß (foot): Verbinden, Maske, Einstellungsebene, Gruppe, Neue Ebene ⇧⌘N, Löschen; was gerade nicht geht, ist gesperrt und nennt den Grund.
  // Tastatur: Pfeil hoch und runter wählen (Umschalt erweitert), Wahltaste mit Pfeil verschiebt, Entf löscht, ⇧⌘N legt an.
  import Icon from '../foundations/Icon.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import ButtonGroup from '../actions/ButtonGroup.svelte';
  import NumberField from '../tools/NumberField.svelte';
  import Select from '../forms/Select.svelte';
  import { FOCUS, FOCUS_SELECTED } from '../helpers/classes.js';
  import { CHECKERBOARD_SMALL } from '../content/classes.js';
  import { waehle, mods, sortiert } from './auswahl.js';
  import { ROW_SELECTED, ROW_SELECTED_MORE, DROP_LINE, DRAG_GHOST } from './classes.js';

  /**
   * @typedef {{ id: string, name: string, kind?: 'bild' | 'text' | 'form' | 'einstellung' | 'filter' | 'gruppe', icon?: string,
   *   visible?: boolean, blend?: string, opacity?: number, fill?: number, depth?: number, mask?: string, linked?: boolean,
   *   lock?: { transparent?: boolean, bild?: boolean, position?: boolean, alles?: boolean } }} Layer
   * @type {{ layers: Layer[], selected?: string[], label?: string, head?: boolean, foot?: boolean,
   *   onmessage?: (text: string) => void, class?: string, preview?: import('svelte').Snippet<[Layer]> }}
   */
  let { layers = $bindable([]), selected = $bindable([]), label = 'Ebenen', head = true, foot = true, onmessage, class: className = '', preview } = $props();

  const uid = $props.id();
  /** @type {HTMLElement} */
  let list;
  /** @type {Record<string, HTMLElement>} */
  const rows = {};
  let anchor = $state(/** @type {string | null} */ (selected.at(-1) ?? null));
  let focusId = $state(/** @type {string | null} */ (null));
  let drag = $state(/** @type {{ ids: string[], x: number, y: number, index: number, line: number, depth: number } | null} */ (null));
  let counter = 1;

  const order = $derived(layers.map((l) => l.id));
  const primaryId = $derived(anchor && selected.includes(anchor) ? anchor : (selected.at(-1) ?? null));
  const primaryIndex = $derived(layers.findIndex((l) => l.id === primaryId));
  const primary = $derived(primaryIndex === -1 ? undefined : layers[primaryIndex]);
  const current = $derived(focusId && order.includes(focusId) ? focusId : (primaryId ?? order[0]));

  const KIND_ICON = { text: 'font', form: 'shapes', einstellung: 'circle-half-stroke', filter: 'droplet', gruppe: 'folder' };
  const fixed = (l) => !!(l.lock?.alles || l.lock?.position);
  const locked = (l) => !!(l.lock?.alles || l.lock?.transparent || l.lock?.bild || l.lock?.position);

  /** Nach einem Ziehen folgt ein Klick auf die Zeile; er darf die Wahl nicht zurücksetzen */
  let justDragged = false;

  function select(event, id) {
    if (justDragged) {
      justDragged = false;
      return;
    }
    const next = waehle(order, selected, id, mods(event), anchor);
    selected = next.selected;
    anchor = next.anchor;
    focusId = id;
  }

  function toggleVisible(layer) {
    layer.visible = layer.visible === false;
  }

  // ---------- Umordnen ----------
  function moveIds(ids, index) {
    const moving = layers.filter((l) => ids.includes(l.id));
    const before = layers.slice(0, index).filter((l) => !ids.includes(l.id)).length;
    const rest = layers.filter((l) => !ids.includes(l.id));
    rest.splice(before, 0, ...moving);
    layers = rest;
  }

  function onpointerdown(event, layer) {
    if (event.button !== 0 || /** @type {HTMLElement} */ (event.target).closest('button')) return;
    const start = { x: event.clientX, y: event.clientY };
    const target = /** @type {HTMLElement} */ (event.currentTarget);
    target.setPointerCapture(event.pointerId);
    const ids = selected.includes(layer.id) ? [...selected] : [layer.id];
    const onmove = (e) => {
      if (!drag && Math.hypot(e.clientX - start.x, e.clientY - start.y) < 4) return;
      if (!drag && layers.some((l) => ids.includes(l.id) && fixed(l))) {
        onmessage?.('Fixierte Ebenen lassen sich nicht verschieben. Erst Fixieren: Position lösen.');
        cleanup();
        return;
      }
      const box = list.getBoundingClientRect();
      const rects = layers.map((l) => rows[l.id].getBoundingClientRect());
      let index = rects.findIndex((r) => e.clientY < r.top + r.height / 2);
      if (index === -1) index = layers.length;
      const line = (index < layers.length ? rects[index].top : rects[layers.length - 1].bottom) - box.top;
      const depth = layers[Math.min(index, layers.length - 1)]?.depth ?? 0;
      drag = { ids, x: e.clientX, y: e.clientY, index, line, depth };
    };
    const onup = () => {
      if (drag) {
        moveIds(drag.ids, drag.index);
        justDragged = true;
        setTimeout(() => (justDragged = false), 0);
      }
      cleanup();
    };
    const cleanup = () => {
      drag = null;
      target.removeEventListener('pointermove', onmove);
      target.removeEventListener('pointerup', onup);
      target.removeEventListener('pointercancel', cleanup);
    };
    target.addEventListener('pointermove', onmove);
    target.addEventListener('pointerup', onup);
    target.addEventListener('pointercancel', cleanup);
  }

  // ---------- Befehle (Fuß und Tasten) ----------
  function addLayer() {
    const at = primaryIndex === -1 ? 0 : primaryIndex;
    const layer = { id: `neu-${uid}-${counter}`, name: `Ebene ${counter++}`, kind: 'bild', visible: true, blend: 'normal', opacity: 100, fill: 100, depth: primary?.depth ?? 0 };
    layers = [...layers.slice(0, at), layer, ...layers.slice(at)];
    selected = [layer.id];
    anchor = layer.id;
  }

  function addAdjustment() {
    const at = primaryIndex === -1 ? 0 : primaryIndex;
    const layer = { id: `licht-${uid}-${counter++}`, name: 'Licht', kind: 'einstellung', visible: true, blend: 'normal', opacity: 100, fill: 100, depth: primary?.depth ?? 0, mask: primary?.name };
    layers = [...layers.slice(0, at), layer, ...layers.slice(at)];
    selected = [layer.id];
    anchor = layer.id;
  }

  function addMask() {
    if (primary) primary.mask = primary.name;
  }

  function linkSelected() {
    const all = layers.filter((l) => selected.includes(l.id));
    const on = !all.every((l) => l.linked);
    for (const l of all) l.linked = on;
  }

  function groupSelected() {
    const ids = sortiert(order, selected);
    const first = layers.findIndex((l) => ids.includes(l.id));
    const depth = layers[first].depth ?? 0;
    const group = { id: `gruppe-${uid}-${counter}`, name: `Gruppe ${counter++}`, kind: 'gruppe', visible: true, blend: 'normal', opacity: 100, fill: 100, depth };
    const inner = layers.filter((l) => ids.includes(l.id)).map((l) => ({ ...l, depth: depth + 1 }));
    const rest = layers.filter((l) => !ids.includes(l.id));
    const at = layers.slice(0, first).filter((l) => !ids.includes(l.id)).length;
    rest.splice(at, 0, group, ...inner);
    layers = rest;
    selected = [group.id];
    anchor = group.id;
  }

  function deleteSelected() {
    const gone = layers.filter((l) => selected.includes(l.id) && !locked(l)).map((l) => l.id);
    if (!gone.length) return;
    const index = layers.findIndex((l) => gone.includes(l.id));
    layers = layers.filter((l) => !gone.includes(l.id));
    const next = layers[Math.min(index, layers.length - 1)];
    selected = next ? [next.id] : [];
    anchor = next?.id ?? null;
  }

  const deletable = $derived(layers.some((l) => selected.includes(l.id) && !locked(l)));
  const deleteReason = $derived(!selected.length ? 'Erst eine Ebene wählen' : 'Gewählte Ebenen sind fixiert');

  function onkeydown(event, index) {
    const meta = event.metaKey || event.ctrlKey;
    if (meta && event.shiftKey && event.key.toLowerCase() === 'n') {
      addLayer();
    } else if (event.key === 'Delete' || event.key === 'Backspace') {
      deleteSelected();
    } else if ((event.key === 'ArrowUp' || event.key === 'ArrowDown') && event.altKey) {
      const ids = sortiert(order, selected.length ? selected : [order[index]]);
      if (layers.some((l) => ids.includes(l.id) && fixed(l))) {
        onmessage?.('Fixierte Ebenen lassen sich nicht verschieben.');
        return;
      }
      const first = order.indexOf(ids[0]);
      const lastIdx = order.indexOf(ids.at(-1));
      if (event.key === 'ArrowUp' && first > 0) moveIds(ids, first - 1);
      if (event.key === 'ArrowDown' && lastIdx < order.length - 1) moveIds(ids, lastIdx + 2);
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      const next = order[index + (event.key === 'ArrowDown' ? 1 : -1)];
      if (!next) return;
      if (event.shiftKey) selected = waehle(order, selected, next, { shift: true }, anchor ?? order[index]).selected;
      else {
        selected = [next];
        anchor = next;
      }
      focusId = next;
      rows[next]?.focus();
    } else if (event.key === ' ') {
      select({ metaKey: true }, order[index]);
    } else return;
    event.preventDefault();
  }

  const lockButtons = [
    { key: 'transparent', icon: 'chess-board', label: 'Transparente Pixel fixieren' },
    { key: 'bild', icon: 'paintbrush', label: 'Bildpixel fixieren' },
    { key: 'position', icon: 'arrows-up-down-left-right', label: 'Position fixieren' },
    { key: 'alles', icon: 'lock', label: 'Alles fixieren' },
  ];
  function toggleLock(key) {
    if (!primary) return;
    primary.lock = { ...primary.lock, [key]: !primary.lock?.[key] };
  }

  const noLayer = 'Erst eine Ebene wählen';
  const BLEND_MODES = [
    { value: 'normal', label: 'Normal' },
    { group: 'Abdunkeln', options: [{ value: 'abdunkeln', label: 'Abdunkeln' }, { value: 'multiplizieren', label: 'Multiplizieren' }] },
    { group: 'Aufhellen', options: [{ value: 'aufhellen', label: 'Aufhellen' }, { value: 'negativ-multiplizieren', label: 'Negativ multiplizieren' }] },
    { group: 'Kontrast', options: [{ value: 'ineinanderkopieren', label: 'Ineinanderkopieren' }, { value: 'weiches-licht', label: 'Weiches Licht' }] },
    { group: 'Farbe', options: [{ value: 'farbton', label: 'Farbton' }, { value: 'saettigung', label: 'Sättigung' }, { value: 'farbe', label: 'Farbe' }, { value: 'luminanz', label: 'Luminanz' }] },
  ];
  const indent = (l) => `margin-left: calc(${(l.depth ?? 0)} * 1rem * var(--at-faktor))`;
</script>

<div data-el="atelier/layer-list" class={['flex min-w-0 flex-col', className]}>
  {#if head}
    <div class="grid gap-at-l4 pb-at-l4">
      <div class="flex min-w-0 flex-wrap items-center gap-at-l4">
        <span class="min-w-0 flex-1">
          {#if primary}
            <Select label="Mischmodus" options={BLEND_MODES} bind:value={layers[primaryIndex].blend} />
          {:else}
            <Select label="Mischmodus" options={BLEND_MODES} value="normal" disabled reason={noLayer} />
          {/if}
        </span>
        {#if primary}
          <NumberField label="Deckkraft:" bind:value={layers[primaryIndex].opacity} unit="%" min={0} max={100} vorgabe={100} width="b48" />
        {:else}
          <NumberField label="Deckkraft:" value={100} unit="%" width="b48" disabled reason={noLayer} />
        {/if}
      </div>
      <div class="flex min-w-0 flex-wrap items-center gap-at-l2 text-at-text-2">
        <span class="mr-at-l2" aria-hidden="true">Fixieren:</span>
        <ButtonGroup joined label="Fixieren">
          {#each lockButtons as b (b.key)}
            <IconButton variant="klein" label={b.label} icon={b.icon} pressed={!!primary?.lock?.[b.key]} disabled={!primary} reason={noLayer} onclick={() => toggleLock(b.key)} />
          {/each}
        </ButtonGroup>
        <span class="ml-auto flex items-center gap-at-l4">
          {#if primary}
            <NumberField label="Fläche:" bind:value={layers[primaryIndex].fill} unit="%" min={0} max={100} vorgabe={100} width="b48" />
          {:else}
            <NumberField label="Fläche:" value={100} unit="%" width="b48" disabled reason={noLayer} />
          {/if}
        </span>
      </div>
    </div>
  {/if}

  <div bind:this={list} role="listbox" aria-label={label} aria-multiselectable="true" class="relative flex min-w-0 flex-col border-t border-at-rand">
    {#each layers as layer, i (layer.id)}
      {@const on = selected.includes(layer.id)}
      {@const isPrimary = layer.id === primaryId}
      {@const hidden = layer.visible === false}
      {@const symbol = layer.icon ?? KIND_ICON[layer.kind ?? 'bild']}
      <div
        bind:this={rows[layer.id]}
        role="option"
        aria-selected={on}
        tabindex={layer.id === current ? 0 : -1}
        onclick={(e) => select(e, layer.id)}
        onpointerdown={(e) => onpointerdown(e, layer)}
        onkeydown={(e) => onkeydown(e, i)}
        onfocus={() => (focusId = layer.id)}
        class={[
          'grid h-at-ebene shrink-0 cursor-pointer touch-none grid-cols-[calc(1.375rem*var(--at-faktor))_auto_auto_minmax(0,1fr)_auto] items-center gap-at-l6 border-b border-at-rand pr-at-l8 pl-at-l4 select-none',
          on ? [isPrimary ? ROW_SELECTED : ROW_SELECTED_MORE, FOCUS_SELECTED] : [FOCUS, 'hover:bg-at-hover'],
          drag?.ids.includes(layer.id) && 'opacity-60',
        ]}
      >
        <button
          type="button"
          tabindex="-1"
          aria-pressed={!hidden}
          aria-label="Sichtbar: {layer.name}"
          onclick={(e) => {
            e.stopPropagation();
            toggleVisible(layer);
          }}
          class={['grid size-[calc(1.375rem*var(--at-faktor))] cursor-pointer place-items-center border-0 bg-transparent p-0 text-at-einheit hover:text-at-text', hidden ? 'text-at-text-3' : 'text-at-text-2']}
        >
          <Icon name={hidden ? 'eye-slash' : 'eye'} />
        </button>
        <span
          style={indent(layer)}
          class={[
            'grid h-[calc(1.375rem*var(--at-faktor))] w-[calc(2.125rem*var(--at-faktor))] place-items-center overflow-hidden border border-at-rand text-at-einheit [&_img]:pointer-events-none [&_img]:size-full [&_img]:object-cover',
            symbol ? 'bg-at-feld text-at-text-2' : CHECKERBOARD_SMALL,
          ]}
        >
          {#if symbol}<Icon name={symbol} variant={layer.kind === 'gruppe' ? 'regular' : 'solid'} />{:else if preview}{@render preview(layer)}{/if}
        </span>
        {#if layer.mask}
          <span
            title="Maske: {layer.mask}"
            class="block size-[calc(1.375rem*var(--at-faktor))] border border-at-rand bg-[linear-gradient(90deg,var(--at-ameise-b)_0_32%,var(--at-ameise-a)_32%_76%,var(--at-ameise-b)_76%)]"
          ></span>
        {:else}
          <span></span>
        {/if}
        <span class={['min-w-0', hidden && 'text-at-text-3']}>
          <span class="block truncate">{layer.name}</span>
          {#if layer.mask}<small class="block truncate text-at-mass text-at-text-3"><Icon name="mask" class="mr-at-l4 text-[calc(0.5625rem*var(--at-faktor))]" />{layer.mask}</small>{/if}
        </span>
        <span class="flex items-center gap-at-l4 text-at-einheit text-at-text-3">
          {#if layer.linked}<Icon name="link" label="verbunden" />{/if}
          {#if locked(layer)}<Icon name="lock" label="fixiert" />{/if}
          {#if (layer.opacity ?? 100) < 100}<span class="font-at-zahl">{layer.opacity} %</span>{/if}
        </span>
      </div>
    {/each}
    {#if drag}
      <span class={DROP_LINE} style="top: {drag.line}px; left: calc((1.625rem + {drag.depth} * 1rem) * var(--at-faktor))"></span>
    {/if}
  </div>

  {#if foot}
    <div class="flex flex-wrap justify-end gap-at-l1 px-at-l4 pt-at-l2">
      <IconButton label="Ebenen verbinden" icon="link" pressed={selected.length > 1 && layers.filter((l) => selected.includes(l.id)).every((l) => l.linked)} disabled={selected.length < 2} reason="Erst zwei oder mehr Ebenen wählen" onclick={linkSelected} />
      <IconButton label="Ebenenmaske hinzufügen" icon="mask" disabled={!primary || !!primary.mask} reason={primary ? 'Die Ebene hat schon eine Maske' : noLayer} onclick={addMask} />
      <IconButton label="Neue Einstellungsebene" icon="circle-half-stroke" onclick={addAdjustment} />
      <IconButton label="Neue Gruppe" icon="folder" iconVariant="regular" disabled={!selected.length} reason={noLayer} onclick={groupSelected} />
      <IconButton label="Neue Ebene" icon="square-plus" iconVariant="regular" shortcut="⇧⌘N" onclick={addLayer} />
      <IconButton label="Ebene löschen" icon="trash-can" iconVariant="regular" shortcut="Entf" disabled={!deletable} reason={deleteReason} onclick={deleteSelected} />
    </div>
  {/if}
</div>

{#if drag}
  <span class={DRAG_GHOST} style="left: {drag.x + 12}px; top: {drag.y + 10}px">
    {drag.ids.length === 1 ? layers.find((l) => l.id === drag?.ids[0])?.name : `${drag.ids.length} Ebenen`}
  </span>
{/if}
