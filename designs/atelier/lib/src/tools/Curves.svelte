<script>
  // atelier/curves - Gradationskurve (D1 .be-kurve): Kopf mit Vorgabe, Kanal (RGB, Rot, Grün, Blau) und Auto; darunter
  // die quadratische Fläche auf --at-feld mit dem Histogramm des Kanals (atelier/histogram, 18 % --at-text),
  // Viertelraster in --at-rand-stark, gestrichelter Diagonale in --at-text-3 und der Kurve in --at-text als glatte,
  // nie überschwingende Spline. Punkte sind Quadrate (gewählt gefüllt). Klick in die Fläche setzt einen Punkt, Ziehen
  // verschiebt ihn (nicht über die Nachbarn), aus der Fläche gezogen oder Entf entfernt ihn (Endpunkte bleiben).
  // Tastatur: Tab wandert durch die Punkte, Pfeile ±1 (Umschalt ±10). Darunter Verlauf Schwarz zu Weiß, Eingabe und
  // Ausgabe des gewählten Punkts als Zahlfelder und die Pipetten Schwarz, Grau, Weiß, Punkt im Bild setzen, frei
  // zeichnen (je eine an, Wahl auf --at-wahl). Jeder Kanal hat eigene Punkte. Fokus an Punkten: größeres Quadrat.
  import Histogram from '../display/Histogram.svelte';
  import Select from '../forms/Select.svelte';
  import Button from '../actions/Button.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import NumberField from './NumberField.svelte';
  import { kurvenPfad, KURVEN_VORGABEN } from './kurve.js';

  /**
   * @typedef {[number, number]} Punkt
   * @typedef {'rgb' | 'rot' | 'gruen' | 'blau'} Kanal
   * @type {{
   *   points?: Record<Kanal, Punkt[]>, channel?: Kanal, histogram?: Partial<Record<Kanal, number[]>>, tool?: string,
   *   onchange?: (points: Record<Kanal, Punkt[]>) => void, onauto?: () => void, class?: string
   * }}
   */
  let {
    points = $bindable({ rgb: [[0, 0], [255, 255]], rot: [[0, 0], [255, 255]], gruen: [[0, 0], [255, 255]], blau: [[0, 0], [255, 255]] }),
    channel = $bindable('rgb'),
    histogram = {},
    tool = $bindable(''),
    onchange,
    onauto,
    class: className = '',
  } = $props();

  const KANAELE = [
    { value: 'rgb', label: 'RGB' },
    { value: 'rot', label: 'Rot' },
    { value: 'gruen', label: 'Grün' },
    { value: 'blau', label: 'Blau' },
  ];
  const VORGABEN = [
    { value: 'eigene', label: 'Vorgabe: Eigene' },
    { value: 'standard', label: 'Vorgabe: Standard' },
    { value: 'kontrast', label: 'Mehr Kontrast' },
    { value: 'weicher', label: 'Weniger Kontrast' },
    { value: 'heller', label: 'Heller' },
    { value: 'negativ', label: 'Negativ' },
  ];
  const KANAL_FARBE = { rgb: 'var(--at-text)', rot: '#e03131', gruen: '#2f9e44', blau: '#1c7ed6' };
  const PIPETTEN = [
    { id: 'schwarz', label: 'Schwarzpunkt im Bild setzen', icon: 'eye-dropper', color: '#000' },
    { id: 'grau', label: 'Graupunkt im Bild setzen', icon: 'eye-dropper', color: '#808080' },
    { id: 'weiss', label: 'Weißpunkt im Bild setzen', icon: 'eye-dropper', color: '#fff' },
    { id: 'punkt', label: 'Punkt im Bild setzen', icon: 'hand-pointer' },
    { id: 'zeichnen', label: 'Kurve frei zeichnen', icon: 'pencil' },
  ];

  let preset = $state('eigene');
  let selected = $state(1);
  /** @type {HTMLDivElement | undefined} */
  let area = $state();
  /** @type {HTMLButtonElement[]} */
  const handles = $state([]);
  let dragging = -1;

  const list = $derived(points[channel]);
  const path = $derived(kurvenPfad(list));
  const current = $derived(list[Math.min(selected, list.length - 1)]);

  /** @param {Punkt[]} next */
  function store(next) {
    points = { ...points, [channel]: next };
    preset = 'eigene';
    onchange?.(points);
  }
  /** Punkt setzen, nie über die Nachbarn hinaus @param {number} i @param {number} x @param {number} y */
  function place(i, x, y) {
    const next = list.map((p) => /** @type {Punkt} */ ([...p]));
    const lo = i === 0 ? 0 : next[i - 1][0] + 1;
    const hi = i === next.length - 1 ? 255 : next[i + 1][0] - 1;
    next[i] = [Math.round(Math.min(hi, Math.max(lo, x))), Math.round(Math.min(255, Math.max(0, y)))];
    store(next);
  }
  /** @param {number} i */
  function remove(i) {
    if (i === 0 || i === list.length - 1) return;
    store(list.filter((_, k) => k !== i));
    selected = Math.max(0, i - 1);
  }
  /** Lage im Feld 0 bis 255 @param {PointerEvent} event */
  function at(event) {
    const r = /** @type {HTMLDivElement} */ (area).getBoundingClientRect();
    return { x: ((event.clientX - r.left) / r.width) * 255, y: (1 - (event.clientY - r.top) / r.height) * 255, outside: event.clientY < r.top - 24 || event.clientY > r.bottom + 24 };
  }

  /** @param {PointerEvent & { currentTarget: HTMLDivElement }} event */
  function areaDown(event) {
    if (event.button !== 0 || event.target !== event.currentTarget) return;
    // ohne Standardwirkung: sonst nähme der Mausdruck dem neuen Punkt den Fokus wieder
    event.preventDefault();
    const { x, y } = at(event);
    const i = list.findIndex((p) => p[0] > x);
    const index = i === -1 ? list.length : i;
    if (list.some((p) => Math.abs(p[0] - x) < 2)) return;
    const next = [...list.slice(0, index), /** @type {Punkt} */ ([Math.round(x), Math.round(y)]), ...list.slice(index)];
    store(next);
    selected = index;
    dragging = index;
    event.currentTarget.setPointerCapture(event.pointerId);
    queueMicrotask(() => handles[index]?.focus());
  }
  /** @param {PointerEvent} event */
  function move(event) {
    if (dragging === -1) return;
    const { x, y } = at(event);
    place(dragging, x, y);
  }
  /** @param {PointerEvent} event */
  function up(event) {
    if (dragging === -1) return;
    if (at(event).outside) remove(dragging);
    dragging = -1;
  }
  /** @param {PointerEvent & { currentTarget: HTMLElement }} event @param {number} i */
  function handleDown(event, i) {
    if (event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    selected = i;
    dragging = i;
    event.currentTarget.focus();
    /** @type {HTMLDivElement} */ (area).setPointerCapture(event.pointerId);
  }
  /** @param {KeyboardEvent} event @param {number} i */
  function handleKey(event, i) {
    const d = event.shiftKey ? 10 : 1;
    const moves = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, d], ArrowDown: [0, -d] };
    const m = moves[/** @type {keyof typeof moves} */ (event.key)];
    if (m) {
      event.preventDefault();
      place(i, list[i][0] + m[0], list[i][1] + m[1]);
    } else if (event.key === 'Delete' || event.key === 'Backspace') {
      event.preventDefault();
      remove(i);
      queueMicrotask(() => handles[selected]?.focus());
    }
  }
  /** @param {string} id */
  function applyPreset(id) {
    const p = KURVEN_VORGABEN[/** @type {keyof typeof KURVEN_VORGABEN} */ (id)];
    if (!p) return;
    points = { ...points, [channel]: p.map((q) => /** @type {Punkt} */ ([...q])) };
    selected = Math.min(1, p.length - 1);
    preset = id;
    onchange?.(points);
  }
</script>

<div data-el="atelier/curves" class={['flex min-w-0 flex-col gap-at-l6', className]}>
  <div class="flex min-w-0 items-center gap-at-l6">
    <span class="min-w-0 flex-1"><Select label="Vorgabe" value={preset} options={VORGABEN} onchange={applyPreset} /></span>
    <span class="w-[calc(4.375rem*var(--at-faktor))] shrink-0"><Select label="Kanal" bind:value={channel} options={KANAELE} /></span>
    <Button size="sm" onclick={() => onauto?.()}>Auto</Button>
  </div>
  <!-- svelte-ignore a11y_no_static_element_interactions (Punkte sind Knöpfe; die Fläche nimmt nur Zeigerklicks zum Setzen) -->
  <div
    bind:this={area}
    class="relative aspect-square w-full touch-none cursor-crosshair border border-at-rand bg-at-feld"
    onpointerdown={areaDown}
    onpointermove={move}
    onpointerup={up}
    onpointercancel={up}
    title="Klick setzt einen Punkt, aus der Fläche ziehen entfernt ihn"
  >
    {#if histogram[channel]?.length}
      <Histogram
        values={histogram[channel]}
        label={`Histogramm ${KANAELE.find((k) => k.value === channel)?.label}`}
        class="pointer-events-none absolute inset-0 [&_path]:fill-[color-mix(in_srgb,var(--at-text)_18%,transparent)] [&_svg]:h-full [&_svg]:border-0 [&_svg]:bg-transparent"
      />
    {/if}
    <svg viewBox="0 0 255 255" preserveAspectRatio="none" class="pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
      {#each [64, 128, 191] as q (q)}
        <line x1={q} y1="0" x2={q} y2="255" class="stroke-at-rand-stark opacity-40" vector-effect="non-scaling-stroke" />
        <line x1="0" y1={q} x2="255" y2={q} class="stroke-at-rand-stark opacity-40" vector-effect="non-scaling-stroke" />
      {/each}
      <line x1="0" y1="255" x2="255" y2="0" class="stroke-at-text-3" stroke-dasharray="3 3" vector-effect="non-scaling-stroke" />
      <path d={path} fill="none" stroke={KANAL_FARBE[channel]} stroke-width="1.3" vector-effect="non-scaling-stroke" />
    </svg>
    {#each list as punkt, i (i)}
      <button
        bind:this={handles[i]}
        type="button"
        aria-label={`Punkt ${i + 1}: Eingabe ${punkt[0]}, Ausgabe ${punkt[1]}${i > 0 && i < list.length - 1 ? '; Entf entfernt' : ''}`}
        aria-pressed={i === selected}
        onpointerdown={(e) => handleDown(e, i)}
        onfocus={() => (selected = i)}
        onkeydown={(e) => handleKey(e, i)}
        class={[
          'absolute size-at-l8 -translate-1/2 cursor-move border border-at-text p-0 outline-none focus-visible:size-at-l10',
          i === selected ? 'bg-at-text' : 'bg-at-feld',
        ]}
        style:left="{(punkt[0] / 255) * 100}%"
        style:top="{100 - (punkt[1] / 255) * 100}%"
      ></button>
    {/each}
  </div>
  <span class="block h-at-l6 border border-at-rand bg-[linear-gradient(90deg,#000,#fff)]" aria-hidden="true"></span>
  <div class="grid grid-cols-[auto_minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-at-l6">
    <NumberField contents label="Eingabe:" value={current?.[0] ?? 0} min={0} max={255} width="voll" onchange={(v) => place(selected, v, current[1])} />
    <NumberField contents label="Ausgabe:" value={current?.[1] ?? 0} min={0} max={255} width="voll" onchange={(v) => place(selected, current[0], v)} />
  </div>
  <div class="flex flex-wrap gap-at-l2" role="group" aria-label="Pipetten und Zeichnen">
    {#each PIPETTEN as p (p.id)}
      <span class="relative inline-flex">
        <IconButton variant="klein" label={p.label} icon={p.icon} pressed={tool === p.id} onclick={() => (tool = tool === p.id ? '' : p.id)} />
        {#if p.color}<span class="pointer-events-none absolute right-at-l2 bottom-at-l2 size-at-l4 border border-at-rand" style:background={p.color}></span>{/if}
      </span>
    {/each}
  </div>
</div>
