<script>
  // kiste/blog-author - Verfasserkarte: Nutzerbild, Name und Aufgabe, Ort, kurze Vorstellung und der Verweis auf alle
  // Beiträge mit ihrer Zahl. Fläche h-full, damit Karten einer Reihe gleich hoch sind.
  import { Panel, MediaObject, Avatar, Link } from '@designkatalog/kiste';
  import { href } from '../lib/router.svelte.js';
  import { postsBy } from '../posts.js';

  /** @type {{ author: any, title?: string, big?: boolean }} */
  let { author, title, big = false } = $props();
  const count = $derived(postsBy(author.id).length);
</script>

<div data-el="kiste/blog-author" class="h-full min-w-0">
  <Panel {title}>
    <MediaObject title={author.name} sub="{author.role} · {author.city}">
      {#snippet media()}<Avatar name={author.name} size={big ? 'lg' : 'md'} />{/snippet}
    </MediaObject>
    <p class="m-0 text-ki-klein text-ki-tinte-weich">{author.bio}</p>
    {#snippet footer()}
      <Link href={href({ seite: 'verfasser', id: author.id })} iconRight="chevron-right">{count} {count === 1 ? 'Beitrag' : 'Beiträge'}</Link>
    {/snippet}
  </Panel>
</div>
