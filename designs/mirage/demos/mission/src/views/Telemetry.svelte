<script>
  // Detailansicht eines Messwerts (?seite=telemetrie&id=temp): Kopf mit Live-Wert, Zustand und Grenzwert,
  // Verlauf als SVG-Linie mit Zeitraum (1, 5, 15 Minuten), Kennzahlen des Zeitraums, passende Protokolleinträge.
  // Rechner: Seitenleiste mit allen Messwerten zum Wechseln. Telefon und Tablet: Wechsel als Auswahl über dem Kopf.
  import { Container, Breadcrumb, Segmented, Select, EmptyState, Button, Icon, GlowBlob, LightBeams } from '@designkatalog/mirage';
  import HistoryChart from '../parts/HistoryChart.svelte';
  import EventLog from '../parts/EventLog.svelte';
  import { missionState, history } from '../lib/mission.svelte.js';
  import { route, href, navigate } from '../lib/router.svelte.js';
  import { formatValue, formatBound, limitText, statusText } from '../data.js';
  import { PILL, VALUE, DOT } from '../lib/status.js';

  const ranges = [
    { value: '60', label: '1 min' },
    { value: '300', label: '5 min' },
    { value: '900', label: '15 min' },
  ];
  let range = $state('300');

  const reading = $derived(missionState.reading(route.id));
  const all = $derived(missionState.telemetry);
  const stats = $derived.by(() => {
    if (!reading) return [];
    const values = history(reading, Number(range), 240).map((s) => s.v);
    const mean = values.reduce((sum, v) => sum + v, 0) / values.length;
    return [
      { label: 'Minimum', value: Math.min(...values) },
      { label: 'Maximum', value: Math.max(...values) },
      { label: 'Mittel', value: mean },
      { label: 'Änderung', value: values[values.length - 1] - values[0], signed: true },
    ];
  });
  const switcher = $derived(all.map((r) => ({ value: r.id, label: r.label })));
  // Stichwort für passende Protokolleinträge: erstes Wort der Bezeichnung (z. B. "Temperatur")
  const keyword = $derived(reading ? reading.label.split(' ')[0] : '');

  const sign = (v) => (v > 0 ? '+' : '');
</script>

<Container class="pt-2 pb-28 lg:pb-16">
  {#if reading}
    <div class="flex flex-wrap items-center justify-between gap-3">
      <Breadcrumb items={[{ label: 'Leitstand', href: href() }, { label: 'Telemetrie', href: href('start', '', 'telemetrie') }, { label: reading.label }]} class="hidden sm:block" />
      <a href={href('start', '', 'telemetrie')} class="inline-flex min-h-11 items-center gap-2 text-sm text-gray-600 sm:hidden dark:text-zinc-400">
        <Icon name="arrow-left" class="text-[0.75rem]" /> Leitstand
      </a>
      <div class="w-48 lg:hidden">
        <Select value={reading.id} options={switcher} aria-label="Messwert wechseln" onchange={(event) => navigate(href('telemetrie', event.currentTarget.value))} />
      </div>
    </div>

    <div class="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_18rem] xl:grid-cols-[minmax(0,1fr)_20rem]">
      <div class="flex min-w-0 flex-col gap-5">
        <section
          data-el="mirage/mission-telemetry-detail"
          aria-labelledby="detail-title"
          class="relative isolate overflow-hidden rounded-2xl bg-gray-100 ring-1 ring-black/5 dark:bg-mirage dark:ring-white/10"
        >
          <GlowBlob tone="cyan" size={60} blur={100} class="-top-24 -left-10 -z-10 opacity-60" />
          <LightBeams corner="top-right" count={30} />
          <div class="flex flex-wrap items-end justify-between gap-5 p-5 sm:p-6">
            <div class="min-w-0">
              <p class="flex items-center gap-2 text-sm text-gray-600 dark:text-zinc-400">
                <Icon name={reading.icon} class="text-[0.8rem]" /> Telemetrie
                <span class={['rounded-full px-2 py-0.5 text-xs font-medium', PILL[reading.status]]}>{statusText[reading.status]}</span>
              </p>
              <h1 id="detail-title" class="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">{reading.label}</h1>
              <p class={['mt-3 font-mono text-5xl font-semibold tracking-tight tabular-nums sm:text-6xl', VALUE[reading.status]]}>
                {formatValue(reading, reading.current)}<wbr /><span class="ml-2 font-sans text-xl font-medium text-gray-500 dark:text-gray-400">{reading.unit}</span>
              </p>
              <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">{limitText(reading)} · Bereich {formatBound(reading.min)} bis {formatBound(reading.max)} {reading.unit}</p>
            </div>
            <Segmented options={ranges} bind:value={range} label="Zeitraum des Verlaufs" class="bg-white/60! *:min-h-11 sm:*:min-h-9 dark:bg-slate-950/40!" />
          </div>
          <div class="border-t border-black/5 px-2 pt-3 pb-2 sm:px-4 dark:border-white/10">
            <HistoryChart {reading} span={Number(range)} />
          </div>
        </section>

        <dl class="grid grid-cols-2 gap-3 md:grid-cols-4">
          {#each stats as stat (stat.label)}
            <div class="rounded-2xl bg-gray-100 p-4 ring-1 ring-black/5 dark:bg-mirage dark:ring-white/10">
              <dt class="text-xs text-gray-500 dark:text-gray-400">{stat.label} ({ranges.find((r) => r.value === range)?.label})</dt>
              <dd class="mt-1 font-mono text-xl font-semibold text-gray-900 tabular-nums dark:text-white">
                {stat.signed ? sign(stat.value) : ''}{formatValue(reading, stat.value)} <span class="font-sans text-sm font-normal text-gray-500 dark:text-gray-400">{reading.unit}</span>
              </dd>
            </div>
          {/each}
        </dl>

        <EventLog id="protokoll-detail" title="Meldungen zu {keyword}" match={keyword} compact class="max-h-96" />
      </div>

      <aside class="hidden lg:block" aria-label="Alle Messwerte">
        <nav class="sticky top-24 rounded-2xl bg-gray-100 p-3 ring-1 ring-black/5 dark:bg-mirage dark:ring-white/10" aria-label="Messwerte">
          <p class="px-2 pt-1 pb-2 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">Messwerte</p>
          <ul class="flex flex-col gap-1">
            {#each all as item (item.id)}
              {@const current = item.id === reading.id}
              <li>
                <a
                  href={href('telemetrie', item.id)}
                  aria-current={current ? 'page' : undefined}
                  class={[
                    'flex items-center gap-3 rounded-xl px-3 py-2.5 transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70',
                    current ? 'bg-violet-100 ring-1 ring-violet-300/70 dark:bg-violet-950/50 dark:ring-violet-400/30' : 'hover:bg-white/70 dark:hover:bg-haiti',
                  ]}
                >
                  <span class={['size-2 shrink-0 rounded-full', DOT[item.status]]}></span>
                  <span class="min-w-0 grow truncate text-sm text-gray-800 dark:text-zinc-300">{item.label}</span>
                  <span class="font-mono text-xs text-gray-600 tabular-nums dark:text-gray-400">{formatValue(item, item.current)} {item.unit}</span>
                </a>
              </li>
            {/each}
          </ul>
        </nav>
      </aside>
    </div>
  {:else}
    <EmptyState icon="satellite-dish" title="Messwert nicht gefunden" class="mt-10">
      Im Leitstand gibt es keinen Messwert mit der Kennung "{route.id}".
      {#snippet actions()}
        <Button variant="contrast" href={href()} icon="arrow-left">Zum Leitstand</Button>
      {/snippet}
    </EmptyState>
  {/if}
</Container>
