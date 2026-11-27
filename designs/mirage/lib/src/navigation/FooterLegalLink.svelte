<script>
  // mirage/footer-legal-link - rechtlicher Link der Fußleiste (A12): mittelfett, leicht gedämpft; beim
  // Überfahren wächst ein Unterstrich von links, beim Verlassen schrumpft er nach rechts weg (300 ms ease-out).
  import { FOCUS_RING } from '../overlays/classes.js';

  /** @type {{ href?: string, children: import('svelte').Snippet }} */
  let { href = '#', children } = $props();
</script>

<a
  data-el="mirage/footer-legal-link"
  {href}
  class={['group relative rounded font-medium text-black/80 transition duration-200 hover:text-black dark:text-white/80 dark:hover:text-white', FOCUS_RING]}
>
  {@render children()}
  <span
    class="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-current transition duration-300 ease-out will-change-transform group-hover:origin-left group-hover:scale-x-100"
    aria-hidden="true"
  ></span>
</a>
