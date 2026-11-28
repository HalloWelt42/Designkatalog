<script>
  // Text einer Meldung: Langtext in der Prosa des Designs, Zwischentitel mit Sprungmarke, Zitat in der Mulde
  // und Merklisten. Absätze höchstens 64 Zeichen breit.
  import { Prose, Blockquote, List } from '@designkatalog/strukturblick';
  import { anchorOf } from '../stories.js';

  /** @type {{ blocks: import('../stories.js').Block[] }} */
  let { blocks } = $props();
</script>

<div data-el="strukturblick/news-article-body" class="min-w-0 [overflow-wrap:break-word]">
  <Prose>
    {#each blocks as block, i (i)}
      {#if block.type === 'h2'}
        <h2 id={anchorOf(block.text ?? '')} class="scroll-mt-24">{block.text}</h2>
      {:else if block.type === 'quote'}
        <Blockquote class="my-4">{block.text}</Blockquote>
      {:else if block.type === 'list'}
        <List items={block.items ?? []} class="mb-3" />
      {:else}
        <p>{block.text}</p>
      {/if}
    {/each}
  </Prose>
</div>
