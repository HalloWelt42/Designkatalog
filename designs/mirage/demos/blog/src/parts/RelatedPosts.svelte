<script>
  // Weitere Beiträge am Ende des Artikels: drei Blog-Karten mit gemeinsamen Schlagworten zuerst.
  import { Heading } from '@designkatalog/mirage';
  import PostGrid from './PostGrid.svelte';

  /** @type {{ posts: any[] }} */
  let { posts } = $props();
</script>

<section data-el="mirage/blog-related-posts" aria-labelledby="weitere-titel">
  <Heading role="section-sub" id="weitere-titel">Weiterlesen</Heading>
  <div class="mt-8"><PostGrid {posts} columns={3} /></div>
</section>
