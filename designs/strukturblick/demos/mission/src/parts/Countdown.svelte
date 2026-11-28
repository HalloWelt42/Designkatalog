<script>
  // strukturblick/mission-countdown - Countdown zum nächsten Ereignis: Name mit Symbol, verbleibende Zeit groß in Mono
  // (beim Halten im Warnton), Missionszeit des Ereignisses, darunter die folgenden Ereignisse des Ablaufplans.
  import { Card, Badge, Icon } from '@designkatalog/strukturblick';
  import { formatMet } from '@designkatalog/demo-content';
  import { ctrl, nextEvent, formatCountdown } from '../lib/control.svelte.js';

  const next = $derived(nextEvent());
  const later = $derived(ctrl.events.slice(1, 4));
</script>

<Card title="Countdown" icon="hourglass-half" class="h-full">
  {#snippet aside()}{#if ctrl.holding}<Badge tone="warn" icon="pause" font="sans">Halten</Badge>{:else}<Badge tone="good" font="sans">läuft</Badge>{/if}{/snippet}
  <div data-el="strukturblick/mission-countdown" class="flex flex-col gap-3">
    {#if next}
      <div class="flex flex-col gap-1">
        <span class="flex items-center gap-2 font-semibold"><Icon name={next.icon} class="text-sb-akzent" /> {next.title}</span>
        <span class={['font-sb-mono text-sb-kennzahl leading-[1.1] font-semibold whitespace-nowrap tabular-nums', ctrl.holding ? 'text-sb-warn' : 'text-sb-akzent']} aria-live="off">{formatCountdown(next.at - ctrl.met)}</span>
        <span class="font-sb-mono text-sb-marke text-sb-text-3">bei {formatMet(next.at)}</span>
      </div>
    {/if}
    {#if later.length}
      <ul class="m-0 flex list-none flex-col p-0 text-sb-klein">
        {#each later as e (e.id)}
          <li class="flex items-center gap-2 py-1.5 sb-linie-oben">
            <Icon name={e.icon} fixed class="text-sb-text-3" />
            <span class="min-w-0 flex-1">{e.title}</span>
            <span class="font-sb-mono whitespace-nowrap text-sb-text-3">{formatCountdown(e.at - ctrl.met)}</span>
          </li>
        {/each}
      </ul>
    {/if}
  </div>
</Card>
