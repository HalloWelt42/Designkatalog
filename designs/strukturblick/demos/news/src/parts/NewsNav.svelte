<script>
  // Navigation des Tagesblicks: Ausgabe (Titelseite, Liveticker mit Lampe, Merkliste) und die Ressorts mit Symbol
  // und Zahl der Meldungen in Mono. Steht am Rechner in der Seitenleiste und am Tablet in der Schublade.
  import { SidebarSection, SidebarItem, IconButton } from '@designkatalog/strukturblick';
  import { route, href } from '../lib/router.svelte.js';
  import { saved, ticker } from '../lib/state.svelte.js';
  import { sections, sectionInfoOf, inSection, today } from '../stories.js';

  /** @type {{ onnavigate?: () => void }} */
  let { onnavigate } = $props();
</script>

<div data-el="strukturblick/news-nav" class="contents">
  <SidebarSection title="Ausgabe">
    <SidebarItem label="Titelseite" icon="newspaper" href={href()} active={route.page === 'start'} count={today.length + 1} countLabel="Meldungen heute" onclick={onnavigate} />
    <SidebarItem
      label="Liveticker"
      icon="tower-broadcast"
      href={href({ seite: 'live' })}
      active={route.page === 'live'}
      dot={ticker.running ? 'warn' : 'idle'}
      dotLabel={ticker.running ? 'läuft' : 'angehalten'}
      onclick={onnavigate}
    />
    <SidebarItem label="Merkliste" icon="bookmark" href={href({ seite: 'gemerkt' })} active={route.page === 'gemerkt'} count={saved.ids.length} onclick={onnavigate} />
  </SidebarSection>
  <SidebarSection title="Ressorts">
    {#snippet action()}
      <IconButton icon="list" label="Alle Ressorts" variant="quiet" size="xs" href={href({ seite: 'ressorts' })} onclick={onnavigate} />
    {/snippet}
    {#each sections as name (name)}
      <SidebarItem
        label={name}
        icon={sectionInfoOf(name).icon}
        href={href({ seite: 'ressort', id: name })}
        active={route.page === 'ressort' && route.id === name}
        count={inSection(name).length}
        onclick={onnavigate}
      />
    {/each}
  </SidebarSection>
</div>
