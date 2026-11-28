<script>
  // Ansehen: Pfad, Abspieler, Titelzeile mit Art und Angaben, Kapitel (ohne Seitenleiste in der Fläche), rechts
  // (Rechner) Als Nächstes (am Telefon als Karten), darunter weitere ähnliche Titel. Öffnen lädt den Titel in den Abspieler.
  import { Breadcrumb, TitleRow, Panel, DescriptionList, ToggleButton, IconLink, Section } from '@designkatalog/dateiregie';
  import { siteTitle, similarTo, durationOf, clock, chaptersOf } from '../library.js';
  import { player, list, load, toggleSaved, toasts, progressOf } from '../lib/state.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import Player from '../parts/Player.svelte';
  import Chapters from '../parts/Chapters.svelte';
  import UpNext from '../parts/UpNext.svelte';
  import VideoCards from '../parts/VideoCards.svelte';
  import KindBadge from '../parts/KindBadge.svelte';

  /** @type {{ title: import('../library.js').Title, layout: 'phone' | 'tablet' | 'desktop' }} */
  let { title, layout } = $props();
  const phone = $derived(layout === 'phone');
  const isSaved = $derived(list.saved.includes(title.id));
  const similar = $derived(similarTo(title, 7));
  const upNext = $derived(similar.slice(0, 3));
  const more = $derived(similar.slice(3));

  $effect(() => load(title.id));
</script>

<div class="grid grid-cols-[minmax(0,1fr)] gap-3">
  {#if phone}
    <IconLink href={href()} iconStart="arrow-left">Mediathek</IconLink>
  {:else}
    <Breadcrumb
      label="Pfad zum Titel"
      items={[
        { id: 'start', label: siteTitle, href: href(), icon: 'film' },
        { id: 'art', label: title.kind, href: href({ art: title.kind }) },
        { id: 'titel', label: title.title },
      ]}
    />
  {/if}

  <div class={['grid items-start gap-3', layout === 'desktop' && 'grid-cols-[minmax(0,1fr)_22rem]']}>
    <div class="grid min-w-0 gap-3">
      <Player {title} {phone} />
      <div class="flex flex-wrap items-center gap-x-3 gap-y-2">
        <TitleRow title={title.title} />
        <KindBadge kind={title.kind} />
        <ToggleButton size={phone ? 'lg' : 'md'} icon="bookmark" class="ml-auto" pressed={isSaved} onchange={() => toasts.push(toggleSaved(title.id) ? 'Auf die Merkliste gesetzt.' : 'Von der Merkliste genommen.')}>
          {isSaved ? 'Gemerkt' : 'Merken'}
        </ToggleButton>
      </div>
      <div class={['grid items-start gap-3', layout !== 'phone' && 'grid-cols-2']}>
        <Panel title="Über den Titel" icon="circle-info">
          <p class="text-dr-klein leading-normal">{title.text}</p>
          <DescriptionList
            items={[
              { term: 'Länge', value: clock(durationOf(title)), kind: 'zahl' },
              { term: 'Jahr', value: String(title.year), kind: 'zahl' },
              { term: 'Gesehen', value: `${progressOf(title.id)} %`, kind: 'zahl' },
              { term: 'Kapitel', value: String(chaptersOf(title).length), kind: 'zahl' },
              { term: 'Untertitel', value: player.subtitles ? 'Deutsch' : 'aus' },
            ]}
          />
        </Panel>
        {#if layout === 'desktop'}
          <Panel title="Tastatur" icon="keyboard">
            <p class="dr-klein">Mit dem Fokus im Abspieler: Leertaste spielt und hält an, die Pfeile links und rechts springen um 10 Sekunden.</p>
          </Panel>
        {:else}
          <Chapters {title} />
        {/if}
      </div>
    </div>
    {#if phone}
      <Section title="Als Nächstes" icon="forward-step"><VideoCards items={upNext} {phone} /></Section>
    {:else}
      <div class={layout === 'desktop' ? 'sticky top-[calc(var(--dr-h3)+0.75rem)]' : ''}>
        <UpNext items={upNext} {phone} />
      </div>
    {/if}
  </div>

  <Section title="Ähnliche Titel" icon="film">
    <VideoCards items={more} {phone} />
  </Section>
</div>
