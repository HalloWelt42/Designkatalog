<script>
  // dateiregie/news-article-body - Text der Meldung in der Prosa des Designs: Zwischentitel, Zitate, Listen.
  import { Prose, Blockquote } from '@designkatalog/dateiregie';
  import { bodyOf, anchorOf, authorOf } from '../stories.js';

  /** @type {{ story: import('../stories.js').Story }} */
  let { story } = $props();
</script>

<div data-el="dateiregie/news-article-body">
  <Prose>
    {#each bodyOf(story) as block, i (i)}
      {#if block.type === 'h2'}
        <h2 id={anchorOf(block.text ?? '')}>{block.text}</h2>
      {:else if block.type === 'p'}
        <p>{block.text}</p>
      {:else if block.type === 'list'}
        <ul>{#each block.items ?? [] as item (item)}<li>{item}</li>{/each}</ul>
      {:else if block.type === 'quote'}
        <figure class="m-0"><Blockquote source="Aus dem Gespräch mit {authorOf(story)?.name}">{block.text}</Blockquote></figure>
      {/if}
    {/each}
  </Prose>
</div>
