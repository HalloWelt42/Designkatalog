<script>
  // dateiregie/mission-clock - Missionsuhr: Missionszeit T+ in Chakra Petch mit Leuchte, dahinter der Countdown zum
  // nächsten Ereignis; beim Halten ein Schildchen in Warnung und der Countdown in Warnfarbe. variant kopf steht in der
  // Kopfleiste (schmaler Kopf: nur T+), variant leiste als eigene Zeile unter dem Telefonkopf.
  import { StatusLight, Badge, Icon } from '@designkatalog/dateiregie';
  import { formatMet } from '@designkatalog/demo-content';
  import { ctrl, nextEvent, formatCountdown } from '../lib/control.svelte.js';

  /** @type {{ variant?: 'kopf' | 'leiste' }} */
  let { variant = 'kopf' } = $props();

  const next = $derived(nextEvent());
</script>

<div
  data-el="dateiregie/mission-clock"
  role="timer"
  aria-label="Missionszeit"
  class={[
    'flex min-w-0 items-center gap-x-3 gap-y-1',
    variant === 'leiste' ? 'flex-wrap justify-between border-b border-dr-rand bg-dr-leiste px-3 py-2' : 'mr-1',
  ]}
>
  <span class="flex items-center gap-2 whitespace-nowrap">
    <StatusLight tone={ctrl.holding ? 'warn' : 'gut'} label={ctrl.holding ? 'Countdown hält' : 'Uhr läuft'} />
    <span class="dr-zahl text-dr-gross font-semibold">{formatMet(ctrl.met)}</span>
  </span>
  {#if next}
    <span class={['flex min-w-0 items-center gap-2 text-dr-marke text-dr-text-2', variant === 'kopf' && '@max-[60rem]/kopf:hidden']}>
      <Icon name={next.icon} />
      <span class={variant === 'kopf' ? 'truncate' : 'min-w-0'}>{next.title}</span>
      <span class={['dr-zahl text-dr-klein font-semibold whitespace-nowrap', ctrl.holding ? 'text-dr-warn' : 'text-dr-text']}>{formatCountdown(next.at - ctrl.met)}</span>
    </span>
  {/if}
  {#if ctrl.holding}<Badge tone="warn" icon="pause">Hält</Badge>{/if}
</div>
