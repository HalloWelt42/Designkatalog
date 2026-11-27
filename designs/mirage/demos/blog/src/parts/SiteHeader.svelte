<script>
  // Kopfleiste des Blogs: Marke, ab lg Rubriken als Pillen, darunter alles im Menü-Glasblatt
  // (alle Schlagworte als große Links, Darstellung Hell, System, Dunkel).
  import { Navbar, NavPill, MobileMenu, ThemeSwitch } from '@designkatalog/mirage';
  import { prefs, setTheme } from '@designkatalog/demo-kit';
  import Brand from './Brand.svelte';
  import { route, href } from '../lib/router.svelte.js';
  import { tagCounts } from '../posts.js';

  const NAV_TAGS = ['Gestaltung', 'Farbe', 'Schrift', 'Technik'];

  let menuOpen = $state(false);

  const onStart = $derived(route.page === 'start');
  const activeTag = $derived(onStart ? (route.query.schlagwort ?? '') : null);
  const links = $derived([
    { label: 'Beiträge', href: href(), active: onStart && !activeTag, icon: 'newspaper' },
    ...tagCounts.map(({ tag }) => ({ label: tag, href: href({ schlagwort: tag }), active: activeTag === tag, icon: 'hashtag' })),
  ]);
</script>

<Navbar bind:menuOpen label="Blognavigation">
  {#snippet brand()}<Brand />{/snippet}
  {#snippet end()}
    <NavPill desktopOnly href={href()} active={onStart && !activeTag}>Alle Beiträge</NavPill>
    {#each NAV_TAGS as tag (tag)}
      <NavPill desktopOnly href={href({ schlagwort: tag })} active={activeTag === tag}>{tag}</NavPill>
    {/each}
  {/snippet}
  {#snippet menu()}
    <MobileMenu {links} label="Blogmenü">
      {#snippet tools()}
        <span class="text-sm text-gray-600 dark:text-zinc-400">Darstellung</span>
        <ThemeSwitch value={prefs.theme} onchange={setTheme} />
      {/snippet}
    </MobileMenu>
  {/snippet}
</Navbar>
