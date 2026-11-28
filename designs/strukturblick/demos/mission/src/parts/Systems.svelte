<script>
  // strukturblick/mission-systems - Systemübersicht: je Teilsystem eine Lampe, Name und Zustand. Warnungen der
  // Messwerte färben ihr System mit; Bereitschaft ruht ohne Schein.
  import { StatusDot } from '@designkatalog/strukturblick';
  import { mission } from '@designkatalog/demo-content';
  import { readings } from '../lib/control.svelte.js';

  const words = { ok: 'bereit', warn: 'Warnung', crit: 'Störung', standby: 'Bereitschaft' };
  const dots = { ok: 'good', warn: 'warn', crit: 'error', standby: 'idle' };
  const systems = $derived.by(() => {
    const r = readings();
    return mission.systems.map((s) => {
      const own = r.filter((m) => m.system === s.name).map((m) => m.status);
      const status = own.includes('crit') ? 'crit' : own.includes('warn') ? 'warn' : s.status === 'standby' ? 'standby' : 'ok';
      return { ...s, status };
    });
  });
</script>

<div class="@container">
<ul data-el="strukturblick/mission-systems" class="m-0 grid list-none grid-cols-1 gap-1 p-0 @[24rem]:grid-cols-2 @[36rem]:grid-cols-3">
  {#each systems as s (s.name)}
    <li class="flex min-h-(--sb-zeile) items-center gap-2 bg-sb-panel-2 px-2 py-1.5 sb-erhaben-flach">
      <StatusDot tone={dots[s.status]} label={words[s.status]} />
      <span class="min-w-0 flex-1 truncate text-sb-klein font-semibold">{s.name}</span>
      <span class={['text-sb-marke whitespace-nowrap', s.status === 'warn' ? 'text-sb-warn' : s.status === 'crit' ? 'text-sb-fehler' : 'text-sb-text-3']}>{words[s.status]}</span>
    </li>
  {/each}
</ul>
</div>
