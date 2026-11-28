<script>
  // Meldung: Pfad, Titelzeile, Angaben mit Merken, Titelbild und Text in einer Tafel, rechts (Rechner) Meistgelesen
  // und Mehr aus dem Ressort, darunter weitere Meldungen. Öffnen setzt die Meldung auf gelesen.
  import { Breadcrumb, TitleRow, Panel, AspectRatio, Avatar, ToggleButton, IconLink, Section, StateBadge, ListGroup } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { initials } from '@designkatalog/demo-content';
  import { paperTitle, imageOf, authorOf, relatedTo } from '../stories.js';
  import { reading, markRead, toggleSaved, toasts } from '../lib/state.svelte.js';
  import { href, navigate } from '../lib/router.svelte.js';
  import SectionBadge from '../parts/SectionBadge.svelte';
  import ArticleBody from '../parts/ArticleBody.svelte';
  import MostRead from '../parts/MostRead.svelte';
  import StoryCards from '../parts/StoryCards.svelte';

  /** @type {{ story: import('../stories.js').Story, layout: 'phone' | 'tablet' | 'desktop' }} */
  let { story, layout } = $props();
  const phone = $derived(layout === 'phone');
  const author = $derived(authorOf(story));
  const image = $derived(imageOf(story));
  const isSaved = $derived(reading.saved.includes(story.id));
  const related = $derived(relatedTo(story, 3));

  $effect(() => markRead(story.id));
</script>

<article class="grid grid-cols-[minmax(0,1fr)] gap-3" aria-label={story.title}>
  {#if phone}
    <IconLink href={href()} iconStart="arrow-left">Titelseite</IconLink>
  {:else}
    <Breadcrumb
      label="Pfad zur Meldung"
      items={[
        { id: 'start', label: paperTitle, href: href(), icon: 'newspaper' },
        { id: 'ressort', label: story.section, href: href({ seite: 'ressort', id: story.section }) },
        { id: 'meldung', label: story.title },
      ]}
    />
  {/if}
  <TitleRow title={story.title} text={story.teaser} />
  <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
    <SectionBadge section={story.section} link />
    {#if author}
      <span class="flex items-center gap-2"><Avatar initials={initials(author.name)} label={author.name} size="sm" /><span class="text-dr-klein font-semibold">{author.name}</span></span>
    {/if}
    <span class="flex flex-wrap gap-x-2 text-dr-marke text-dr-text-2">
      <span class="dr-zahl whitespace-nowrap">{story.day}, {story.time} Uhr</span><span aria-hidden="true">·</span>
      <span class="whitespace-nowrap"><span class="dr-zahl">{story.minutes}</span> min Lesezeit</span>
    </span>
    <StateBadge state="bestaetigt" label="Gelesen" />
    <ToggleButton size={phone ? 'lg' : 'md'} icon="bookmark" class="ml-auto" pressed={isSaved} onchange={() => toasts.push(toggleSaved(story.id) ? 'Meldung gemerkt.' : 'Nicht mehr gemerkt.')}>
      {isSaved ? 'Gemerkt' : 'Merken'}
    </ToggleButton>
  </div>

  <div class={['grid items-start gap-3', layout === 'desktop' && 'grid-cols-[minmax(0,1fr)_20rem]']}>
    <Panel label="Text der Meldung">
      {#if image}<AspectRatio ratio="wide">{#snippet cover()}<Bild bild={image} eager />{/snippet}</AspectRatio>{/if}
      <ArticleBody {story} />
    </Panel>
    <div class={['grid gap-3', layout === 'desktop' && 'sticky top-[calc(var(--dr-h3)+0.75rem)]', layout === 'tablet' && 'grid-cols-2 items-start']}>
      <Panel title="Mehr aus {story.section}" icon="newspaper">
        <ListGroup
          label="Mehr aus {story.section}"
          items={related.map((s) => ({ id: s.id, title: s.title, meta: `${s.section}, ${s.time} Uhr` }))}
          onselect={(id) => navigate(href({ seite: 'artikel', id }))}
        />
      </Panel>
      <MostRead />
    </div>
  </div>

  <Section title="Weitere Meldungen" icon="layer-group">
    <StoryCards items={related} {phone} />
  </Section>
</article>
