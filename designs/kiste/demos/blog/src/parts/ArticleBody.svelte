<script>
  // kiste/blog-article-body - Artikeltext als Lesetext (höchstens 68 Zeichen breit): Absätze, Zwischentitel mit
  // Sprungmarke, Zitat, Liste und Codeblock mit Kopieren. Nach dem ersten Absatz steht das Titelbild eingepasst mit
  // Unterschrift; ein Druck darauf öffnet den Bildbetrachter.
  import { Prose, Blockquote, CodeBlock, List, Figure } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { imageOf, captionOf, anchorOf } from '../posts.js';

  /** @type {{ post: any, onimage?: () => void }} */
  let { post, onimage } = $props();
  const image = $derived(imageOf(post.id));
</script>

<div data-el="kiste/blog-article-body" class="grid min-w-0 gap-5">
  <Prose as="article">
    {#each post.body as block, i (i)}
      {#if block.type === 'h2'}
        <h2 id={anchorOf(block.text)} class="scroll-mt-4">{block.text}</h2>
      {:else if block.type === 'quote'}
        <Blockquote>{block.text}</Blockquote>
      {:else if block.type === 'list'}
        <List items={block.items} />
      {:else if block.type === 'code'}
        <CodeBlock code={block.text} title="CSS" copy />
      {:else}
        <p>{block.text}</p>
      {/if}
      {#if i === 0 && image}
        <button type="button" class="ki-taste ki-fokus block w-full cursor-zoom-in rounded-ki-2 p-0 text-start" aria-label="Bild groß ansehen: {captionOf(post.id)}" onclick={onimage}>
          <Figure caption={captionOf(post.id)} credit="Bildsammlung">
            {#snippet cover()}<Bild bild={image} eager alt={image.alt} />{/snippet}
          </Figure>
        </button>
      {/if}
    {/each}
  </Prose>
</div>
