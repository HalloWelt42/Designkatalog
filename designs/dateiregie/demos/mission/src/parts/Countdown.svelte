<script>
  // dateiregie/mission-countdown - Countdown: nächstes Ereignis mit Symbol und verbleibender Zeit groß in Chakra
  // Petch (beim Halten in Warnfarbe mit Hinweis), darunter die zwei folgenden Ereignisse mit Missionszeit.
  // Der Knopf öffnet den ganzen Ablaufplan.
  import { Panel, Icon, Button, Alert } from '@designkatalog/dateiregie';
  import { formatMet } from '@designkatalog/demo-content';
  import { ctrl, formatCountdown } from '../lib/control.svelte.js';

  /** @type {{ onplan?: () => void }} */
  let { onplan } = $props();

  const next = $derived(ctrl.events[0]);
  const later = $derived(ctrl.events.slice(1, 3));
</script>

<div data-el="dateiregie/mission-countdown" class="h-full min-w-0">
  <Panel title="Nächstes Ereignis" icon="hourglass-half">
    {#snippet head()}
      {#if onplan}<Button size="sm" icon="list-check" onclick={onplan}>Ablaufplan</Button>{/if}
    {/snippet}
    {#if next}
      <div class="grid gap-1">
        <p class="flex items-center gap-2 font-semibold"><Icon name={next.icon} class="text-dr-akzent" /><span class="dr-umbruch">{next.title}</span></p>
        <p class={['dr-zahl text-dr-kennzahl font-semibold whitespace-nowrap', ctrl.holding && 'text-dr-warn']}>{formatCountdown(next.at - ctrl.met)}</p>
        <p class="dr-zahl text-dr-marke text-dr-text-2">bei {formatMet(next.at)}</p>
      </div>
      {#if ctrl.holding}<Alert tone="warn" icon="pause">Countdown hält. Alle Ereignisse rücken jede Sekunde mit.</Alert>{/if}
      {#if later.length}
        <ul class="m-0 grid list-none p-0">
          {#each later as e (e.id)}
            <li class="grid grid-cols-[1.5rem_minmax(0,1fr)_auto] items-center gap-2 border-t border-dr-rand py-2 text-dr-klein">
              <Icon name={e.icon} class="text-dr-text-3" />
              <span class="dr-umbruch">{e.title}</span>
              <span class="dr-zahl text-dr-marke whitespace-nowrap text-dr-text-2">{formatCountdown(e.at - ctrl.met)}</span>
            </li>
          {/each}
        </ul>
      {/if}
    {:else}
      <p class="dr-klein">Keine Ereignisse geplant.</p>
    {/if}
  </Panel>
</div>
