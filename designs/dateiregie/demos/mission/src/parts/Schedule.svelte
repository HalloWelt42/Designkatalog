<script>
  // dateiregie/mission-schedule - Ablaufplan: alle kommenden Ereignisse mit Symbol, Titel, Missionszeit und Countdown,
  // das nächste in Akzent hervorgehoben. Steht im Fenster "Ablaufplan".
  import { Icon, Counter } from '@designkatalog/dateiregie';
  import { formatMet } from '@designkatalog/demo-content';
  import { ctrl, formatCountdown } from '../lib/control.svelte.js';
</script>

<ol data-el="dateiregie/mission-schedule" class="m-0 grid list-none gap-0.5 rounded-dr-r3 border border-dr-rand bg-dr-flaeche p-1">
  {#each ctrl.events as e, i (e.id)}
    <li class={['grid min-h-dr-h3 grid-cols-[1.5rem_minmax(0,1fr)_auto] items-center gap-x-2 rounded-dr-r2 px-3 py-1', i === 0 && 'bg-dr-akzent-weich']}>
      <Icon name={e.icon} class={i === 0 ? 'text-dr-akzent' : 'text-dr-text-3'} />
      <span class="grid min-w-0 gap-px">
        <b class={['font-semibold dr-umbruch', i === 0 && 'text-dr-akzent']}>{e.title}</b>
        <small class="dr-zahl text-dr-marke text-dr-text-2">{formatMet(e.at)}</small>
      </span>
      <Counter value={formatCountdown(e.at - ctrl.met)} tone={i === 0 ? 'akzent' : 'leise'} />
    </li>
  {/each}
</ol>
