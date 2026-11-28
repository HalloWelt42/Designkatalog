<script>
  // atelier/reason - Grund einer Sperre als Kurzinfo (F3, G4): gesperrte Bedienelemente nennen sichtbar, warum sie
  // nicht gehen ("Erst eine Auswahl ziehen"). Erscheint nach 400 ms Überfahren oder sofort beim Tastaturfokus des
  // Auslösers, unter ihm, ohne Bewegung; rückt in den sichtbaren Bereich, wenn es über einen Rand ragt.
  // Der Auslöser trägt TIP_ANCHOR und aria-describedby={id}; Vorleser hören den Grund als Beschreibung.
  // shown zeigt den Grund dauerhaft (etwa in einer Erklärung oder einem Muster).
  import { TIP, TIP_PLACE, TIP_REVEAL } from './classes.js';
  import { keepInViewport } from './viewport.js';

  /** @type {{ id: string, text: string, shown?: boolean, align?: 'start' | 'end', class?: string }} */
  let { id, text, shown = false, align = 'start', class: className = '' } = $props();
</script>

<span {id} data-el="atelier/reason" aria-hidden="true" use:keepInViewport class={[TIP, TIP_PLACE[align], shown ? 'visible' : TIP_REVEAL, className]}>
  {text}
</span>
