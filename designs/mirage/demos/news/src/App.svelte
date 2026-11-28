<script>
  // Nachrichtenseite "Tagesblick": Titelseite, Artikelansicht (?seite=artikel&id=n1) und Ressortansicht
  // (?seite=ressort&id=Wissen). App verbindet Router, Darstellung, Liveticker, Eilmeldung, Kopf- und Fußleiste,
  // Meldungen und den Anmeldedialog.
  import { DemoKit } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/mirage/registry';
  import { ToastStack, Dialog, ErrorPage } from '@designkatalog/mirage';
  import design from '../../../design.json';
  import own from '../elements.json';
  import BreakingBar from './parts/BreakingBar.svelte';
  import SiteHeader from './parts/SiteHeader.svelte';
  import SiteFooter from './parts/SiteFooter.svelte';
  import MorningForm from './parts/MorningForm.svelte';
  import Front from './views/Front.svelte';
  import Article from './views/Article.svelte';
  import Section from './views/Section.svelte';
  import { route, href, startRouter } from './lib/router.svelte.js';
  import { watchAppearance } from './lib/appearance.svelte.js';
  import { startTicker } from './lib/ticker.svelte.js';
  import { toasts } from './lib/notify.js';
  import { storyById, sectionOf, breaking, paper } from './stories.js';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'news' }))];

  let breakingOpen = $state(true);
  let morningOpen = $state(false);

  $effect(() => startRouter());
  $effect(() => watchAppearance());
  $effect(() => startTicker());

  const story = $derived(route.page === 'artikel' ? storyById(route.id) : null);
  const section = $derived(route.page === 'ressort' ? sectionOf(route.id) : null);
  const view = $derived(route.page === 'start' ? 'start' : story ? 'artikel' : section ? 'ressort' : 'fehlt');

  $effect(() => {
    const name = view === 'artikel' ? story?.title : view === 'ressort' ? section?.name : view === 'fehlt' ? 'Nicht gefunden' : '';
    document.title = name ? `${name} · ${paper.title}` : `${paper.title} · Titelseite`;
  });
</script>

<DemoKit
  title="{design.name} · Nachrichten"
  version="v{design.version}-{design.id}"
  catalogHref="../../../{design.bereich ?? 'web'}/{design.slug}/"
  viewerHref="../../../ansicht/{design.slug}/news/"
  darkClass={design.darkClass}
  {elements}
/>

{#if breakingOpen && !(view === 'artikel' && story?.id === breaking.id)}
  <BreakingBar text={paper.breaking} storyId={breaking.id} ondismiss={() => (breakingOpen = false)} />
{/if}
<SiteHeader />

<main id="inhalt">
  {#if view === 'start'}
    <Front />
  {:else if view === 'artikel' && story}
    {#key story.id}<Article {story} />{/key}
  {:else if view === 'ressort' && section}
    {#key section.name}<Section {section} />{/key}
  {:else}
    <ErrorPage title="Seite nicht gefunden" primary={{ label: 'Zur Titelseite', href: href() }}>
      Diese Meldung oder dieses Ressort gibt es nicht. Auf der Titelseite steht alles Aktuelle.
    </ErrorPage>
  {/if}
</main>

<SiteFooter onnewsletter={() => (morningOpen = true)} />

<Dialog bind:open={morningOpen} title="Die Morgenlage" description="Jeden Morgen um sechs die wichtigsten Meldungen per Post. In dieser Vorschau wird nichts gesendet." icon="mug-hot" glow="violet">
  <MorningForm onsent={() => (morningOpen = false)} />
</Dialog>

<ToastStack {toasts} />
