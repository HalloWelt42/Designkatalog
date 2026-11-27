<script>
  // Seitenteil mirage/social-top-bar - Kopfleiste am Telefon: Glasfläche wie die Kopfleiste der Vorlage beim Scrollen,
  // auf dem Start die Bildmarke, sonst der Titel der Ansicht; rechts "Gemerkt".
  import { IconButton } from '@designkatalog/mirage';
  import Brand from './Brand.svelte';
  import { route, href } from '../lib/router.svelte.js';
  import { VIEW_TITLES } from '../lib/nav.svelte.js';
  import { social } from '../lib/social.svelte.js';

  const title = $derived(route.view === 'profil' && route.id && route.id !== social.meId ? 'Profil' : VIEW_TITLES[route.view]);
</script>

<header
  data-el="mirage/social-top-bar"
  class="sticky top-0 z-40 flex h-15 items-center justify-between gap-3 border-b border-b-gray-200/80 bg-white/70 px-4 backdrop-blur-2xl md:hidden dark:border-b-gray-700/70 dark:bg-black/50"
>
  {#if route.view === 'start'}
    <Brand />
  {:else}
    <h1 class="truncate text-lg font-semibold text-gray-900 dark:text-white">{title}</h1>
  {/if}
  <IconButton
    label="Gemerkt"
    icon="bookmark"
    iconVariant={route.view === 'gemerkt' ? 'solid' : 'regular'}
    variant={route.view === 'gemerkt' ? 'soft' : 'ghost'}
    shape="round"
    size="lg"
    href={href('gemerkt')}
  />
</header>
