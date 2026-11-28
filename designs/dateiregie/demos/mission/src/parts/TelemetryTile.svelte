<script>
  // dateiregie/mission-telemetry-tile - Telemetrie-Kachel: Etikett mit Symbol und Zustandsschildchen, Wert groß in
  // Chakra Petch mit Einheit, Verlauf der letzten zwei Minuten als Säulen, Lage im Messbereich als Balken und der
  // Sollbereich als Satz. Die ganze Kachel führt zur Telemetrie dieses Messwerts (gestreckter Verweis, Fokus als Fläche).
  import { Icon, Badge, Progress, PANEL, STRETCHED_SURFACE, STRETCHED_LINK } from '@designkatalog/dateiregie';
  import Sparkbars from './Sparkbars.svelte';
  import { history } from '../lib/control.svelte.js';
  import { statusOf, rangeText, STATUS } from '../data.js';
  import { href } from '../lib/router.svelte.js';

  /** @type {{ reading: ReturnType<typeof import('../lib/control.svelte.js').reading> }} */
  let { reading } = $props();

  const values = $derived(history(reading, 120, 30));
  const states = $derived(values.map((v) => statusOf(reading, v)));
  const share = $derived(((reading.current - reading.min) / (reading.max - reading.min)) * 100);
  const s = $derived(STATUS[reading.status]);
  const bar = { ok: 'akzent', warn: 'warn', crit: 'gefahr' };
</script>

<article data-el="dateiregie/mission-telemetry-tile" class={[PANEL.normal, STRETCHED_SURFACE, 'flex h-full min-w-0 flex-col gap-2 px-4 py-3']}>
  <div class="flex flex-wrap items-center justify-between gap-2">
    <h3 class="dr-etikett flex min-w-0 items-center gap-2">
      <Icon name={reading.icon} />
      <a href={href('telemetrie', reading.id)} class={['min-w-0 rounded-dr-r1 text-inherit no-underline dr-umbruch', STRETCHED_LINK]}>{reading.label}</a>
    </h3>
    <Badge tone={s.tone} icon={reading.status === 'ok' ? 'circle-check' : 'triangle-exclamation'}>{s.label}</Badge>
  </div>
  <p class="flex items-baseline gap-1.5 whitespace-nowrap">
    <b class={['dr-zahl text-dr-kennzahl font-semibold leading-none', reading.status === 'warn' && 'text-dr-warn', reading.status === 'crit' && 'text-dr-gefahr']}>{reading.text}</b>
    <span class="dr-zahl text-dr-klein text-dr-text-2">{reading.unit}</span>
  </p>
  <Sparkbars {values} {states} label="Verlauf {reading.label}, letzte zwei Minuten" />
  <div class="mt-auto grid gap-1">
    <Progress value={share} tone={bar[reading.status]} label="Lage im Messbereich" />
    <p class="text-dr-marke text-dr-text-2">Soll {rangeText(reading)}</p>
  </div>
</article>
