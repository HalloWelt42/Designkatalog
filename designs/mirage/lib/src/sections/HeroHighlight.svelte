<script>
  // mirage/hero-highlight - Hervorhebungspille im Startseiten-Titel (Vorgabe D3): steht im Satz, bricht mit
  // um, Verlauf hell #AADEE9 zu #BDE7F0 mit Schrift #589baa, dunkel cyan-950 zu cyan-800 mit cyan-400.
  /** @type {{ children: import('svelte').Snippet }} */
  let { children } = $props();
</script>

<span
  data-el="mirage/hero-highlight"
  class="rounded-2xl bg-gradient-to-tl from-[#AADEE9] to-[#BDE7F0] px-2.5 py-1 text-[#589baa] dark:from-cyan-950 dark:to-cyan-800 dark:text-cyan-400"
>
  {@render children()}
</span>
