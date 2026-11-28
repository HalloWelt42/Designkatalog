<script>
  // atelier/container - Breite eines Fensters oder Dialogs (B13, G3): Befehlssuche 560 px, Dialog 640 px,
  // Einstellungsfenster 760 px, Dateidialog 860 px, voll ohne Höchstbreite; alles mal --at-faktor.
  // Mittig, ohne eigenen Rand; Innenränder bestimmt der Inhalt.
  import { CONTAINER } from './classes.js';

  /** @type {{ size?: 'suche' | 'dialog' | 'einstellungen' | 'datei' | 'voll', as?: string, class?: string, children: import('svelte').Snippet }} */
  let { size = 'dialog', as = 'div', class: className = '', children } = $props();
</script>

<svelte:element this={as} data-el="atelier/container" class={['mx-auto w-full min-w-0', CONTAINER[size], className]}>
  {@render children()}
</svelte:element>
