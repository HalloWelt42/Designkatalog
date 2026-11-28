<script>
  // dateiregie/video-nav - Inhalt der Seitenleiste: Mediathek (Start, Weiterschauen, Merkliste mit Anzahl), Arten
  // mit Symbol in der Kategoriefarbe und beim Ansehen die Kapitel als Schrittfolge: gesehene Kapitel gut, das
  // laufende als Hinweis; ein Klick springt an den Anfang des Kapitels.
  import { SidebarSection, NavItem, Stepper } from '@designkatalog/dateiregie';
  import { titles, kinds, styleOf, continueIds, chaptersOf, clock, titleById } from '../library.js';
  import { list, player, positionOf, seek } from '../lib/state.svelte.js';
  import { route, href } from '../lib/router.svelte.js';

  /** @type {{ size?: 'md' | 'lg', watching?: boolean, onnavigate?: () => void, sections?: ('mediathek' | 'arten' | 'kapitel')[] }} */
  let { size = 'md', watching = false, onnavigate, sections = ['mediathek', 'arten', 'kapitel'] } = $props();

  const ICON = '[&>i:first-child]:text-(--dr-f)';
  const current = $derived(titleById(player.id));
  const chapters = $derived(current ? chaptersOf(current) : []);
  const pos = $derived(positionOf(player.id));
  const active = $derived(chapters.findLastIndex((c) => c.at <= pos));
  const steps = $derived(
    chapters.map((c, i) => ({
      id: String(c.at),
      label: c.title,
      state: i < active ? 'gesehen' : i === active ? (player.playing ? 'läuft' : 'angehalten') : `ab ${clock(c.at)}`,
      light: /** @type {const} */ (i < active ? 'gut' : i === active ? 'info' : 'aus'),
    })),
  );
</script>

<div data-el="dateiregie/video-nav" class="contents">
  {#if watching && sections.includes('kapitel')}
    <SidebarSection label="Kapitel">
      <Stepper {steps} current={steps[active]?.id} label="Kapitel von {current?.title}" onselect={(id) => seek(Number(id))} />
    </SidebarSection>
  {/if}
  {#if sections.includes('mediathek')}
    <SidebarSection label="Mediathek">
      <nav aria-label="Mediathek" class="grid gap-0.5">
        <NavItem {size} label="Start" icon="film" count={titles.length} href={href()} current={route.page === 'start' && !route.query.art} onclick={onnavigate} />
        <NavItem {size} label="Weiterschauen" icon="clock-rotate-left" count={continueIds.length} href={href({ seite: 'weiterschauen' })} current={route.page === 'weiterschauen'} onclick={onnavigate} />
        <NavItem {size} label="Merkliste" icon="bookmark" iconVariant="regular" count={list.saved.length} href={href({ seite: 'merkliste' })} current={route.page === 'merkliste'} onclick={onnavigate} />
      </nav>
    </SidebarSection>
  {/if}
  {#if sections.includes('arten')}
    <SidebarSection label="Arten">
      <nav aria-label="Arten" class="grid gap-0.5">
        {#each kinds as kind (kind)}
          {@const style = styleOf(kind)}
          <NavItem
            {size}
            label={kind}
            icon={style.icon}
            data-art={style.art}
            class={ICON}
            count={titles.filter((t) => t.kind === kind).length}
            href={href({ art: kind })}
            current={route.page === 'start' && route.query.art === kind}
            onclick={onnavigate}
          />
        {/each}
      </nav>
    </SidebarSection>
  {/if}
</div>
