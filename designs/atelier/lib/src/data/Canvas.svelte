<script>
  // atelier/canvas - Arbeitsfläche mit Zoom und Auswahl (B8): neutrales --at-grund um die Leinwand, die Leinwand mit
  // Schachbrett (16 px) und dem Schatten der Leinwand, das Bild über das Snippet bild. Zeichen im Bild (von Regel 0.4
  // ausgenommen): Transformationsrahmen in --at-hilfslinie mit acht Anfassern 7 x 7 (weiß mit Rand #333), Auswahl als
  // Ameisen (weiß gestrichelt, wechselt alle 0,4 s nach Schwarz; bei weniger Bewegung still), Hilfslinien in Cyan über
  // die ganze Fläche, intelligente Hilfslinien in Magenta mit Maßschild, Raster über dem Bild (100 px, Unterteilung
  // 25 px) und ein Hinweis unten mittig. Zoom: Einpassen (höchstens 62 %, 48 px Rand), Befehlstaste mit + und -, 0 passt
  // ein, Befehlstaste mit Rad; zoom ist bindbar. Mit tool auswahl zieht der Zeiger eine Rechteckauswahl auf (in
  // Bildpixeln, gerundet), Esc hebt sie auf. Die Fläche rollt, wenn das Bild größer ist als sie.
  // origin (Bildpixel an der linken oberen Ecke der Fläche, für die Lineale) und viewport (sichtbarer Ausschnitt in
  // Bildpixeln, für den Navigator) sind bindbar und folgen Rollen, Zoom und Größe. Ein Maßschild mit x und y und
  // line false steht ohne Linie im Bild. frame.rotate dreht den Transformationsrahmen mit der Ebene (Grad, um die
  // Mitte). Die Fläche selbst setzt keine Lage: class darf sie absolut, fest oder klebend stellen.
  import { SCROLLBARS } from './classes.js';
  import { CHECKERBOARD } from '../content/classes.js';

  /**
   * @typedef {{ x: number, y: number, w: number, h: number }} Box
   * @type {{ width?: number, height?: number, zoom?: number, fit?: boolean, tool?: 'verschieben' | 'auswahl',
   *   frame?: (Box & { rotate?: number }) | null, selection?: Box | null, guides?: { x?: number[], y?: number[] },
   *   smart?: { x?: number, y?: number, label?: string, line?: boolean }[],
   *   origin?: { x: number, y: number }, viewport?: Box,
   *   grid?: boolean, hint?: string, label?: string, onselection?: (box: Box | null) => void, class?: string,
   *   bild?: import('svelte').Snippet }}
   */
  let {
    width = 1200,
    height = 630,
    zoom = $bindable(0.5),
    fit = true,
    tool = 'verschieben',
    frame = null,
    selection = $bindable(null),
    origin = $bindable({ x: 0, y: 0 }),
    viewport = $bindable({ x: 0, y: 0, w: 0, h: 0 }),
    guides = {},
    smart = [],
    grid = false,
    hint,
    label = 'Arbeitsfläche',
    onselection,
    class: className = '',
    bild,
  } = $props();

  const STEPS = [0.05, 0.1, 0.25, 0.33, 0.5, 0.62, 0.75, 1, 1.5, 2, 3, 4, 8];
  let areaW = $state(0);
  let areaH = $state(0);
  /** @type {HTMLElement} */
  let sheet;
  /** @type {HTMLElement} */
  let area;

  export function einpassen() {
    if (!areaW || !areaH) return;
    zoom = Math.max(0.05, Math.min(0.62, (areaW - 48) / width, (areaH - 48) / height));
  }

  let fitted = false;
  $effect(() => {
    if (fit && !fitted && areaW && areaH) {
      fitted = true;
      einpassen();
    }
  });

  /** Lage der Leinwand in ihrer Hülle (für die Hilfslinien), neu gemessen bei Zoom und Größe */
  let off = $state({ x: 0, y: 0 });
  $effect(() => {
    void zoom;
    void areaW;
    void areaH;
    queueMicrotask(() => sheet && (off = { x: sheet.offsetLeft, y: sheet.offsetTop }));
  });

  /** Ursprung und sichtbarer Ausschnitt in Bildpixeln, gemessen nach dem Zeichnen bei Rollen, Zoom und Größe */
  function measure() {
    if (!area || !sheet) return;
    const a = area.getBoundingClientRect();
    const b = sheet.getBoundingClientRect();
    const x = (a.left + area.clientLeft - b.left) / zoom;
    const y = (a.top + area.clientTop - b.top) / zoom;
    const w = area.clientWidth / zoom;
    const h = area.clientHeight / zoom;
    if (origin.x !== Math.round(x) || origin.y !== Math.round(y)) origin = { x: Math.round(x), y: Math.round(y) };
    if (viewport.x !== x || viewport.y !== y || viewport.w !== w || viewport.h !== h) viewport = { x, y, w, h };
  }
  let frameId = 0;
  const remeasure = () => {
    cancelAnimationFrame(frameId);
    frameId = requestAnimationFrame(measure);
  };
  $effect(() => {
    void zoom;
    void areaW;
    void areaH;
    void width;
    void height;
    remeasure();
    return () => cancelAnimationFrame(frameId);
  });

  function zoomBy(dir) {
    const next = dir > 0 ? STEPS.find((s) => s > zoom + 0.001) : [...STEPS].reverse().find((s) => s < zoom - 0.001);
    if (next) zoom = next;
  }

  function onkeydown(event) {
    const meta = event.metaKey || event.ctrlKey;
    if (meta && (event.key === '+' || event.key === '=')) zoomBy(1);
    else if (meta && event.key === '-') zoomBy(-1);
    else if (meta && event.key === '0') einpassen();
    else if (event.key === 'Escape' && selection) setSelection(null);
    else return;
    event.preventDefault();
  }

  function wheel(node) {
    const handler = (event) => {
      if (!(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      zoomBy(event.deltaY < 0 ? 1 : -1);
    };
    node.addEventListener('wheel', handler, { passive: false });
    return { destroy: () => node.removeEventListener('wheel', handler) };
  }

  function setSelection(box) {
    selection = box;
    onselection?.(box);
  }

  /** Zeigerlage in Bildpixeln, an den Rand des Bildes geklemmt */
  function imagePoint(event) {
    const r = sheet.getBoundingClientRect();
    return {
      x: Math.round(Math.max(0, Math.min(width, ((event.clientX - r.left) / r.width) * width))),
      y: Math.round(Math.max(0, Math.min(height, ((event.clientY - r.top) / r.height) * height))),
    };
  }

  function onpointerdown(event) {
    if (tool !== 'auswahl' || event.button !== 0) return;
    event.preventDefault();
    const start = imagePoint(event);
    const target = /** @type {HTMLElement} */ (event.currentTarget);
    target.setPointerCapture(event.pointerId);
    setSelection(null);
    const onmove = (e) => {
      const p = imagePoint(e);
      const box = { x: Math.min(start.x, p.x), y: Math.min(start.y, p.y), w: Math.abs(p.x - start.x), h: Math.abs(p.y - start.y) };
      selection = box.w && box.h ? box : null;
    };
    const onup = () => {
      onselection?.(selection);
      target.removeEventListener('pointermove', onmove);
      target.removeEventListener('pointerup', onup);
    };
    target.addEventListener('pointermove', onmove);
    target.addEventListener('pointerup', onup);
  }

  const pct = (v, total) => `${(v / total) * 100}%`;
  const place = (b) => `left: ${pct(b.x, width)}; top: ${pct(b.y, height)}; width: ${pct(b.w, width)}; height: ${pct(b.h, height)}`;
  const HANDLES = [
    ['0%', '0%', 'nwse-resize'],
    ['50%', '0%', 'ns-resize'],
    ['100%', '0%', 'nesw-resize'],
    ['100%', '50%', 'ew-resize'],
    ['100%', '100%', 'nwse-resize'],
    ['50%', '100%', 'ns-resize'],
    ['0%', '100%', 'nesw-resize'],
    ['0%', '50%', 'ew-resize'],
  ];
</script>

<!-- Die Arbeitsfläche nimmt Fokus und Tasten an (Zoom mit Befehlstaste, Esc hebt die Auswahl auf) -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
<div
  data-el="atelier/canvas"
  role="application"
  aria-label="{label}, {width} x {height} px, Zoom {Math.round(zoom * 100)} %"
  tabindex="0"
  bind:this={area}
  onscroll={remeasure}
  bind:clientWidth={areaW}
  bind:clientHeight={areaH}
  use:wheel
  {onkeydown}
  class={['grid min-h-0 min-w-0 overflow-auto bg-at-grund outline-none', SCROLLBARS, className]}
>
  <!-- Hülle: füllt die Fläche und wächst mit großen Bildern; trägt die Lage für Leinwand und Hilfslinien -->
  <div class="relative grid place-items-center p-at-l12">
    <div
      bind:this={sheet}
      onpointerdown={onpointerdown}
      role="presentation"
      class={['relative shrink-0 touch-none shadow-at-leinwand', CHECKERBOARD, tool === 'auswahl' ? 'cursor-crosshair' : 'cursor-default']}
      style="width: {width * zoom}px; height: {height * zoom}px; --zoom: {zoom}"
    >
      <!-- Das Bild nimmt keine Zeigerereignisse: sonst zöge der Browser es als Datei und bräche das Aufziehen ab -->
      <div class="pointer-events-none absolute inset-0 overflow-hidden select-none [&_img]:size-full [&_img]:object-cover">{@render bild?.()}</div>

      {#if grid}
        <div
          class="pointer-events-none absolute inset-0 bg-[linear-gradient(var(--at-raster)_1px,transparent_1px),linear-gradient(90deg,var(--at-raster)_1px,transparent_1px),linear-gradient(color-mix(in_srgb,var(--at-raster)_45%,transparent)_1px,transparent_1px),linear-gradient(90deg,color-mix(in_srgb,var(--at-raster)_45%,transparent)_1px,transparent_1px)]"
          style="background-size: {zoom * 100}px {zoom * 100}px, {zoom * 100}px {zoom * 100}px, {zoom * 25}px {zoom * 25}px, {zoom * 25}px {zoom * 25}px"
        ></div>
      {/if}

      {#each smart as s, i (i)}
        {#if s.line !== false && s.x !== undefined}
          <span class="pointer-events-none absolute top-0 bottom-0 w-px bg-at-schlau" style="left: {pct(s.x, width)}"></span>
        {:else if s.line !== false && s.y !== undefined}
          <span class="pointer-events-none absolute right-0 left-0 h-px bg-at-schlau" style="top: {pct(s.y, height)}"></span>
        {/if}
        {#if s.label}
          <span
            class="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 bg-at-schlau px-at-l4 font-at-zahl text-at-mass leading-[15px] whitespace-nowrap text-at-auf-farbe"
            style="left: {pct(s.x ?? width / 2, width)}; top: {pct(s.y ?? height / 2, height)}"
          >{s.label}</span>
        {/if}
      {/each}

      {#if frame}
        <div class="pointer-events-none absolute shadow-[0_0_0_1px_var(--at-hilfslinie)]" style={place(frame)} style:transform={frame.rotate ? `rotate(${frame.rotate}deg)` : undefined}>
          {#each HANDLES as [l, t, cursor] (l + t)}
            <i class="pointer-events-auto absolute size-[7px] -translate-x-1/2 -translate-y-1/2 border border-at-anfasser-rand bg-at-anfasser" style="left: {l}; top: {t}; cursor: {cursor}"></i>
          {/each}
        </div>
      {/if}

      {#if selection}
        <div class="at-ameisen pointer-events-none absolute" style={place(selection)} aria-label="Auswahl {selection.w} x {selection.h} px" role="img"></div>
      {/if}

      {#if hint}
        <span class="pointer-events-none absolute bottom-at-l10 left-1/2 -translate-x-1/2 bg-[rgba(0,0,0,0.7)] px-at-l10 py-at-l3 text-at-status whitespace-nowrap text-at-auf-farbe">{hint}</span>
      {/if}
    </div>
    <!-- Hilfslinien über die ganze Fläche, an der Lage der Leinwand ausgerichtet -->
    {#each guides.x ?? [] as x (x)}
      <span class="pointer-events-none absolute top-0 h-full w-px bg-at-hilfslinie opacity-80" style="left: {off.x + x * zoom}px"></span>
    {/each}
    {#each guides.y ?? [] as y (y)}
      <span class="pointer-events-none absolute left-0 h-px w-full bg-at-hilfslinie opacity-80" style="top: {off.y + y * zoom}px"></span>
    {/each}
  </div>
</div>

<style>
  /* Auswahlameisen (B8): weiß gestrichelt mit dunkler Kante, wechselt nach Schwarz; bei weniger Bewegung still */
  .at-ameisen {
    outline: 1px dashed var(--at-ameise-a);
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.7);
    animation: at-ameisen 0.8s steps(2) infinite;
  }
  @keyframes at-ameisen {
    50% {
      outline-color: var(--at-ameise-b);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .at-ameisen {
      animation: none;
    }
  }
</style>
