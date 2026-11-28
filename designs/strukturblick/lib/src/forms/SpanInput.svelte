<script>
  // strukturblick/span-input - Spanne (.br-spanne-felder): zwei Felder mit "bis" dazwischen im Raster
  // minmax(0,1fr) auto minmax(0,1fr), Werte in Mono und rechtsbündig, knapper Innenrand. Die Felder melden ihre
  // Eingabe mit onfromchange und ontochange, sobald sie fertig ist (Enter oder Verlassen). Fehler an beiden Feldern.
  import Input from './Input.svelte';

  /**
   * @type {{
   *   from?: string, to?: string, label: string, fromLabel?: string, toLabel?: string, separator?: string,
   *   onfromchange?: (text: string) => void, ontochange?: (text: string) => void, invalid?: boolean,
   *   disabled?: boolean, describedby?: string, inputmode?: 'decimal' | 'numeric' | 'text', class?: string
   * }}
   */
  let {
    from = $bindable(''),
    to = $bindable(''),
    label,
    fromLabel = 'von',
    toLabel = 'bis',
    separator = 'bis',
    onfromchange,
    ontochange,
    invalid = false,
    disabled = false,
    describedby,
    inputmode = 'decimal',
    class: className = '',
  } = $props();
</script>

<div
  data-el="strukturblick/span-input"
  role="group"
  aria-label={label}
  aria-describedby={describedby}
  class={['grid min-w-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2', className]}
>
  <Input
    bind:value={from}
    label="{label} {fromLabel}"
    mono
    dense
    {invalid}
    {disabled}
    {inputmode}
    inputClass="text-right tabular-nums"
    onchange={() => onfromchange?.(from)}
  />
  <span class="text-sb-klein whitespace-nowrap text-sb-text-3">{separator}</span>
  <Input
    bind:value={to}
    label="{label} {toLabel}"
    mono
    dense
    {invalid}
    {disabled}
    {inputmode}
    inputClass="text-right tabular-nums"
    onchange={() => ontochange?.(to)}
  />
</div>
