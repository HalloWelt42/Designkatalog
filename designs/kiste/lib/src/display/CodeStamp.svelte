<script>
  // kiste/code-stamp - Code-Stempel (A1): vier bis sechs Zeichen ohne I, L, O und U, Mono 0,8em 600 in Großbuchstaben,
  // gesperrt 0,15em, links etwas mehr Innenrand. Ersatz 1.15: ohne Messingrand, Verlauf und Lichtkante, flache Fläche
  // --ki-papier-tief mit Messingschrift. large 1,6em (Etikett, Codes groß), printed dunkel auf weißem Etikett in beiden
  // Themen. Größe aus der Umgebung (em), immer einzeilig.
  import { CODE_STAMP, CODE_STAMP_LOOKS, CODE_STAMP_LARGE } from './classes.js';

  /** @type {{ code: string, large?: boolean, printed?: boolean, label?: string, class?: string }} */
  let { code, large = false, printed = false, label, class: className = '' } = $props();
</script>

<span
  data-el="kiste/code-stamp"
  title={label}
  aria-label={label ? `${label} ${code}` : undefined}
  class={[CODE_STAMP, CODE_STAMP_LOOKS[printed ? 'printed' : 'normal'], large && CODE_STAMP_LARGE, className]}
>{code}</span>
