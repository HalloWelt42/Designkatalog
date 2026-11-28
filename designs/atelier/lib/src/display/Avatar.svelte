<script>
  // atelier/avatar - Avatar (E1 .konto .bild im Maß der Werkbank): Quadrat mit Ecke 3 px in festen Maßen sm 16, md 22,
  // lg 32 px (mal Schriftfaktor), nie volle Breite. Ohne Bild die Anfangsbuchstaben 600 auf 14 % Akzent (Ton akzent),
  // neutral auf --at-flaeche-2 oder in Flieder (Konto der Leitstelle). Ein Bild kommt über das Snippet bild und füllt das
  // Quadrat. status setzt eine Zustandslampe unten rechts (mit Namen für Vorleser).
  import StatusDot from './StatusDot.svelte';
  import { TONE_SOFT } from '../foundations/classes.js';
  import { AVATAR_SIZES } from './classes.js';

  /**
   * @type {{ name: string, size?: 'sm' | 'md' | 'lg', tone?: 'akzent' | 'neutral' | 'flieder',
   *   status?: 'gut' | 'flieder' | 'warn' | 'gefahr' | 'aus', statusLabel?: string, class?: string, bild?: import('svelte').Snippet }}
   */
  let { name, size = 'md', tone = 'akzent', status, statusLabel, class: className = '', bild } = $props();

  const initials = $derived(
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, size === 'sm' ? 1 : 2)
      .map((w) => w[0].toUpperCase())
      .join(''),
  );
</script>

<span data-el="atelier/avatar" class={['relative inline-grid shrink-0', AVATAR_SIZES[size], className]} role="img" aria-label={name} title={name}>
  <span class={['grid size-full place-items-center overflow-hidden rounded-at-r2 leading-none font-semibold', !bild && TONE_SOFT[tone]]} aria-hidden="true">
    {#if bild}{@render bild()}{:else}{initials}{/if}
  </span>
  {#if status}
    <span class="absolute -right-at-l2 -bottom-at-l2 grid place-items-center rounded-full bg-at-flaeche p-px">
      <StatusDot tone={status} label={statusLabel} />
    </span>
  {/if}
</span>
