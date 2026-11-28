<script>
  // kiste/news-article-body - Text einer Meldung: Anriss als Einleitung, Bild eingepasst mit Unterschrift und
  // Herkunft, Absätze als Lesetext mit höchstens 68 Zeichen.
  import { Prose, Lead, Figure } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { imageOf } from '../stories.js';

  /** @type {{ story: any }} */
  let { story } = $props();
  const image = $derived(imageOf(story.id));
</script>

<div data-el="kiste/news-article-body" class="grid min-w-0 gap-5">
  <Lead>{story.teaser}</Lead>
  {#if image}
    <Figure caption="Symbolbild zur Meldung" credit="Bildsammlung">
      {#snippet cover()}<Bild bild={image} eager alt={image.alt} />{/snippet}
    </Figure>
  {/if}
  <Prose as="article">
    {#each story.body as text, i (i)}<p>{text}</p>{/each}
  </Prose>
</div>
