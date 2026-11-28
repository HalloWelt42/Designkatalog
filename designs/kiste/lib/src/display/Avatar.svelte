<script>
  // kiste/avatar - Nutzerbild (.r-nutzer-bild): Kreis mit Anfangsbuchstabe 600, Grundfarbe Messing, Größen sm 24,
  // md 30 (Seitenleiste), lg 44 (Handy, Stimme). Mit Snippet image ein Bild, eingepasst. status setzt eine Leuchte
  // unten rechts (verbunden, last, getrennt), ohne Rand, mit eigenem Namen für Vorleser.
  import { AVATAR_BASE, AVATAR_SIZES, AVATAR_TONES, LED_BASE, LED_STATES } from './classes.js';

  /**
   * @type {{ name: string, initial?: string, size?: 'sm' | 'md' | 'lg', tone?: 'messing' | 'moos' | 'ochsenblut' | 'tinte' | 'papier',
   *   status?: 'verbunden' | 'last' | 'getrennt', statusLabel?: string, class?: string, image?: import('svelte').Snippet }}
   */
  let { name, initial, size = 'md', tone = 'messing', status, statusLabel, class: className = '', image } = $props();

  const letter = $derived((initial ?? name.trim().charAt(0)).toUpperCase());
  const statusText = { verbunden: 'angemeldet', last: 'beschäftigt', getrennt: 'abwesend' };
</script>

<span data-el="kiste/avatar" class={['relative inline-flex shrink-0', className]}>
  <span role="img" aria-label={name} title={name} class={[AVATAR_BASE, AVATAR_SIZES[size], AVATAR_TONES[tone]]}>
    {#if image}<span class="absolute inset-0 [&_img]:size-full" aria-hidden="true">{@render image()}</span>{:else}<span aria-hidden="true">{letter}</span>{/if}
  </span>
  {#if status}
    <span class={[LED_BASE, LED_STATES[status], 'absolute -right-0.5 -bottom-0.5']} role="img" aria-label={statusLabel ?? statusText[status]}></span>
  {/if}
</span>
