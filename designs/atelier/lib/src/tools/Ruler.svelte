<script>
  // atelier/ruler - Lineal (B7 .lineal): 18 px auf --at-lineal-grund mit Linie zur Fläche, Zahlen in Bildpixeln
  // (Chakra Petch 9,5 px, --at-text-3, senkrecht gedreht im linken Lineal), Striche alle Fünftel des Schritts (lang
  // 18 px mit Zahl, mittel 7 px, kurz 4 px); der Schritt folgt dem Zoom (50, 100 oder 200 px). Der Zeiger in
  // --at-akzent zeigt die Lage des Mauszeigers. Aus dem Lineal ziehen legt eine Hilfslinie an (onguide mit der Lage in
  // Bildpixeln, ondrag während des Zugs); mit der Tastatur legt Enter eine Hilfslinie am Zeiger oder in der Mitte an.
  // Die Länge misst es selbst. Rechtsklick meldet oncontext (Einheit, Lineale ausblenden, Neue Hilfslinie).
  import { striche } from './lineal.js';
  import { RULER, RULER_TOP, RULER_LEFT } from './classes.js';

  /**
   * @type {{
   *   orientation?: 'horizontal' | 'vertical', start?: number, zoom?: number, pointer?: number | null, label?: string,
   *   onguide?: (px: number) => void, ondrag?: (px: number | null, event: PointerEvent) => void,
   *   oncontext?: (event: MouseEvent) => void, class?: string
   * }}
   */
  let { orientation = 'horizontal', start = 0, zoom = 1, pointer = null, label, onguide, ondrag, oncontext, class: className = '' } = $props();

  const vertical = $derived(orientation === 'vertical');
  let length = $state(0);
  /** @type {HTMLDivElement | undefined} */
  let node = $state();
  const ticks = $derived(striche(start, length, zoom));
  const sizes = { lang: 'calc(1.125rem*var(--at-faktor))', mittel: 'calc(0.4375rem*var(--at-faktor))', kurz: 'calc(0.25rem*var(--at-faktor))' };
  let dragging = false;

  $effect(() => {
    if (!node) return;
    const observer = new ResizeObserver(() => (length = vertical ? node.clientHeight : node.clientWidth));
    observer.observe(node);
    return () => observer.disconnect();
  });

  /** Bildpixel unter dem Zeiger, gemessen an der Fläche neben dem Lineal @param {PointerEvent} event */
  function imagePx(event) {
    const r = /** @type {HTMLDivElement} */ (node).getBoundingClientRect();
    return Math.round(start + ((vertical ? event.clientY - r.top : event.clientX - r.left) / zoom));
  }
  /** Ist der Zeiger aus dem Lineal heraus auf der Fläche? @param {PointerEvent} event */
  function onSurface(event) {
    const r = /** @type {HTMLDivElement} */ (node).getBoundingClientRect();
    return vertical ? event.clientX > r.right : event.clientY > r.bottom;
  }
</script>

<div
  bind:this={node}
  data-el="atelier/ruler"
  role="slider"
  tabindex="0"
  aria-label={label ?? (vertical ? 'Lineal links' : 'Lineal oben')}
  aria-orientation={orientation}
  aria-valuenow={pointer ?? Math.round(start + length / zoom / 2)}
  aria-valuetext={pointer !== null ? `Zeiger bei ${pointer} px; Enter legt eine Hilfslinie an` : 'Enter legt eine Hilfslinie in der Mitte an'}
  title="Ziehen legt eine Hilfslinie an"
  onpointerdown={(e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragging = true;
  }}
  onpointermove={(e) => dragging && ondrag?.(onSurface(e) ? imagePx(e) : null, e)}
  onpointerup={(e) => {
    if (!dragging) return;
    dragging = false;
    ondrag?.(null, e);
    if (onSurface(e)) onguide?.(imagePx(e));
  }}
  oncontextmenu={(e) => {
    if (!oncontext) return;
    e.preventDefault();
    oncontext(e);
  }}
  onkeydown={(e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      onguide?.(pointer ?? Math.round(start + length / zoom / 2));
    }
  }}
  class={[RULER, vertical ? RULER_LEFT : RULER_TOP, 'touch-none outline-none focus-visible:bg-at-hover', className]}
>
  {#each ticks as tick (tick.wert)}
    <span
      class={['absolute bg-at-text-3', vertical ? 'right-0 h-px' : 'bottom-0 w-px']}
      style:left={vertical ? undefined : `${tick.px}px`}
      style:top={vertical ? `${tick.px}px` : undefined}
      style:width={vertical ? sizes[tick.art] : undefined}
      style:height={vertical ? undefined : sizes[tick.art]}
    ></span>
    {#if tick.art === 'lang'}
      {#if vertical}
        <span class="absolute left-px pt-at-l2 whitespace-nowrap [writing-mode:vertical-rl] rotate-180" style:top="{tick.px}px">{tick.wert}</span>
      {:else}
        <span class="absolute top-px pl-at-l2 whitespace-nowrap" style:left="{tick.px}px">{tick.wert}</span>
      {/if}
    {/if}
  {/each}
  {#if pointer !== null}
    <span
      class={['absolute bg-at-akzent', vertical ? 'right-0 left-0 h-px' : 'top-0 bottom-0 w-px']}
      style:left={vertical ? undefined : `${(pointer - start) * zoom}px`}
      style:top={vertical ? `${(pointer - start) * zoom}px` : undefined}
    ></span>
  {/if}
</div>
