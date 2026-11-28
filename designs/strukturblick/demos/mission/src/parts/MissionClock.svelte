<script>
  // strukturblick/mission-clock - Missionsuhr: Missionszeit T+ in Mono, Phase, Countdown zum nächsten Ereignis und
  // Halten als Umschaltknopf. bar steht im Kopf der Schale, strip ist die Leiste unter dem Telefonkopf.
  import { ToggleButton, StatusDot } from '@designkatalog/strukturblick';
  import { formatMet } from '@designkatalog/demo-content';
  import { ctrl, nextEvent, currentPhase, toggleHold, formatCountdown } from '../lib/control.svelte.js';

  /** @type {{ variant?: 'bar' | 'strip' }} */
  let { variant = 'bar' } = $props();
  const next = $derived(nextEvent());
  const phase = $derived(currentPhase().phase);
</script>

<div
  data-el="strukturblick/mission-clock"
  class={variant === 'bar' ? 'flex min-w-0 items-center gap-3' : 'flex flex-wrap items-center gap-x-3 gap-y-1 bg-sb-leiste px-3 py-2 sb-linie-unten'}
>
  <span class="flex min-w-0 items-center gap-2" title="Missionszeit">
    <StatusDot tone={ctrl.holding ? 'warn' : 'good'} label={ctrl.holding ? 'Halten' : 'läuft'} />
    <span class="font-sb-mono text-sb-gross font-semibold whitespace-nowrap tabular-nums">{formatMet(ctrl.met)}</span>
  </span>
  {#if variant === 'bar'}<span class="min-w-0 truncate text-sb-klein text-sb-text-2 @max-[75rem]/kopf:hidden">{phase.label}</span>{/if}
  {#if next}
    <span class="flex min-w-0 items-center gap-2 whitespace-nowrap" title="Nächstes Ereignis: {next.title}">
      <span class={['text-sb-marke text-sb-text-3', variant === 'strip' && 'sb-nur-vorleser']}>nächstes</span>
      <span class={['font-sb-mono text-sb-klein tabular-nums', ctrl.holding ? 'text-sb-warn' : 'text-sb-akzent']}>{formatCountdown(next.at - ctrl.met)}</span>
    </span>
  {/if}
  <ToggleButton icon={ctrl.holding ? 'play' : 'pause'} pressed={ctrl.holding} onchange={toggleHold} size={variant === 'bar' ? 'md' : 'lg'} class={variant === 'strip' ? 'ml-auto' : ''}>
    <span class={variant === 'strip' && 'sb-nur-vorleser'}>{ctrl.holding ? 'Fortsetzen' : 'Halten'}</span>
  </ToggleButton>
</div>
