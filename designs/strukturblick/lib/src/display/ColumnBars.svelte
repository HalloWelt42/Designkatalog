<script>
  // strukturblick/column-bars - Säulen (Vorgabe A14, .tb-saeulen, .br-monate): kleine Säulen über den Wertebereich oder je
  // Monat in einer Mulde, 1 px Lücke, mindestens 1 px hoch. Ohne active sind alle Säulen im Akzent (Spaltenkopf);
  // mit active [von, bis] liegen nur die gewählten im Akzent, die übrigen in --sb-rand-2 (Facette Datum).
  // size sm 20 px (Spaltenkopf), lg zwei Zeilenhöhen (Facette). labels nennen jede Säule im Hinweis.
  /** @type {{ values: number[], labels?: string[], active?: [number, number], size?: 'sm' | 'lg', label?: string, class?: string }} */
  let { values, labels = [], active, size = 'sm', label, class: className = '' } = $props();

  const max = $derived(Math.max(1, ...values));
  const inRange = (i) => !active || (i >= active[0] && i <= active[1]);
</script>

<div
  data-el="strukturblick/column-bars"
  role="img"
  aria-label={label}
  class={[
    'flex items-end bg-sb-mulde sb-mulde',
    size === 'sm' ? 'h-5 gap-px px-px' : 'h-[calc(var(--sb-zeile)*2)] gap-0.5 px-1 pt-1',
    className,
  ]}
>
  {#each values as v, i (i)}
    <span
      title={labels[i] ? `${labels[i]}: ${v.toLocaleString('de-DE')}` : undefined}
      class={['block min-h-px min-w-0 flex-1', inRange(i) ? 'bg-sb-akzent-flaeche' : 'bg-sb-rand-2']}
      style:height={`${(v / max) * 100}%`}
    ></span>
  {/each}
</div>
