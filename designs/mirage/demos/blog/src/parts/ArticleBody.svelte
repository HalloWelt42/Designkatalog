<script>
  // Langtext eines Beitrags aus Blöcken: Absatz (der erste als Einleitung), Zwischenüberschrift mit Sprungmarke,
  // Zitat, Liste und Codeblock. Gesetzt in der Prosa der Bibliothek.
  import { Prose, HeadingAnchor, CodeBlock } from '@designkatalog/mirage';
  import { headingId } from '../posts.js';

  /** @type {{ blocks: Array<{ type: string, text?: string, items?: string[], lang?: any }>, element?: HTMLElement }} */
  let { blocks, element = $bindable() } = $props();
</script>

<div data-el="mirage/blog-article-body" bind:this={element}>
  <Prose class="[&_blockquote_p]:before:content-none [&_blockquote_p]:after:content-none prose-lead:text-gray-700 dark:prose-lead:text-zinc-300 dark:prose-blockquote:border-gray-700 dark:prose-li:marker:text-gray-600">
    {#each blocks as block, i (i)}
      {#if block.type === 'p'}
        <p class={i === 0 ? 'lead' : undefined}>{block.text}</p>
      {:else if block.type === 'h2'}
        {@const id = headingId(block.text ?? '')}
        <h2 {id} class="scroll-mt-24">{block.text}<HeadingAnchor href="#{id}" label="Link zum Abschnitt {block.text}" /></h2>
      {:else if block.type === 'quote'}
        <blockquote><p>{block.text}</p></blockquote>
      {:else if block.type === 'list'}
        <ul>
          {#each block.items ?? [] as item (item)}<li>{item}</li>{/each}
        </ul>
      {:else if block.type === 'code'}
        <CodeBlock code={block.text ?? ''} lang={block.lang ?? 'text'} label="Codebeispiel ({block.lang ?? 'Text'})" />
      {/if}
    {/each}
  </Prose>
</div>
