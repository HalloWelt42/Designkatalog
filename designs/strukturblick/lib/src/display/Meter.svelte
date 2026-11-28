<script>
  // strukturblick/meter - Balken (Vorgabe A14): eingelassene Mulde mit gefülltem Teil, kantig. value ist der Anteil
  // von max. size xs 6 px (Verteilung), sm 8 px (Profil, Ergebnis), md 10 px (Vorschau), lg 14 px (Belegung).
  // tone accent (Vorgabe), muted (Facette außerhalb der Auswahl), dazu Zustands- und Typfarben. label wird Vorlesertext.
  import { METER_SIZES, METER_FILLS } from './classes.js';

  /** @type {{ value: number, max?: number, size?: 'xs' | 'sm' | 'md' | 'lg', tone?: string, label?: string, class?: string }} */
  let { value, max = 100, size = 'xs', tone = 'accent', label, class: className = '' } = $props();

  const share = $derived(max > 0 ? Math.max(0, Math.min(100, (value / max) * 100)) : 0);
</script>

<span
  data-el="strukturblick/meter"
  role={label ? 'meter' : undefined}
  aria-label={label}
  aria-valuenow={label ? value : undefined}
  aria-valuemin={label ? 0 : undefined}
  aria-valuemax={label ? max : undefined}
  aria-hidden={label ? undefined : 'true'}
  class={['block overflow-hidden bg-sb-mulde sb-mulde', METER_SIZES[size], className]}
>
  <span class={['block h-full', METER_FILLS[tone] ?? METER_FILLS.accent]} style:width={`${share}%`}></span>
</span>
