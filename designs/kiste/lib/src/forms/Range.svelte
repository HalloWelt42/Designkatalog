<script>
  // kiste/range - Regler (Abschnitt 4 range, ergänzt): Bahn 8 hoch und voll gerundet, Tinte bis zum Wert, der Rest
  // Papier tief; Griff Kreis in Tinte ohne Rand, 24 am Telefon, 16 am Rechner; Fokus färbt den Griff Messing. Der Wert
  // steht daneben in Tabellenziffern mit Einheit und bricht nie um; Grenzen (limits) darunter leise. step setzt
  // Schritte, marks zeigt benannte Stufen. Pfeiltasten wie beim Regler des Browsers. Gesperrt nennt den Grund.
  // onInk für Tintenflächen (Abspielleiste): Bahn Papier mit 25 %, Wert und Griff Papier, Fokus Messing auf Tinte,
  // Wert und Grenzen in der Schrift der Fläche.
  import DisabledReason from '../actions/DisabledReason.svelte';
  import { getField } from './context.js';

  /**
   * @type {{ value?: number, min?: number, max?: number, step?: number, unit?: string, label?: string,
   *   format?: (value: number) => string, limits?: boolean, marks?: { value: number, label: string }[],
   *   disabled?: boolean, reason?: string, onInk?: boolean, id?: string, class?: string }}
   */
  let {
    value = $bindable(0),
    min = 0,
    max = 100,
    step = 1,
    unit = '',
    label = 'Wert',
    format = (v) => v.toLocaleString('de-DE'),
    limits = true,
    marks,
    disabled,
    reason,
    onInk = false,
    id,
    class: className = '',
  } = $props();

  const uid = $props.id();
  const field = getField();
  const isDisabled = $derived(disabled ?? field?.disabled ?? false);
  const stand = $derived(max > min ? ((value - min) / (max - min)) * 100 : 0);
  const text = $derived(`${format(value)}${unit ? ` ${unit}` : ''}`);
  const position = (v) => `${((v - min) / (max - min)) * 100}%`;
</script>

<div data-el="kiste/range" class={['grid min-w-0 gap-1', className]}>
  <div class="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
    <input
      type="range"
      bind:value
      {min}
      {max}
      {step}
      id={id ?? field?.id}
      aria-label={field ? undefined : label}
      aria-valuetext={text}
      aria-describedby={[field?.describedby, isDisabled && reason && `grund-${uid}`].filter(Boolean).join(' ') || undefined}
      disabled={isDisabled}
      style:--ki-stand={stand}
      class={['ki-regler', onInk && 'ki-regler-auf-tinte']}
    />
    <output for={id ?? field?.id} class="min-w-[5ch] text-right font-semibold whitespace-nowrap ki-zahl">{text}</output>
  </div>
  {#if marks?.length}
    <div class={['relative mr-[calc(5ch+0.75rem)] h-5 text-ki-winzig', onInk ? 'text-ki-auf-tinte' : 'text-ki-tinte-leise']} aria-hidden="true">
      {#each marks as mark (mark.value)}
        <span
          class={['absolute top-0 whitespace-nowrap', mark.value <= min ? '' : mark.value >= max ? '-translate-x-full' : '-translate-x-1/2']}
          style:left={position(mark.value)}>{mark.label}</span
        >
      {/each}
    </div>
  {:else if limits}
    <div class={['mr-[calc(5ch+0.75rem)] flex justify-between text-ki-klein ki-zahl', onInk ? 'text-ki-auf-tinte' : 'text-ki-tinte-leise']} aria-hidden="true">
      <span class="whitespace-nowrap">{format(min)}{unit ? ` ${unit}` : ''}</span>
      <span class="whitespace-nowrap">{format(max)}{unit ? ` ${unit}` : ''}</span>
    </div>
  {/if}
  {#if isDisabled && reason}<DisabledReason id="grund-{uid}" text={reason} />{/if}
</div>
