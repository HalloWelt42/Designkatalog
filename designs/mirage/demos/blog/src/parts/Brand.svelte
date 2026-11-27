<script>
  // Wortmarke des Blogs: Kachel mit Feder im Verlauf von Violett zu Cyan, daneben der Name.
  import { Icon } from '@designkatalog/mirage';
  import { href } from '../lib/router.svelte.js';
  import { blogTitle } from '../posts.js';
</script>

<a
  href={href()}
  data-el="mirage/blog-brand"
  class="flex min-h-11 items-center gap-2.5 rounded-xl font-semibold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70"
  aria-label="{blogTitle}, zur Startseite"
>
  <span class="grid size-8 place-items-center rounded-xl bg-gradient-to-br from-violet-400 to-cyan-400 text-white shadow-lg shadow-violet-500/25 dark:shadow-none" aria-hidden="true">
    <Icon name="feather-pointed" class="text-[0.9rem]" />
  </span>
  <span class="text-lg text-gray-900 dark:text-white">{blogTitle}</span>
</a>
