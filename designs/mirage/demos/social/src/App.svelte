<script>
  // Sozial (Treffpunkt): soziales Netzwerk im Design Mirage.
  // Rechner: Navigation, Verlauf, rechte Spalte (Suche, Trends, Vorschläge). lg: Symbolleiste statt Navigation.
  // Tablet: Symbolleiste und Verlauf. Telefon: Kopfleiste, eine Spalte, untere Leiste, schwebender Schreib-Knopf.
  // Ansichten über ?seite=start|suche|mitteilungen|nachrichten|gemerkt|profil und &id=.
  import { DemoKit } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/mirage/registry';
  import { Button, Dialog, Drawer, SkipLink, ToastStack } from '@designkatalog/mirage';
  import design from '../../../design.json';
  import own from '../elements.json';

  import SideNav from './parts/SideNav.svelte';
  import TopBar from './parts/TopBar.svelte';
  import BottomNav from './parts/BottomNav.svelte';
  import ComposeFab from './parts/ComposeFab.svelte';
  import Composer from './parts/Composer.svelte';
  import ViewSkeleton from './parts/ViewSkeleton.svelte';
  import MediaLightbox from './parts/MediaLightbox.svelte';
  import Sidebar from './views/Sidebar.svelte';
  import FeedView from './views/FeedView.svelte';
  import SearchView from './views/SearchView.svelte';
  import NotificationsView from './views/NotificationsView.svelte';
  import MessagesView from './views/MessagesView.svelte';
  import SavedView from './views/SavedView.svelte';
  import ProfileView from './views/ProfileView.svelte';

  import { route, interceptLinks } from './lib/router.svelte.js';
  import { social } from './lib/social.svelte.js';
  import { toasts, ui } from './lib/ui.svelte.js';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'social' }))];

  const views = { start: FeedView, suche: SearchView, mitteilungen: NotificationsView, nachrichten: MessagesView, gemerkt: SavedView, profil: ProfileView };
  const skeletons = /** @type {const} */ ({ start: 'feed', suche: 'feed', gemerkt: 'feed', profil: 'profile', mitteilungen: 'list', nachrichten: 'chat' });

  const View = $derived(views[route.view]);
  const wide = $derived(route.view === 'nachrichten');
  const chatOpen = $derived(route.view === 'nachrichten' && !!route.id);

  $effect(() => {
    document.addEventListener('click', interceptLinks);
    return () => document.removeEventListener('click', interceptLinks);
  });

  function confirmDelete() {
    if (ui.confirmDelete) social.remove(ui.confirmDelete);
    ui.confirmDelete = null;
  }
</script>

<DemoKit
  title="{design.name} · Sozial"
  version="v{design.version}-{design.id}"
  catalogHref="../../../{design.bereich ?? 'web'}/{design.slug}/"
  viewerHref="../../../ansicht/{design.slug}/social/"
  darkClass={design.darkClass}
  {elements}
/>

<SkipLink href="#inhalt">Zum Inhalt springen</SkipLink>

{#if !chatOpen}
  <TopBar />
{/if}

<div
  class="mx-auto grid w-full max-w-7xl grid-cols-1 md:grid-cols-[5rem_minmax(0,1fr)] md:gap-6 md:px-5 lg:grid-cols-[5rem_minmax(0,1fr)_18rem] xl:grid-cols-[16rem_minmax(0,1fr)_20rem] xl:gap-8"
>
  <div class="hidden md:block">
    <SideNav />
  </div>

  <main id="inhalt" tabindex="-1" class={['min-w-0 px-4 pt-4 outline-none md:px-0 md:pt-6', wide ? 'pb-6 lg:col-span-2' : 'pb-36 md:pb-16']}>
    {#if route.loading}
      <ViewSkeleton kind={skeletons[route.view]} />
    {:else}
      {#key `${route.view}:${route.id}`}
        <View />
      {/key}
    {/if}
  </main>

  {#if !wide}
    <aside class="hidden lg:block" aria-label="Trends und Vorschläge">
      <Sidebar />
    </aside>
  {/if}
</div>

{#if !chatOpen}
  <BottomNav />
{/if}
{#if route.view !== 'nachrichten'}
  <ComposeFab />
{/if}

<Drawer bind:open={ui.composeOpen} side="bottom" title="Neuer Beitrag" description="Erscheint oben in deinem Verlauf.">
  <Composer variant="sheet" onsent={() => (ui.composeOpen = false)} />
</Drawer>

<MediaLightbox />

<Dialog
  open={ui.confirmDelete !== null}
  title="Beitrag löschen?"
  description="Der Beitrag verschwindet aus deinem Verlauf, deinem Profil und bei allen, die ihn gemerkt haben. Das lässt sich nicht rückgängig machen."
  icon="trash-can"
  glow="none"
  onclose={() => (ui.confirmDelete = null)}
>
  {#snippet actions()}
    <Button variant="secondary" onclick={() => (ui.confirmDelete = null)}>Behalten</Button>
    <Button variant="danger" icon="trash-can" onclick={confirmDelete}>Löschen</Button>
  {/snippet}
</Dialog>

<ToastStack {toasts} class="max-md:bottom-[calc(9.5rem+env(safe-area-inset-bottom))]" />
