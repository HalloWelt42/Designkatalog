<script>
  // dateiregie/news-nav - Inhalt der Seitenleiste: Ausgabe (Titelseite, Liveticker mit neuen Einträgen, Gemerkt),
  // Ressorts mit Symbol in der Kategoriefarbe und Zahl der Meldungen von heute, dazu der Lesestand als Schrittfolge:
  // Aufmacher gelesen, Meldungen gelesen, Liveticker gesehen. size lg für Tippflächen 44 px.
  import { SidebarSection, NavItem, Stepper } from '@designkatalog/dateiregie';
  import { sections, sectionInfoOf, todayIn, lead, today } from '../stories.js';
  import { reading, unseen } from '../lib/state.svelte.js';
  import { route, href, navigate } from '../lib/router.svelte.js';

  /** @type {{ size?: 'md' | 'lg', onnavigate?: () => void, sections?: ('ausgabe' | 'ressorts' | 'lesestand')[] }} */
  let { size = 'md', onnavigate, sections: parts = ['ausgabe', 'ressorts', 'lesestand'] } = $props();

  const ICON = '[&>i:first-child]:text-(--dr-f)';
  const readToday = $derived(today.filter((s) => reading.read.includes(s.id)).length);
  const fresh = $derived(unseen());

  const steps = $derived([
    { id: 'aufmacher', label: 'Aufmacher', state: reading.read.includes(lead.id) ? 'gelesen' : 'noch offen', light: /** @type {const} */ (reading.read.includes(lead.id) ? 'gut' : 'aus') },
    {
      id: 'meldungen',
      label: 'Meldungen',
      state: `${readToday} von ${today.length} gelesen`,
      light: /** @type {const} */ (readToday === today.length ? 'gut' : readToday ? 'info' : 'aus'),
    },
    { id: 'live', label: 'Liveticker', state: fresh ? `${fresh} neue Einträge` : 'alles gesehen', light: /** @type {const} */ (fresh ? 'warn' : 'gut') },
  ]);
  const current = $derived(route.page === 'live' ? 'live' : route.page === 'artikel' && route.id === lead.id ? 'aufmacher' : 'meldungen');

  /** @param {string} id */
  function go(id) {
    if (id === 'aufmacher') navigate(href({ seite: 'artikel', id: lead.id }));
    else if (id === 'live') navigate(href({ seite: 'live' }));
    else navigate(href());
    onnavigate?.();
  }
</script>

<div data-el="dateiregie/news-nav" class="contents">
  {#if parts.includes('ausgabe')}
    <SidebarSection label="Ausgabe">
      <nav aria-label="Ausgabe" class="grid gap-0.5">
        <NavItem {size} label="Titelseite" icon="newspaper" href={href()} current={route.page === 'start'} onclick={onnavigate} />
        <NavItem {size} label="Liveticker" icon="tower-broadcast" count={fresh || undefined} href={href({ seite: 'live' })} current={route.page === 'live'} onclick={onnavigate} />
        <NavItem {size} label="Gemerkt" icon="bookmark" iconVariant="regular" count={reading.saved.length} href={href({ seite: 'gemerkt' })} current={route.page === 'gemerkt'} onclick={onnavigate} />
      </nav>
    </SidebarSection>
  {/if}
  {#if parts.includes('ressorts')}
    <SidebarSection label="Ressorts">
      <nav aria-label="Ressorts" class="grid gap-0.5">
        {#each sections as name (name)}
          {@const info = sectionInfoOf(name)}
          <NavItem
            {size}
            label={name}
            icon={info.icon}
            data-art={info.art}
            class={ICON}
            count={todayIn(name).length}
            href={href({ seite: 'ressort', id: name })}
            current={route.page === 'ressort' && route.id === name}
            onclick={onnavigate}
          />
        {/each}
      </nav>
    </SidebarSection>
  {/if}
  {#if parts.includes('lesestand')}
    <SidebarSection label="Lesestand">
      <Stepper {steps} {current} label="Lesestand der Ausgabe" onselect={go} />
    </SidebarSection>
  {/if}
</div>
