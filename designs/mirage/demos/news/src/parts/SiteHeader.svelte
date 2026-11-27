<script>
  // Kopfleiste: Marke mit Datum, ab lg die Ressorts als Pillen; darunter im Menü-Glasblatt Titelseite,
  // alle Ressorts als große Links und die Darstellung (Hell, System, Dunkel).
  import { Navbar, NavPill, MobileMenu, ThemeSwitch } from '@designkatalog/mirage';
  import { prefs, setTheme } from '@designkatalog/demo-kit';
  import Brand from './Brand.svelte';
  import { route, href } from '../lib/router.svelte.js';
  import { sections, sectionInfo } from '../stories.js';

  let menuOpen = $state(false);

  const current = $derived(route.page === 'ressort' ? route.id : route.page === 'start' ? '' : null);
  const links = $derived([
    { label: 'Titelseite', href: href(), active: current === '', icon: 'house' },
    ...sections.map((name) => ({ label: name, href: href({ seite: 'ressort', id: name }), active: current === name, icon: sectionInfo[name]?.icon })),
  ]);
</script>

<Navbar bind:menuOpen label="Hauptnavigation">
  {#snippet brand()}<Brand />{/snippet}
  {#snippet end()}
    {#each sections as name (name)}
      <NavPill desktopOnly href={href({ seite: 'ressort', id: name })} active={current === name}>{name}</NavPill>
    {/each}
  {/snippet}
  {#snippet menu()}
    <MobileMenu {links} label="Ressorts">
      {#snippet tools()}
        <span class="text-sm text-gray-600 dark:text-zinc-400">Darstellung</span>
        <ThemeSwitch value={prefs.theme} onchange={setTheme} />
      {/snippet}
    </MobileMenu>
  {/snippet}
</Navbar>
