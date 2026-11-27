<script>
  // mirage/shine-text - Schimmertext des Ankündigungsbands (Vorgabe 2.3): Schrift schwarz (dunkel weiß),
  // ein orangefarbener Glanz läuft in 2 s linear von links nach rechts durch, danach kurze Ruhe.
  // Bei reduzierter Bewegung steht der Glanz still und die Schrift wird einfarbig.
  /** @type {{ as?: string, class?: string, children: import('svelte').Snippet }} */
  let { as = 'span', class: className = '', children } = $props();
</script>

<svelte:element
  this={as}
  data-el="mirage/shine-text"
  class={['text-shine motion-reduce:bg-none motion-reduce:text-black dark:motion-reduce:text-white', className]}
>
  {@render children()}
</svelte:element>
