<script>
  // strukturblick/type-distribution - Typverteilung (Vorgabe C5): Typband als Stapelbalken mit erhabenen Teilen je Typ,
  // darunter die Legende mit Farbquadrat, Name, fetter Zahl in Mono und Anteil in --text-3 (deutsche Schreibweise).
  import ShareBar from './ShareBar.svelte';
  import { TYPE_FILL, TYPE_LABEL } from '../foundations/classes.js';

  /** @type {{ counts: Partial<Record<keyof typeof TYPE_LABEL, number>>, class?: string }} */
  let { counts, class: className = '' } = $props();

  const order = ['objekt', 'liste', 'text', 'zahl', 'bool', 'null'];
  const parts = $derived(order.filter((t) => counts[t]).map((t) => ({ type: t, value: counts[t], label: TYPE_LABEL[t], tone: t })));
  const total = $derived(parts.reduce((s, p) => s + p.value, 0));
  const pct = (v) => `${((v / total) * 100).toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} %`;
</script>

<div data-el="strukturblick/type-distribution" class={className}>
  <ShareBar variant="types" {parts} label={`Typverteilung: ${parts.map((p) => `${p.label} ${pct(p.value)}`).join(', ')}`} class="mb-3" />
  <ul class="m-0 flex list-none flex-wrap items-center gap-x-6 gap-y-2 p-0 text-sb-klein text-sb-text-2">
    {#each parts as part (part.type)}
      <li class="inline-flex items-center gap-2 whitespace-nowrap">
        <span class={['inline-block size-[0.8em] shrink-0', TYPE_FILL[part.type]]} aria-hidden="true"></span>
        {part.label}
        <b class="font-sb-mono font-semibold text-sb-text-1">{part.value.toLocaleString('de-DE')}</b>
        <span class="text-sb-text-3">{pct(part.value)}</span>
      </li>
    {/each}
  </ul>
</div>
