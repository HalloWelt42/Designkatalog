<script>
  // kiste/badge - Zustandsmarke (B15, C20: Haltbarkeit und Bestand): Wort mit Symbol, 28 / 24 hoch, Schrift klein 600.
  // Töne gut (Moos, fa-check), warn (Messing, fa-hourglass-half), gefahr (Ochsenblut, fa-triangle-exclamation),
  // hilfe und neutral ("leer" auf --ki-papier-tief); messing-voll als volle Messingfläche (fa-star) für Auszeichnungen
  // auf getöntem Grund wie "Empfohlen". Ohne Rand, nur Fläche und Schrift (Ersatz 1.15); immer mit Symbol.
  // round macht das Zeichen am Zeilenende: Kreis mit Symbol ohne Wort, label ist dann Pflicht (role img).
  import Icon from '../foundations/Icon.svelte';
  import { BADGE_BASE, BADGE_TONES, BADGE_ICONS, BADGE_ROUND } from './classes.js';

  /**
   * @type {{ tone?: 'neutral' | 'gut' | 'warn' | 'gefahr' | 'hilfe' | 'messing-voll', icon?: string, label?: string, round?: boolean,
   *   class?: string, children?: import('svelte').Snippet }}
   */
  let { tone = 'neutral', icon, label, round = false, class: className = '', children } = $props();

  const symbol = $derived(icon ?? BADGE_ICONS[tone]);
</script>

{#if round}
  <span data-el="kiste/badge" role="img" aria-label={label} title={label} class={[BADGE_ROUND, BADGE_TONES[tone], className]}>
    <Icon name={symbol} />
  </span>
{:else}
  <span data-el="kiste/badge" class={[BADGE_BASE, BADGE_TONES[tone], className]}>
    <Icon name={symbol} class="text-ki-zustand-icon" />{#if children}{@render children()}{:else}{label}{/if}
  </span>
{/if}
