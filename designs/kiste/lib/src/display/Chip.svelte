<script>
  // kiste/chip - Pille als Anzeige (B14, C19): Sorte, Kategorie, Gefahrstoff. 32 / 24 hoch, voll gerundet, Schrift
  // klein 500. Töne neutral (Papier mit Rand --ki-papier-linie), messing (Behälter), moos (Lebensmittel), ochsenblut
  // (Gefahrstoff): ohne farbigen Rand, Fläche getönt, Schrift in voller Farbe 600 (Ersatz 1.15). Mit count eine Zahl
  // dahinter, mit onremove ein Entfernen-Knöpfchen (Kreis 16, fa-xmark) für gesetzte Kategorien. Bricht nie um.
  // Als Wahl (Filter) dient Segmented look pills oder ToggleButton shape pill aus actions.
  import Icon from '../foundations/Icon.svelte';
  import Counter from './Counter.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import { CHIP_BASE, CHIP_TONES } from './classes.js';

  /**
   * @type {{ label: string, tone?: 'neutral' | 'messing' | 'moos' | 'ochsenblut', icon?: string, count?: number | string,
   *   onremove?: () => void, removeLabel?: string, class?: string }}
   */
  let { label, tone = 'neutral', icon, count, onremove, removeLabel, class: className = '' } = $props();
</script>

<span data-el="kiste/chip" class={[CHIP_BASE, CHIP_TONES[tone], onremove && 'pr-1.5', className]}>
  {#if icon}<Icon name={icon} class="text-ki-icon-klein" />{/if}
  <span>{label}</span>
  {#if count !== undefined}<Counter value={count} tone="pille" />{/if}
  {#if onremove}<CloseButton size="xs" label={removeLabel ?? `${label} entfernen`} onclick={onremove} />{/if}
</span>
