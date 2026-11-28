<script>
  // kiste/eyebrow - Überzeile (Abschnitt 4): Mono winzig in Großbuchstaben, gesperrt 0,12em (wie Abschnittszahl und
  // Flächentitel), leise; messing für die Nummer einer Galerie-Karte (Messingschrift 600). number setzt eine Zahl in
  // Tabellenziffern davor ("03 · Haltbarkeit").
  import { EYEBROW_TONES } from './classes.js';

  /** @type {{ tone?: 'leise' | 'messing', number?: string, as?: string, class?: string, children: import('svelte').Snippet }} */
  let { tone = 'leise', number, as = 'p', class: className = '', children } = $props();
</script>

<svelte:element this={as} data-el="kiste/eyebrow" class={['m-0 ki-etikett', EYEBROW_TONES[tone], className]}>
  {#if number}<span class="ki-zahl text-ki-messing-schrift font-semibold">{number}</span><span class="mx-[0.5em]" aria-hidden="true">·</span>{/if}{@render children()}
</svelte:element>
