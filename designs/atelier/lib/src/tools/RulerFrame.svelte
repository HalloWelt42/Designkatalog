<script>
  // atelier/ruler-frame - Lineale mit Hilfslinien um eine Fläche (B7 mit B8): Linealecke 18 x 18, Lineal oben und links,
  // darin die Fläche (Snippet children, etwa die Arbeitsfläche) und darüber die Hilfslinien in --at-hilfslinie (Zeichen im
  // Bild, Deckkraft 0,8). Aus einem Lineal ziehen legt eine Hilfslinie an, schon beim Zug sichtbar; eine Hilfslinie
  // ziehen verschiebt sie, zurück ins Lineal gezogen löscht sie. Hilfslinien sind mit der Tastatur erreichbar: Pfeile
  // ±1 px (Umschalt ±10), Entf löscht. Der Zeiger über der Fläche erscheint als Marke in beiden Linealen. Die Lage
  // rechnet in Bildpixeln aus origin (Bildpixel an der linken oberen Ecke der Fläche) und zoom.
  import Ruler from './Ruler.svelte';
  import { RULER_CORNER } from './classes.js';

  /**
   * @typedef {{ id: string, axis: 'x' | 'y', px: number }} Guide
   * @type {{
   *   guides?: Guide[], origin?: { x: number, y: number }, zoom?: number, locked?: boolean, label?: string,
   *   onchange?: (guides: Guide[]) => void, class?: string, children?: import('svelte').Snippet
   * }}
   */
  let { guides = $bindable([]), origin = { x: 0, y: 0 }, zoom = 1, locked = false, label = 'Arbeitsfläche mit Linealen', onchange, class: className = '', children } = $props();

  let pointer = $state(/** @type {{ x: number, y: number } | null} */ (null));
  let draft = $state(/** @type {{ axis: 'x' | 'y', px: number } | null} */ (null));
  let moving = $state(/** @type {string | null} */ (null));
  /** @type {HTMLDivElement | undefined} */
  let area = $state();
  let counter = 0;

  const tell = () => onchange?.(guides);
  const toScreen = (/** @type {'x' | 'y'} */ axis, /** @type {number} */ px) => (px - origin[axis]) * zoom;

  /** @param {PointerEvent} event */
  function track(event) {
    if (!area) return;
    const r = area.getBoundingClientRect();
    const inside = event.clientX >= r.left && event.clientX <= r.right && event.clientY >= r.top && event.clientY <= r.bottom;
    pointer = inside ? { x: Math.round(origin.x + (event.clientX - r.left) / zoom), y: Math.round(origin.y + (event.clientY - r.top) / zoom) } : null;
  }

  /** @param {'x' | 'y'} axis @param {number} px */
  function add(axis, px) {
    if (locked) return;
    guides = [...guides, { id: `hl-${Date.now()}-${counter++}`, axis, px }];
    draft = null;
    tell();
  }
  /** @param {string} id */
  function remove(id) {
    guides = guides.filter((g) => g.id !== id);
    tell();
  }
  /** @param {string} id @param {number} px */
  function move(id, px) {
    guides = guides.map((g) => (g.id === id ? { ...g, px } : g));
    tell();
  }

  /** @param {PointerEvent & { currentTarget: HTMLElement }} event @param {Guide} guide */
  function guideDown(event, guide) {
    if (locked || event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.focus();
    event.currentTarget.setPointerCapture(event.pointerId);
    moving = guide.id;
  }
  /** @param {PointerEvent} event @param {Guide} guide */
  function guideMove(event, guide) {
    if (moving !== guide.id || !area) return;
    const r = area.getBoundingClientRect();
    const px = guide.axis === 'x' ? origin.x + (event.clientX - r.left) / zoom : origin.y + (event.clientY - r.top) / zoom;
    move(guide.id, Math.round(px));
  }
  /** @param {PointerEvent} event @param {Guide} guide */
  function guideUp(event, guide) {
    if (moving !== guide.id || !area) return;
    moving = null;
    const r = area.getBoundingClientRect();
    // zurück ins Lineal gezogen: löschen
    if ((guide.axis === 'x' && event.clientY < r.top) || (guide.axis === 'y' && event.clientX < r.left)) remove(guide.id);
  }
  /** @param {KeyboardEvent} event @param {Guide} guide */
  function guideKey(event, guide) {
    if (locked) return;
    const d = event.shiftKey ? 10 : 1;
    const step =
      guide.axis === 'x' ? { ArrowLeft: -d, ArrowRight: d }[event.key] : { ArrowUp: -d, ArrowDown: d }[event.key];
    if (step) {
      event.preventDefault();
      move(guide.id, guide.px + step);
    } else if (event.key === 'Delete' || event.key === 'Backspace') {
      event.preventDefault();
      remove(guide.id);
    }
  }
</script>

<div
  data-el="atelier/ruler-frame"
  role="group"
  aria-label={label}
  class={['grid min-h-0 min-w-0 grid-cols-[var(--at-lineal)_minmax(0,1fr)] grid-rows-[var(--at-lineal)_minmax(0,1fr)]', className]}
  onpointermove={track}
  onpointerleave={() => (pointer = null)}
>
  <span class={RULER_CORNER} aria-hidden="true"></span>
  <Ruler
    start={origin.x}
    {zoom}
    pointer={pointer?.x ?? null}
    ondrag={(px) => (draft = px === null ? null : { axis: 'x', px })}
    onguide={(px) => add('x', px)}
  />
  <Ruler
    orientation="vertical"
    start={origin.y}
    {zoom}
    pointer={pointer?.y ?? null}
    ondrag={(px) => (draft = px === null ? null : { axis: 'y', px })}
    onguide={(px) => add('y', px)}
  />
  <div bind:this={area} class="relative min-h-0 min-w-0 overflow-hidden">
    {@render children?.()}
    {#each guides as guide (guide.id)}
      {@const at = toScreen(guide.axis, guide.px)}
      <span
        role="slider"
        tabindex="0"
        aria-label={guide.axis === 'x' ? 'Senkrechte Hilfslinie' : 'Waagrechte Hilfslinie'}
        aria-orientation={guide.axis === 'x' ? 'horizontal' : 'vertical'}
        aria-valuenow={guide.px}
        aria-valuetext={`${guide.px} px; Pfeile verschieben, Entf löscht`}
        title={locked ? 'Hilfslinien sind gesperrt' : 'Ziehen verschiebt, ins Lineal ziehen löscht'}
        onpointerdown={(e) => guideDown(e, guide)}
        onpointermove={(e) => guideMove(e, guide)}
        onpointerup={(e) => guideUp(e, guide)}
        onkeydown={(e) => guideKey(e, guide)}
        class={[
          'group/linie absolute z-1 outline-none',
          guide.axis === 'x' ? 'top-0 bottom-0 w-at-l5 -translate-x-1/2' : 'right-0 left-0 h-at-l5 -translate-y-1/2',
          locked ? 'cursor-default' : guide.axis === 'x' ? 'cursor-ew-resize' : 'cursor-ns-resize',
        ]}
        style:left={guide.axis === 'x' ? `${at}px` : undefined}
        style:top={guide.axis === 'y' ? `${at}px` : undefined}
      >
        <span
          class={[
            'absolute bg-at-hilfslinie opacity-80 group-focus-visible/linie:opacity-100',
            guide.axis === 'x' ? 'top-0 bottom-0 left-1/2 w-px group-focus-visible/linie:w-at-l2' : 'top-1/2 right-0 left-0 h-px group-focus-visible/linie:h-at-l2',
          ]}
        ></span>
      </span>
    {/each}
    {#if draft}
      <span
        class={['pointer-events-none absolute bg-at-hilfslinie opacity-80', draft.axis === 'x' ? 'top-0 bottom-0 w-px' : 'right-0 left-0 h-px']}
        style:left={draft.axis === 'x' ? `${toScreen('x', draft.px)}px` : undefined}
        style:top={draft.axis === 'y' ? `${toScreen('y', draft.px)}px` : undefined}
      ></span>
    {/if}
  </div>
</div>
