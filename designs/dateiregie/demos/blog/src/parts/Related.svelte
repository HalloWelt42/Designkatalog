<script>
  // dateiregie/blog-related - Weiterlesen: drei gleich hohe Karten mit Titelbild, Datum und Lesezeit am Ende des Beitrags.
  import { Section } from '@designkatalog/dateiregie';
  import { relatedTo } from '../posts.js';
  import PostCards from './PostCards.svelte';

  /** @type {{ post: import('../posts.js').Post, phone?: boolean }} */
  let { post, phone = false } = $props();
</script>

<div data-el="dateiregie/blog-related" id="weiterlesen" class="scroll-mt-16">
  <Section title="Weiterlesen" icon="book-open">
    <PostCards items={relatedTo(post)} {phone} eager={0} />
  </Section>
</div>
