<script>
  // dateiregie/sidebar-section - Abschnitt der Seitenleiste (Vorgabe B3): Etikett (13 px 600, 8 px eingerückt),
  // darunter der Inhalt mit 4 px Abstand. Etikett benennt den Abschnitt auch für Vorleser.
  import { SIDEBAR_SECTION, SIDEBAR_LABEL } from './classes.js';

  /** @type {{ label: string, class?: string, children: import('svelte').Snippet }} */
  let { label, class: className = '', children } = $props();

  const id = $props.id();
</script>

<section data-el="dateiregie/sidebar-section" aria-labelledby={id} class={[SIDEBAR_SECTION, className]}>
  <span {id} class={SIDEBAR_LABEL}>{label}</span>
  {@render children()}
</section>
