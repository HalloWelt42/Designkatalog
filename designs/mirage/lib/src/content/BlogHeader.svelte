<script>
  // mirage/blog-header - Kopf der Blogliste (Vorgabe I1): mittig, H1 30 / 36 px fett, Lead Blog, darunter Rauten-Trennlinie.
  import RuleDiamond from './RuleDiamond.svelte';

  /** @type {{ title: string, lead?: string, class?: string }} */
  let { title, lead = '', class: className = '' } = $props();
</script>

<div data-el="mirage/blog-header" class={['mx-auto w-full max-w-3xl', className]}>
  <header class="relative z-0 grid grid-cols-1 place-items-center text-center">
    <h1 class="text-3xl font-bold text-pretty sm:text-4xl">{title}</h1>
    {#if lead}
      <p class="mx-auto max-w-2xl pt-4 text-base/relaxed text-pretty text-gray-600 sm:text-lg/relaxed dark:text-gray-400">{lead}</p>
    {/if}
  </header>
  <RuleDiamond class="mt-6" />
</div>
