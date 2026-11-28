<script>
  // kiste/appearance - Erscheinungsbild eines Eintrags (A2): Quadrat mit Seitenlänge --ki-z-mass (Telefon 44, Tablet 40,
  // Rechner 34), Symbol 42 % davon. Drei Arten: Bild (Snippet image, eingepasst auf --ki-papier-tief), Symbol aus
  // Font Awesome solid, nichts (leeres Feld). Farbton keiner (Papier, Rand --ki-papier-linie, Symbol leise) oder einer
  // von vier festen (messing, moos, ochsenblut, tinte) als volle Fläche ohne farbigen Rand (1.15). size kompakt (24,
  // kompakte Zeile) oder gross (64, Vorschau). dim für eine Zeile "leer" (55 %). selected zeigt die Mehrfachwahl:
  // fa-check auf Tinte (B10), auf einer Tintenfläche (onInk, gewählte Zeile) umgekehrt Tinte auf Papier.
  // Mit label ein Bild mit Namen, sonst schmückend.
  import Icon from '../foundations/Icon.svelte';
  import { APPEARANCE_BASE, APPEARANCE_SIZES, APPEARANCE_TONES, APPEARANCE_IMAGE, APPEARANCE_ON_INK } from './classes.js';

  /**
   * @type {{ icon?: string, tone?: 'keiner' | 'messing' | 'moos' | 'ochsenblut' | 'tinte', size?: 'auto' | 'kompakt' | 'gross',
   *   dim?: boolean, selected?: boolean, onInk?: boolean, label?: string, class?: string, image?: import('svelte').Snippet }}
   */
  let { icon, tone = 'keiner', size = 'auto', dim = false, selected = false, onInk = false, label, class: className = '', image } = $props();

  const look = $derived(selected ? (onInk ? APPEARANCE_ON_INK : APPEARANCE_TONES.tinte) : image ? APPEARANCE_IMAGE : APPEARANCE_TONES[tone]);
</script>

<span
  data-el="kiste/appearance"
  role={label ? 'img' : undefined}
  aria-label={label}
  aria-hidden={label ? undefined : 'true'}
  class={[APPEARANCE_BASE, APPEARANCE_SIZES[size], look, dim && 'opacity-55', className]}
>
  {#if selected}
    <Icon name="check" />
  {:else if image}
    <span class="absolute inset-0 grid place-items-center [&_img]:size-full">{@render image()}</span>
  {:else if icon}
    <Icon name={icon} />
  {/if}
</span>
