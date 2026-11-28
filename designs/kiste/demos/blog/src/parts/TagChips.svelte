<script>
  // kiste/blog-tags - Schlagworte eines Beitrags als Pillen im Farbton ihres Themas (nur als Pille, nie als Fläche).
  import { Chip } from '@designkatalog/kiste';
  import { styleOf, chipTone } from '../posts.js';

  /** @type {{ tags: string[], class?: string }} */
  let { tags, class: className = '' } = $props();
</script>

<span data-el="kiste/blog-tags" class={['flex min-w-0 flex-wrap items-center gap-2', className]}>
  {#each tags as tag (tag)}
    <Chip label={tag} icon={styleOf(tag).icon} tone={chipTone(tag)} />
  {/each}
</span>
