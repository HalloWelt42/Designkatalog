<script>
  // dateiregie/blog-article-body - Langtext des Beitrags in der Prosa des Designs: Zwischentitel als Sprungmarken,
  // Zitate und Code als eigene Blöcke, Merklisten mit Punkten.
  import { Prose, Blockquote, CodeBlock } from '@designkatalog/dateiregie';
  import { anchorOf } from '../posts.js';

  /** @type {{ post: import('../posts.js').Post }} */
  let { post } = $props();
</script>

<div data-el="dateiregie/blog-article-body">
  <Prose>
    {#each post.body as block, i (i)}
      {#if block.type === 'h2'}
        <h2 id={anchorOf(block.text ?? '')} class="scroll-mt-16">{block.text}</h2>
      {:else if block.type === 'p'}
        <p>{block.text}</p>
      {:else if block.type === 'list'}
        <ul>{#each block.items ?? [] as item (item)}<li>{item}</li>{/each}</ul>
      {:else if block.type === 'quote'}
        <figure class="m-0"><Blockquote source={post.title}>{block.text}</Blockquote></figure>
      {:else if block.type === 'code'}
        <figure class="m-0"><CodeBlock code={block.text ?? ''} label={block.lang === 'css' ? 'Beispiel in CSS' : 'Beispiel'} copy /></figure>
      {/if}
    {/each}
  </Prose>
</div>
