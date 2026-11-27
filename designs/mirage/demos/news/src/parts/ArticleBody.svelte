<script>
  // Text einer Meldung aus Blöcken (Absatz, Zwischentitel, Zitat, Liste) in der Prosa der Bibliothek.
  // Der erste Absatz ist kräftiger gesetzt.
  import { Prose } from '@designkatalog/mirage';

  /** @type {{ blocks: Array<{ type: string, text?: string, items?: string[] }> }} */
  let { blocks } = $props();
</script>

<div data-el="mirage/news-article-body">
  <Prose class="[&_blockquote_p]:before:content-none [&_blockquote_p]:after:content-none prose-lead:text-gray-800 dark:prose-lead:text-zinc-200 dark:prose-blockquote:border-gray-700 dark:prose-li:marker:text-gray-600">
    {#each blocks as block, i (i)}
      {#if block.type === 'p'}
        <p class={i === 0 ? 'lead' : undefined}>{block.text}</p>
      {:else if block.type === 'h2'}
        <h2>{block.text}</h2>
      {:else if block.type === 'quote'}
        <blockquote><p>{block.text}</p></blockquote>
      {:else if block.type === 'list'}
        <ul>
          {#each block.items ?? [] as item (item)}<li>{item}</li>{/each}
        </ul>
      {/if}
    {/each}
  </Prose>
</div>
