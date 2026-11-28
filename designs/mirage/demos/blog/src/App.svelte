<script>
  // Blog "Notizbuch": Startansicht (Liste mit Filter) und Artikelansicht (?seite=artikel&id=b1).
  // App verbindet Router, Darstellung, Kopf- und Fußleiste, Meldungen und den Anmeldedialog.
  import { DemoKit } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/mirage/registry';
  import { ToastStack, Dialog, ErrorPage } from '@designkatalog/mirage';
  import design from '../../../design.json';
  import own from '../elements.json';
  import SiteHeader from './parts/SiteHeader.svelte';
  import SiteFooter from './parts/SiteFooter.svelte';
  import NewsletterForm from './parts/NewsletterForm.svelte';
  import Home from './views/Home.svelte';
  import Article from './views/Article.svelte';
  import { route, href, startRouter } from './lib/router.svelte.js';
  import { watchAppearance } from './lib/appearance.svelte.js';
  import { toasts } from './lib/notify.js';
  import { postById, blogTitle } from './posts.js';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'blog' }))];

  let newsletterOpen = $state(false);

  $effect(() => startRouter());
  $effect(() => watchAppearance());

  const post = $derived(route.page === 'artikel' ? postById(route.id) : null);
  const view = $derived(route.page === 'start' ? 'start' : post ? 'artikel' : 'fehlt');

  $effect(() => {
    document.title = view === 'artikel' && post ? `${post.title} · ${blogTitle}` : view === 'fehlt' ? `Nicht gefunden · ${blogTitle}` : blogTitle;
  });
</script>

<DemoKit
  title="{design.name} · Blog"
  version="v{design.version}-{design.id}"
  catalogHref="../../../{design.bereich ?? 'web'}/{design.slug}/"
  viewerHref="../../../ansicht/{design.slug}/blog/"
  darkClass={design.darkClass}
  {elements}
/>

<SiteHeader />

<main id="inhalt">
  {#if view === 'start'}
    <Home />
  {:else if view === 'artikel' && post}
    {#key post.id}<Article {post} />{/key}
  {:else}
    <ErrorPage title="Beitrag nicht gefunden" primary={{ label: 'Alle Beiträge', href: href() }}>
      Diesen Beitrag gibt es nicht oder nicht mehr. Vielleicht hilft ein Blick in die Liste.
    </ErrorPage>
  {/if}
</main>

<SiteFooter onnewsletter={() => (newsletterOpen = true)} />

<Dialog bind:open={newsletterOpen} title="Neue Beiträge per Post" description="Etwa zweimal im Monat, ohne Werbung. In dieser Vorschau wird nichts gesendet." icon="envelope-open-text" glow="cyan">
  <NewsletterForm compact onsent={() => (newsletterOpen = false)} />
</Dialog>

<ToastStack {toasts} />
