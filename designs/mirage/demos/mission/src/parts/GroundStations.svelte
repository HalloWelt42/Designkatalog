<script>
  // Bodenstationen: Name, Kontakt oder Warten, Höhe der Sonde über dem Horizont als Zahl und kleiner Bogen,
  // Signalbalken. Die Hauptverbindung ist markiert; jede Station mit Kontakt lässt sich zur Hauptverbindung machen.
  import { Button, Icon } from '@designkatalog/mirage';
  import { missionState, setPrimary } from '../lib/mission.svelte.js';
  import { PILL } from '../lib/status.js';

  /** @type {{ class?: string }} */
  let { class: className = '' } = $props();

  const list = $derived(missionState.stations);
  const uid = $props.id();

  // Bogen von 0 bis 90 Grad: Punkt auf einem Viertelkreis (Radius 18, Mitte unten links)
  const arcPoint = (deg) => {
    const rad = (Math.max(-10, Math.min(90, deg)) * Math.PI) / 180;
    return { x: 4 + 18 * Math.cos(rad), y: 24 - 18 * Math.sin(rad) };
  };
  const bars = (deg) => (deg <= 0 ? 0 : deg < 15 ? 2 : deg < 35 ? 3 : 4);
</script>

<section
  data-el="mirage/mission-stations"
  aria-labelledby="{uid}-title"
  class={['rounded-2xl bg-gray-100 p-5 ring-1 ring-black/5 dark:bg-mirage dark:ring-white/10', className]}
>
  <div class="flex items-center justify-between gap-3">
    <h2 id="{uid}-title" class="font-semibold text-gray-900 dark:text-white">Bodenstationen</h2>
    <span class="text-xs text-gray-500 dark:text-gray-400">{list.filter((s) => s.contact).length} mit Kontakt</span>
  </div>
  <ul class="mt-4 flex flex-col gap-2">
    {#each list as station (station.id)}
      {@const main = missionState.primary === station.id}
      {@const point = arcPoint(station.elevation)}
      <li
        class={[
          'flex flex-wrap items-center gap-3 rounded-xl p-3',
          main ? 'bg-cyan-50 ring-1 ring-cyan-300/70 dark:bg-cyan-500/10 dark:ring-cyan-400/30' : 'bg-white/60 dark:bg-slate-950/40',
        ]}
      >
        <svg viewBox="0 0 26 28" class="size-9 shrink-0" aria-hidden="true">
          <path d="M4 24 A18 18 0 0 1 22 6" fill="none" stroke-width="1.5" class="stroke-gray-300 dark:stroke-white/15" />
          <line x1="2" y1="24" x2="25" y2="24" stroke-width="1.5" class="stroke-gray-400 dark:stroke-white/30" />
          <line x1="4" y1="24" x2={point.x} y2={point.y} stroke-width="1" stroke-dasharray="2 2" class="stroke-gray-400 dark:stroke-white/30" />
          <circle cx={point.x} cy={point.y} r="2.6" class={station.contact ? 'fill-emerald-500' : 'fill-gray-400 dark:fill-gray-500'} />
        </svg>
        <div class="min-w-0 grow basis-0">
          <p class="flex items-center gap-2">
            <span class="truncate text-sm font-medium text-gray-900 dark:text-white" title={station.name}>{station.name.replace('Bodenstation ', '')}</span>
            {#if main}<Icon name="star" class="text-[0.6rem] text-cyan-600 dark:text-cyan-400" label="Hauptverbindung" />{/if}
          </p>
          <p class="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-gray-500 dark:text-gray-400">
            <span class={['rounded-full px-1.5 py-px font-medium', station.contact ? PILL.ok : PILL.info]}>{station.contact ? 'Kontakt' : 'Wartet'}</span>
            <span class="font-mono tabular-nums">{station.elevation.toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} Grad</span>
          </p>
        </div>
        <span class="flex h-4 items-end gap-0.5" role="img" aria-label="Signal {bars(station.elevation)} von 4">
          {#each [1, 2, 3, 4] as level (level)}
            <span class={['w-1 rounded-sm', level <= bars(station.elevation) ? 'bg-emerald-500' : 'bg-gray-300 dark:bg-white/15']} style:height="{level * 25}%"></span>
          {/each}
        </span>
        {#if station.contact && !main}
          <Button variant="soft" size="sm" shape="pill" onclick={() => setPrimary(station.id)} class="ml-auto min-h-11 sm:min-h-9" aria-label="{station.name} als Hauptverbindung">
            Umschalten
          </Button>
        {/if}
      </li>
    {/each}
  </ul>
</section>
