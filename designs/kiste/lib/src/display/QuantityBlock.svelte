<script>
  // kiste/quantity-block - Mengenblock (B18, C22): die Menge groß (Zahl in der Titelschrift 34 / 32, Einheit groß in
  // --ki-tinte-weich), daneben der Zustand, darunter die Zusammensetzung, dann die Alltagsknöpfe (der häufigste als
  // Hauptknopf), unten Mindestbestand und ein Verweis (Snippet link). Eine Kennung, zwei Fassungen nach der eigenen
  // Breite (Container): schmal einspaltig mit gleich breiten Knöpfen (Handy), ab 35rem Feldbreite Menge links und
  // Knöpfe rechts, Fuß mit gestrichelter Linie oben (Rechner). levels setzt Füllstände angebrochener Packungen dazu.
  // Die Oberfläche rechnet nicht: value, unit und detail kommen fertig vom Dienst. Ein gesperrter Knopf mit Grund
  // (disabled, reason) trägt den Grund in seiner Zelle unter sich; das Knopfraster behält seine Spalten.
  import Button from '../actions/Button.svelte';
  import Badge from './Badge.svelte';
  import { QUANTITY_BLOCK, QUANTITY_AMOUNT, QUANTITY_NUMBER } from './classes.js';

  /**
   * @type {{ value: number | string, unit: string, detail?: string, empty?: boolean,
   *   badge?: { tone: 'gut' | 'warn' | 'gefahr' | 'neutral', label: string, icon?: string },
   *   buttons?: { label: string, icon?: string, primary?: boolean, onclick?: () => void, disabled?: boolean, reason?: string, ariaLabel?: string }[],
   *   note?: string, class?: string, link?: import('svelte').Snippet, levels?: import('svelte').Snippet }}
   */
  let { value, unit, detail, empty = false, badge, buttons = [], note, class: className = '', link, levels } = $props();

  const text = $derived(typeof value === 'number' ? value.toLocaleString('de-DE') : value);
</script>

<div data-el="kiste/quantity-block" class={['@container min-w-0', className]}>
  <div class={QUANTITY_BLOCK}>
    <div class="grid min-w-0 gap-1">
      <div class="flex flex-wrap items-center justify-between gap-3 @min-[35rem]:justify-start">
        <p class={QUANTITY_AMOUNT}>
          <b class={[QUANTITY_NUMBER, 'font-normal', empty && 'text-ki-tinte-leise']}>{text}</b><span class="whitespace-nowrap">{unit}</span>
        </p>
        {#if badge}<Badge tone={badge.tone} icon={badge.icon} label={badge.label} />{/if}
      </div>
      {#if detail}<p class="text-ki-klein text-ki-tinte-leise">{detail}</p>{/if}
    </div>
    {#if buttons.length}
      <div class="grid auto-cols-[minmax(0,1fr)] grid-flow-col gap-2 @min-[35rem]:flex @min-[35rem]:flex-wrap @min-[35rem]:justify-end">
        {#each buttons as b, i (b.label + i)}
          <!-- je Knopf eine Zelle: ein Sperrgrund steht unter seinem Knopf, nie als eigene Spalte im Knopfraster -->
          <div class="grid min-w-0 content-start gap-1">
          <Button
            variant={b.primary ? 'primary' : 'standard'}
            size="sm"
            stacked
            icon={b.icon}
            disabled={b.disabled}
            reason={b.reason}
            aria-label={b.ariaLabel}
            onclick={b.onclick}
            class="w-full whitespace-nowrap @min-[35rem]:w-auto">{b.label}</Button>
          </div>
        {/each}
      </div>
    {/if}
    {#if levels}<div class="flex flex-wrap items-end gap-4 @min-[35rem]:col-span-2">{@render levels()}</div>{/if}
    {#if note || link}
      <div class="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-ki-klein text-ki-tinte-leise @min-[35rem]:col-span-2 @min-[35rem]:border-t @min-[35rem]:border-dashed @min-[35rem]:border-ki-papier-linie @min-[35rem]:pt-3">
        {#if note}<span class="min-w-0">{note}</span>{/if}
        {@render link?.()}
      </div>
    {/if}
  </div>
</div>
