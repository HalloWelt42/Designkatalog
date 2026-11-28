<script>
  // atelier/level-meter - Pegelanzeige (Tonschnitt, Kanalzug): je Kanal ein Balken auf --at-feld mit 1 px Rand, senkrecht
  // oder waagrecht, Maß von min bis max in dB gleich verteilt. Grün bis warn, darüber Warnung, über clip (0 dB) Gefahr;
  // eine feine Linie --at-rand-stark markiert clip. Der Spitzenhalter steht als 2 px Strich in der Farbe seines
  // Bereichs, hält hold ms und fällt dann auf den Pegel (oder folgt peaks von außen). Über clip leuchtet die Lampe der
  // Übersteuerung am Ende des Balkens und bleibt an, bis ein Klick auf sie (oder clipped von außen) sie löscht. Die
  // Skala nennt die Marken in Chakra Petch 9,5 px leise, die Zahl der Spitze steht wahlweise darunter (readout).
  // Keine Übergänge; bei reduzierter Bewegung zeigt die Anzeige höchstens viermal je Sekunde einen neuen Stand.
  import { onMount, untrack } from 'svelte';

  /**
   * @type {{ values: number[], labels?: string[], label: string, orientation?: 'vertical' | 'horizontal',
   *   min?: number, max?: number, warn?: number, clip?: number, peaks?: number[], hold?: number,
   *   scale?: boolean, marks?: number[], readout?: boolean, size?: 'sm' | 'md', length?: number,
   *   clipped?: boolean[], class?: string }}
   */
  let {
    values,
    labels = [],
    label,
    orientation = 'vertical',
    min = -60,
    max = 6,
    warn = -6,
    clip = 0,
    peaks,
    hold = 1500,
    scale = false,
    marks = [0, -12, -24, -36, -48],
    readout = false,
    size = 'md',
    length,
    clipped = $bindable([]),
    class: className = '',
  } = $props();

  const vertical = $derived(orientation === 'vertical');
  const share = (db) => (Math.max(min, Math.min(max, db)) - min) / (max - min);
  const pct = (db) => `${share(db) * 100}%`;
  const dbText = (db) => (!Number.isFinite(db) || db <= min ? '-∞' : (Math.round(db * 10) / 10).toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 }));
  const zone = (db) => (db > clip ? 'bg-at-gefahr' : db > warn ? 'bg-at-warn' : 'bg-at-gut');

  // Angezeigter Stand: sofort, bei reduzierter Bewegung höchstens alle 250 ms
  let calm = $state(false);
  onMount(() => {
    const q = matchMedia('(prefers-reduced-motion: reduce)');
    calm = q.matches;
    const on = () => (calm = q.matches);
    q.addEventListener('change', on);
    return () => q.removeEventListener('change', on);
  });
  let shown = $state(/** @type {number[]} */ ([]));
  let lastShown = 0;
  $effect(() => {
    const next = [...values];
    if (!calm) {
      shown = next;
      return;
    }
    const wait = Math.max(0, 250 - (performance.now() - lastShown));
    const id = setTimeout(() => {
      lastShown = performance.now();
      shown = next;
    }, wait);
    return () => clearTimeout(id);
  });

  // Spitzenhalter: hält den höchsten Wert hold ms, dann fällt er auf den Pegel
  let held = $state(/** @type {{ v: number, t: number }[]} */ ([]));
  $effect(() => {
    const vs = shown;
    const now = performance.now();
    untrack(() => {
      held = vs.map((v, i) => {
        const h = held[i];
        return !h || v >= h.v || now - h.t > hold ? { v, t: now } : h;
      });
    });
    if (!hold) return;
    const id = setTimeout(() => (held = shown.map((v) => ({ v, t: performance.now() }))), hold);
    return () => clearTimeout(id);
  });
  const peakOf = (i) => (peaks ? peaks[i] : hold ? held[i]?.v : undefined);

  // Übersteuerung: bleibt an, bis sie gelöscht wird
  $effect(() => {
    const vs = shown;
    untrack(() => {
      if (vs.some((v, i) => v > clip && !clipped[i])) clipped = vs.map((v, i) => !!clipped[i] || v > clip);
    });
  });
  const reset = () => (clipped = values.map(() => false));

  const THICK = { sm: 'calc(0.3125rem*var(--at-faktor))', md: 'calc(0.5rem*var(--at-faktor))' };
  const lengthCss = $derived(length ? `calc(${length / 16}rem*var(--at-faktor))` : vertical ? 'calc(7.5rem*var(--at-faktor))' : undefined);
  const LAMP_OFF = 'bg-at-feld shadow-[inset_0_0_0_1px_var(--at-rand)]';
  const LAMP_ON = 'cursor-pointer border-0 bg-at-gefahr p-0 hover:bg-at-gefahr-hover focus-visible:bg-at-gefahr-hover';
  const NUMBER = 'font-at-zahl text-at-skala leading-none whitespace-nowrap text-at-text-3';
</script>

{#snippet lamp(i)}
  {@const box = vertical ? 'h-[calc(0.25rem*var(--at-faktor))]' : 'w-[calc(0.25rem*var(--at-faktor))]'}
  {#if clipped[i]}
    <button
      type="button"
      aria-label="Übersteuerung {labels[i] ?? ''} löschen"
      title="Übersteuert, Klick löscht"
      onclick={reset}
      class={[LAMP_ON, box]}
      style:width={vertical ? THICK[size] : undefined}
      style:height={vertical ? undefined : THICK[size]}
    ></button>
  {:else}
    <span aria-hidden="true" class={[LAMP_OFF, box]} style:width={vertical ? THICK[size] : undefined} style:height={vertical ? undefined : THICK[size]}></span>
  {/if}
{/snippet}

{#snippet bar(i)}
  {@const v = shown[i] ?? min}
  {@const p = peakOf(i)}
  {@const g = share(Math.min(v, warn))}
  {@const w = Math.max(0, share(Math.min(v, clip)) - share(warn))}
  {@const r = Math.max(0, share(v) - share(clip))}
  <span
    role="meter"
    aria-label="{label}{labels[i] ? ` ${labels[i]}` : ''}"
    aria-valuemin={min}
    aria-valuemax={max}
    aria-valuenow={Math.max(min, Math.min(max, Math.round(v)))}
    aria-valuetext="{dbText(v)} dB{clipped[i] ? ', übersteuert' : ''}"
    class="relative overflow-hidden border border-at-rand bg-at-feld"
    style:width={vertical ? THICK[size] : undefined}
    style:height={vertical ? undefined : THICK[size]}
  >
    {#if vertical}
      <span class="absolute inset-x-0 bottom-0 bg-at-gut" style:height="{g * 100}%"></span>
      <span class="absolute inset-x-0 bg-at-warn" style:bottom="{g * 100}%" style:height="{w * 100}%"></span>
      <span class="absolute inset-x-0 bg-at-gefahr" style:bottom="{(g + w) * 100}%" style:height="{r * 100}%"></span>
      <span class="absolute inset-x-0 h-px bg-at-rand-stark" style:bottom={pct(clip)}></span>
      {#if p !== undefined && p > min}<span class={['absolute inset-x-0 h-[2px] translate-y-1/2', zone(p)]} style:bottom={pct(p)}></span>{/if}
    {:else}
      <span class="absolute inset-y-0 left-0 bg-at-gut" style:width="{g * 100}%"></span>
      <span class="absolute inset-y-0 bg-at-warn" style:left="{g * 100}%" style:width="{w * 100}%"></span>
      <span class="absolute inset-y-0 bg-at-gefahr" style:left="{(g + w) * 100}%" style:width="{r * 100}%"></span>
      <span class="absolute inset-y-0 w-px bg-at-rand-stark" style:left={pct(clip)}></span>
      {#if p !== undefined && p > min}<span class={['absolute inset-y-0 w-[2px] -translate-x-1/2', zone(p)]} style:left={pct(p)}></span>{/if}
    {/if}
  </span>
{/snippet}

{#snippet ticks()}
  <span aria-hidden="true" class={['relative', vertical ? 'min-w-[calc(1.125rem*var(--at-faktor))]' : 'h-[calc(0.75rem*var(--at-faktor))]']}>
    {#each marks as m (m)}
      {#if vertical}
        <span class={[NUMBER, 'absolute right-0 translate-y-1/2']} style:bottom={pct(m)}>{m}</span>
      {:else}
        <span class={[NUMBER, 'absolute top-at-l1 -translate-x-1/2']} style:left={pct(m)}>{m}</span>
      {/if}
    {/each}
  </span>
{/snippet}

<!-- Senkrecht: Spalten aus Lampe, Balken, Kanalname, Spitze; die Skala ist die erste Spalte und deckt nur die Balken.
     Waagrecht: Zeilen aus Kanalname, Balken, Lampe, Spitze; die Skala ist die letzte Zeile unter den Balken. -->
<div
  data-el="atelier/level-meter"
  role="group"
  aria-label={label}
  style:height={vertical ? lengthCss : undefined}
  style:width={vertical ? undefined : lengthCss}
  class={[
    'grid gap-x-at-l3 gap-y-at-l2',
    vertical ? 'inline-grid grid-flow-col grid-rows-[auto_minmax(0,1fr)_auto_auto] justify-items-center' : 'grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center',
    className,
  ]}
>
  {#if vertical}
    {#if scale}<span></span>{@render ticks()}<span></span><span></span>{/if}
    {#each values as _, i (i)}
      {@render lamp(i)}
      {@render bar(i)}
      <span class={NUMBER}>{labels[i] ?? ''}</span>
      <span class={[NUMBER, 'text-at-text-2']}>{readout ? dbText(peakOf(i) ?? shown[i] ?? min) : ''}</span>
    {/each}
  {:else}
    {#each values as _, i (i)}
      <span class={NUMBER}>{labels[i] ?? ''}</span>
      {@render bar(i)}
      {@render lamp(i)}
      <span class={[NUMBER, 'min-w-[4ch] text-right text-at-text-2']}>{readout ? dbText(peakOf(i) ?? shown[i] ?? min) : ''}</span>
    {/each}
    {#if scale}<span></span>{@render ticks()}<span></span><span></span>{/if}
  {/if}
</div>
