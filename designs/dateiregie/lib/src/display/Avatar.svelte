<script>
  // dateiregie/avatar - Avatar (Abschnitt 4, ergänzt): Quadrat mit festen Maßen 28, 36 oder 44 px, Ecke 4 px, Grund
  // weicher Akzent, Initialen in Chakra Petch 600 im Akzent; statt Initialen ein Symbol (Gerät, Ordner). Töne akzent,
  // neutral, ordner, info. status setzt eine Leuchte unten rechts. Nie volle Breite; label benennt es für Vorleser.
  import Icon from '../foundations/Icon.svelte';
  import StatusLight from './StatusLight.svelte';
  import { AVATAR_SIZES, AVATAR_TONES } from './classes.js';

  /**
   * @type {{ initials?: string, icon?: string, iconVariant?: 'solid' | 'regular', label: string,
   *   size?: 'sm' | 'md' | 'lg', tone?: 'akzent' | 'neutral' | 'ordner' | 'info',
   *   status?: 'gut' | 'warn' | 'fehler' | 'info' | 'aus', class?: string }}
   */
  let { initials, icon, iconVariant = 'solid', label, size = 'md', tone = 'akzent', status, class: className = '' } = $props();

  const text = $derived((initials ?? '').slice(0, 2).toUpperCase());
</script>

<span data-el="dateiregie/avatar" role="img" aria-label={label} title={label} class={['relative inline-grid shrink-0 place-items-center rounded-dr-r2 select-none', AVATAR_SIZES[size], AVATAR_TONES[tone], className]}>
  {#if icon}<Icon name={icon} variant={iconVariant} />{:else}<span class="dr-zahl font-semibold leading-none" aria-hidden="true">{text}</span>{/if}
  {#if status}<span class="absolute -right-0.5 -bottom-0.5 grid place-items-center rounded-full bg-dr-flaeche p-[2px]"><StatusLight tone={status} /></span>{/if}
</span>
