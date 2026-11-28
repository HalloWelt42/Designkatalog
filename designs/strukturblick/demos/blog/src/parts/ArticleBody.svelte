<script>
  // Artikeltext: Langtext in der Prosa des Designs, Zwischentitel mit Sprungmarke (für das Verzeichnis),
  // Zitat und Code in Mulden, Merklisten. Absätze höchstens 64 Zeichen breit, lange Wörter brechen sauber um.
  import { Prose, Blockquote, CodeBlock, List } from '@designkatalog/strukturblick';
  import { anchorOf } from '../posts.js';

  /** @type {{ blocks: import('../posts.js').Block[] }} */
  let { blocks } = $props();
</script>

<div data-el="strukturblick/blog-article-body" class="min-w-0 [overflow-wrap:break-word]">
  <Prose>
    {#each blocks as block, i (i)}
      {#if block.type === 'h2'}
        <h2 id={anchorOf(block.text)} class="scroll-mt-24">{block.text}</h2>
      {:else if block.type === 'quote'}
        <Blockquote class="my-4">{block.text}</Blockquote>
      {:else if block.type === 'list'}
        <List items={block.items ?? []} class="mb-3" />
      {:else if block.type === 'code'}
        <CodeBlock code={block.text ?? ''} lang={block.lang} size="gross" label="Beispiel" class="my-4" />
      {:else}
        <p>{block.text}</p>
      {/if}
    {/each}
  </Prose>
</div>
