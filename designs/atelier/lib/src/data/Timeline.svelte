<script>
  // atelier/timeline - Zeitleiste mit Spuren (G6 .at-zeitleiste): links die Spurköpfe (160 px, --at-flaeche, Name, Stumm
  // und Solo als kleine Umschalter, Lautstärke als Schieber), rechts die Spuren 44 px auf --at-grund mit Clips (--at-flaeche-2, 1 px Rand, Name,
  // bei Ton die Wellenform in --at-text-2; gewählt --at-wahl). Oben die Zeitachse in der Art des Lineals (--at-lineal-grund,
  // Zahlen als Zeit in Chakra Petch 9,5 px, lange und kurze Striche) und die Kopflinie in Bernstein über alle Spuren.
  // Der Abspielkopf folgt einem Klick oder Ziehen auf der Zeitachse; mit Fokus auf der Achse Pfeile ±1 s (Umschalt
  // ±10 s), Pos1 und Ende. Zoom über die Knöpfe in der Ecke, Befehlstaste mit Rad oder + und -; die Fläche rollt
  // waagrecht und senkrecht, Spurköpfe und Achse bleiben stehen. Clips wählen per Klick, Enter oder Leertaste.
  // Jeder Clip trägt seine Kennung (data-clip); ein Rechtsklick wählt ihn und meldet ihn (onclipcontext), bevor ein
  // umgebendes Kontextmenü aufgeht. Der Rollbereich ist bindbar (scroller); mit follow rollt die Zeitleiste selbst
  // seitenweise mit, sobald der Abspielkopf den sichtbaren Teil verlässt.
  import IconButton from '../actions/IconButton.svelte';
  import ToggleButton from '../actions/ToggleButton.svelte';
  import Slider from '../forms/Slider.svelte';
  import { SCROLLBARS, ROW_SELECTED } from './classes.js';

  /**
   * @typedef {{ id: string, name: string, start: number, length: number, wave?: number[] }} Clip
   * @typedef {{ id: string, name: string, kind?: 'ton' | 'bild' | 'text', mute?: boolean, solo?: boolean, volume?: number, clips: Clip[] }} Track
   * @type {{ tracks: Track[], duration: number, playhead?: number, zoom?: number, selected?: string | null, label?: string,
   *   follow?: boolean, scroller?: HTMLElement, onselect?: (id: string) => void,
   *   onclipcontext?: (id: string, event: MouseEvent) => void, class?: string }}
   */
  let {
    tracks = $bindable([]),
    duration,
    playhead = $bindable(0),
    zoom = $bindable(1),
    selected = $bindable(null),
    label = 'Zeitleiste',
    follow = false,
    scroller = $bindable(),
    onselect,
    onclipcontext,
    class: className = '',
  } = $props();

  /** Pixel je Sekunde bei Zoom 1 und Faktor 1 */
  const BASE = 24;
  const ZOOMS = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4];

  /** @type {HTMLElement} */
  let axis;

  const pps = $derived(BASE * zoom);
  const rem = (px) => `calc(${px / 16}rem * var(--at-faktor))`;

  /** Teilung der Achse: Beschriftung alle step Sekunden, so dass mindestens 56 px Abstand bleibt, fünf Striche dazwischen */
  const step = $derived([1, 2, 5, 10, 15, 30, 60, 120].find((s) => s * pps >= 56) ?? 300);
  const ticks = $derived.by(() => {
    const out = [];
    const minor = step / 5;
    for (let t = 0, i = 0; t <= duration + 0.0001; t = ++i * minor) out.push({ t, major: i % 5 === 0 });
    return out;
  });

  const zeit = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const zeitLang = (s) => `${zeit(s)},${String(Math.round((s % 1) * 10))}`;

  function zoomBy(dir) {
    const i = ZOOMS.indexOf(zoom);
    const at = i === -1 ? 3 : i;
    zoom = ZOOMS[Math.max(0, Math.min(ZOOMS.length - 1, at + dir))];
  }

  function setFromPointer(event) {
    const box = axis.getBoundingClientRect();
    const scale = box.width / (duration * pps);
    playhead = Math.max(0, Math.min(duration, Math.round(((event.clientX - box.left) / scale / pps) * 10) / 10));
  }

  function onaxisdown(event) {
    if (event.button !== 0) return;
    axis.setPointerCapture(event.pointerId);
    setFromPointer(event);
    const onmove = (e) => setFromPointer(e);
    const onup = () => {
      axis.removeEventListener('pointermove', onmove);
      axis.removeEventListener('pointerup', onup);
    };
    axis.addEventListener('pointermove', onmove);
    axis.addEventListener('pointerup', onup);
  }

  function onaxiskey(event) {
    const moves = { ArrowRight: 1, ArrowLeft: -1 };
    if (event.key in moves) playhead = Math.max(0, Math.min(duration, playhead + moves[event.key] * (event.shiftKey ? 10 : 1)));
    else if (event.key === 'Home') playhead = 0;
    else if (event.key === 'End') playhead = duration;
    else return;
    event.preventDefault();
  }

  function onwheel(event) {
    if (!(event.metaKey || event.ctrlKey)) return;
    event.preventDefault();
    zoomBy(event.deltaY < 0 ? 1 : -1);
  }

  function onkeydown(event) {
    if (!(event.metaKey || event.ctrlKey)) return;
    if (event.key === '+' || event.key === '=') zoomBy(1);
    else if (event.key === '-') zoomBy(-1);
    else return;
    event.preventDefault();
  }

  function choose(clip) {
    selected = clip.id;
    onselect?.(clip.id);
  }

  function oncontext(event, clip) {
    choose(clip);
    onclipcontext?.(clip.id, event);
  }

  /**
   * Rechtsklick am Clip als eigener Lauscher am Element: er läuft im Aufsteigen vor dem Lauscher eines umgebenden
   * Kontextmenüs (Svelte reicht oncontextmenu sonst erst an der Wurzel der Seite weiter, also danach).
   * @param {HTMLElement} node @param {Clip} clip
   */
  function clipContext(node, clip) {
    let current = clip;
    const handler = (/** @type {MouseEvent} */ event) => oncontext(event, current);
    node.addEventListener('contextmenu', handler);
    return {
      update(/** @type {Clip} */ next) {
        current = next;
      },
      destroy() {
        node.removeEventListener('contextmenu', handler);
      },
    };
  }

  // Mitrollen: verlässt der Kopf den sichtbaren Teil rechts der Spurköpfe, springt die Sicht, so dass er bei 10 % steht
  $effect(() => {
    const t = playhead;
    void pps;
    if (!follow || !scroller || !axis) return;
    const x = (t / duration) * axis.offsetWidth;
    const visible = scroller.clientWidth - axis.offsetLeft;
    if (x < scroller.scrollLeft || x > scroller.scrollLeft + visible - 24) scroller.scrollLeft = Math.max(0, x - visible * 0.1);
  });

  /** Wellenform als Säulen (Pfad), Höhe 0 bis 1 */
  const wavePath = (wave) => wave.map((v, i) => `M${i + 0.5},${(1 - v) * 10} V${10 + v * 10}`).join(' ');

  function wheel(node) {
    node.addEventListener('wheel', onwheel, { passive: false });
    return { destroy: () => node.removeEventListener('wheel', onwheel) };
  }

  const heads = 'w-[calc(10rem*var(--at-faktor))]';
  const rowH = 'h-[calc(2.75rem*var(--at-faktor))]';
</script>

<!-- Zoom mit Befehlstaste und Rad oder + und - gilt für die ganze Zeitleiste -->
<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<div
  bind:this={scroller}
  data-el="atelier/timeline"
  role="group"
  aria-label={label}
  use:wheel
  {onkeydown}
  class={['relative min-h-0 min-w-0 overflow-auto border border-at-rand bg-at-grund', SCROLLBARS, className]}
>
  <div class="grid min-w-max" style="grid-template-columns: auto {rem(duration * pps)}">
    <!-- Ecke: Zoom -->
    <div class={['sticky top-0 left-0 z-4 flex h-at-lineal items-center gap-at-l2 bg-at-lineal-grund px-at-l4 shadow-[inset_-1px_-1px_0_var(--at-rand)]', heads]}>
      <IconButton label="Verkleinern" icon="magnifying-glass-minus" size="xs" shortcut="⌘-" disabled={zoom <= ZOOMS[0]} reason="Kleinste Zoomstufe erreicht" onclick={() => zoomBy(-1)} />
      <IconButton label="Vergrößern" icon="magnifying-glass-plus" size="xs" shortcut="⌘+" disabled={zoom >= ZOOMS.at(-1)} reason="Größte Zoomstufe erreicht" onclick={() => zoomBy(1)} />
      <span class="ml-auto font-at-zahl text-at-skala whitespace-nowrap text-at-text-3">{Math.round(zoom * 100)} %</span>
    </div>
    <!-- Zeitachse -->
    <div
      bind:this={axis}
      role="slider"
      tabindex="0"
      aria-label="Abspielkopf"
      aria-valuemin={0}
      aria-valuemax={duration}
      aria-valuenow={playhead}
      aria-valuetext={zeitLang(playhead)}
      onpointerdown={onaxisdown}
      onkeydown={onaxiskey}
      class="sticky top-0 z-3 h-at-lineal cursor-pointer touch-none overflow-hidden bg-at-lineal-grund font-at-zahl text-at-skala text-at-text-3 shadow-[inset_0_-1px_0_var(--at-rand)] outline-none select-none focus-visible:bg-at-hover"
    >
      {#each ticks as tick (tick.t)}
        <span class={['absolute bottom-0 w-px bg-at-text-3', tick.major ? 'h-full' : 'h-[calc(0.25rem*var(--at-faktor))]']} style="left: {rem(tick.t * pps)}"></span>
        {#if tick.major}<span class="absolute top-px pl-at-l2" style="left: {rem(tick.t * pps)}">{zeit(tick.t)}</span>{/if}
      {/each}
      <span class="absolute top-0 h-full w-px bg-at-akzent" style="left: {rem(playhead * pps)}"></span>
    </div>

    {#each tracks as track (track.id)}
      <div class={['sticky left-0 z-2 grid content-center gap-at-l2 bg-at-flaeche px-at-l6 shadow-[inset_0_-1px_0_var(--at-rand),inset_-1px_0_0_var(--at-rand)]', heads, rowH]}>
        <span class="min-w-0 truncate">{track.name}</span>
        <span class="flex min-w-0 items-center gap-at-l2">
          <ToggleButton size="sm" pressed={!!track.mute} onchange={(v) => (track.mute = v)} aria-label="Stumm: {track.name}" title="Stumm">M</ToggleButton>
          <ToggleButton size="sm" pressed={!!track.solo} onchange={(v) => (track.solo = v)} aria-label="Solo: {track.name}" title="Solo">S</ToggleButton>
          {#if track.volume !== undefined}
            <Slider label="Lautstärke {track.name}" bind:value={track.volume} min={0} max={100} vorgabe={80} unit="%" length="kurz" class="ml-at-l4" />
          {/if}
        </span>
      </div>
      <div class={['relative shadow-[inset_0_-1px_0_var(--at-rand)]', rowH, track.mute && 'opacity-55']}>
        {#each track.clips as clip (clip.id)}
          {@const on = clip.id === selected}
          <button
            type="button"
            data-clip={clip.id}
            aria-pressed={on}
            onclick={() => choose(clip)}
            use:clipContext={clip}
            title="{clip.name}, {zeitLang(clip.start)} bis {zeitLang(clip.start + clip.length)}"
            style="left: {rem(clip.start * pps)}; width: {rem(clip.length * pps)}"
            class={[
              'absolute top-at-l3 bottom-at-l3 flex cursor-pointer flex-col overflow-hidden border border-at-rand px-at-l4 py-at-l2 text-left text-at-einheit',
              on ? [ROW_SELECTED, 'focus-visible:bg-at-wahl-fokus'] : 'bg-at-flaeche-2 text-at-text hover:bg-at-hover focus-visible:bg-at-hover',
            ]}
          >
            <span class="truncate">{clip.name}</span>
            {#if clip.wave}
              <svg viewBox="0 0 {clip.wave.length} 20" preserveAspectRatio="none" aria-hidden="true" class="min-h-0 w-full flex-1">
                <path d={wavePath(clip.wave)} vector-effect="non-scaling-stroke" class="stroke-at-text-2" stroke-width="1" />
              </svg>
            {/if}
          </button>
        {/each}
      </div>
    {/each}
  </div>
  <!-- Kopflinie über alle Spuren -->
  <span
    aria-hidden="true"
    class="pointer-events-none absolute top-0 z-1 w-px bg-at-akzent"
    style="left: calc({rem(160)} + {rem(playhead * pps)}); height: calc(var(--at-lineal) + {tracks.length} * 2.75rem * var(--at-faktor))"
  ></span>
</div>
