<script>
  // kiste/progress - Fortschritt (B17, C21): Schritt und Restzeit in Worten, darunter der Balken 8 hoch, voll
  // gerundet, Tinte bis zum Wert, Rest --ki-papier-tief (role progressbar). Ohne value unbestimmt: ein Stück Tinte
  // läuft durch die Bahn (1,4 s), bei verringerter Bewegung steht es still und das Wort "läuft" bleibt. segments teilt
  // den Balken mehrteilig (Moos, Messing, Ochsenblut, Tinte) mit eigener Legende. tone färbt einen bestimmten Balken
  // (gut, warn, gefahr). label ist der Satz oben, detail der leise Satz darunter. onInk für Tintenflächen
  // (Abspielleiste, Auswahlleiste): Bahn Papier mit 25 %, Wert in Papier, Sätze in der Schrift der Fläche.
  import { PROGRESS_TRACK, PROGRESS_TONES, PROGRESS_TRACK_ON_INK, PROGRESS_TONES_ON_INK } from './classes.js';

  /**
   * @type {{ value?: number, label?: string, detail?: string, tone?: 'tinte' | 'gut' | 'warn' | 'gefahr',
   *   segments?: { value: number, tone: 'tinte' | 'gut' | 'warn' | 'gefahr', label: string }[], ariaLabel?: string, onInk?: boolean, class?: string }}
   */
  let { value, label, detail, tone = 'tinte', segments, ariaLabel, onInk = false, class: className = '' } = $props();

  const TRACK = $derived(onInk ? PROGRESS_TRACK_ON_INK : PROGRESS_TRACK);
  const TONES = $derived(onInk ? PROGRESS_TONES_ON_INK : PROGRESS_TONES);
  const QUIET = $derived(onInk ? 'text-ki-auf-tinte' : 'text-ki-tinte-leise');

  const determinate = $derived(typeof value === 'number' || !!segments);
  const total = $derived(segments ? Math.min(100, segments.reduce((a, s) => a + s.value, 0)) : Math.max(0, Math.min(100, value ?? 0)));
  // unbestimmt: ein Drittel der Bahn läuft durch (Web Animations, keine eigene Stildatei); bei verringerter Bewegung still
  function laufen(node) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const run = node.animate([{ transform: 'translateX(-100%)' }, { transform: 'translateX(300%)' }], {
      duration: 1400,
      iterations: Infinity,
      easing: 'ease-in-out',
    });
    return { destroy: () => run.cancel() };
  }

  const name = $derived(ariaLabel ?? (determinate ? `Fortschritt ${total} Prozent` : `${label ?? 'Vorgang'} läuft`));
</script>

<div
  data-el="kiste/progress"
  role="progressbar"
  aria-label={name}
  aria-valuemin={determinate ? 0 : undefined}
  aria-valuemax={determinate ? 100 : undefined}
  aria-valuenow={determinate ? total : undefined}
  class={['grid min-w-0 gap-2', className]}
>
  {#if label || detail}
    <span class="grid gap-0.5">
      {#if label}<span class="ki-umbruch">{label}</span>{/if}
      {#if detail}<small class={['text-ki-klein', QUIET]}>{detail}</small>{/if}
    </span>
  {/if}
  <span class={TRACK}>
    {#if segments}
      <span class="flex h-full w-full">
        {#each segments as seg, i (i)}<span class={['h-full', TONES[seg.tone]]} style:width="{seg.value}%"></span>{/each}
      </span>
    {:else if determinate}
      <span class={['absolute inset-y-0 left-0 rounded-ki-voll', TONES[tone]]} style:width="{total}%"></span>
    {:else}
      <span use:laufen class={['absolute inset-y-0 left-0 w-1/3 rounded-ki-voll motion-reduce:left-1/3', TONES[tone]]}></span>
    {/if}
  </span>
  {#if segments}
    <span class="flex flex-wrap gap-x-4 gap-y-1 text-ki-klein text-ki-tinte-weich">
      {#each segments as seg, i (i)}
        <span class="inline-flex items-center gap-1.5 whitespace-nowrap"><span class={['size-2.5 rounded-full', PROGRESS_TONES[seg.tone]]} aria-hidden="true"></span>{seg.label} <b class="ki-zahl font-semibold text-ki-tinte">{seg.value} %</b></span>
      {/each}
    </span>
  {:else if !determinate}
    <span class={['hidden text-ki-klein motion-reduce:inline', QUIET]}>läuft</span>
  {/if}
</div>
