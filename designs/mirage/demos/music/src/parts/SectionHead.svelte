<script>
  // Kopf eines Abschnitts: Titel links, optional ein Verweis "Alle anzeigen" rechts.
  /** @type {{ title: string, id?: string, href?: string, linkLabel?: string }} */
  let { title, id, href, linkLabel = 'Alle anzeigen' } = $props();
</script>

<div class="flex items-end justify-between gap-4">
  <h2 {id} class="text-xl font-bold text-gray-800 lg:text-2xl dark:text-white">{title}</h2>
  {#if href}
    <a {href} class="shrink-0 rounded-md py-1 text-sm font-medium text-indigo-600 hover:text-indigo-500 focus-visible:outline-2 focus-visible:outline-violet-400/70 dark:text-indigo-400 dark:hover:text-indigo-300">{linkLabel}</a>
  {/if}
</div>
