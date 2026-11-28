<script>
  // Sozial (Treffpunkt) im Design Kiste: ein kleines soziales Netzwerk als Lagerbuch auf Karopapier (Vorgabe 5.7).
  // Rechner: Seitenleiste mit Bereichen und eigenem Konto, Mittelspalte mit den Unterhaltungen, Inhalt mit Seitenkopf.
  // Tablet: eingeklappte Leiste, Unterhaltungen als Schublade (bei Nachrichten zwei Spalten im Inhalt). Telefon: Kopf mit
  // Markenzeichen oder Zurück, eine Spalte, untere Leiste mit dem erhabenen Knopf "Schreiben".
  // Ansichten über ?seite=start|mitteilungen|nachrichten|profil|gemerkt und &id=; Schreiben öffnet ein Fenster.
  import { DemoKit, setTheme, isDark } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/kiste/registry';
  import {
    AppShell,
    Sidebar,
    PageHeader,
    Breadcrumb,
    PhoneHeader,
    TabBar,
    IconButton,
    Button,
    Popover,
    Dialog,
    Switch,
    SearchInput,
    ImageViewer,
    Toast,
  } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { social, personById, bildFuer } from '@designkatalog/demo-content';
  import design from '../../../design.json';
  import own from '../elements.json';

  import Feed from './views/Feed.svelte';
  import Messages from './views/Messages.svelte';
  import Notifications from './views/Notifications.svelte';
  import Profile from './views/Profile.svelte';
  import Saved from './views/Saved.svelte';
  import ThreadList from './parts/ThreadList.svelte';
  import Composer from './parts/Composer.svelte';

  import { route, href, navigate, startRouter } from './lib/router.svelte.js';
  import { viewport, watchViewport } from './lib/viewport.svelte.js';
  import { net, notes, dismiss, ME, me, feedPosts, savedPosts, unreadNotifications, unreadMessages, markAllNotifications } from './lib/social.svelte.js';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'social' }))];

  $effect(() => startRouter());
  $effect(() => watchViewport());

  const PAGES = ['start', 'mitteilungen', 'nachrichten', 'profil', 'gemerkt'];
  const page = $derived(PAGES.includes(route.page) ? route.page : 'start');
  const form = $derived(viewport.form);
  const phone = $derived(form === 'handy');
  const profileId = $derived(page === 'profil' && personById(route.id) ? route.id : ME);
  // Nachrichten ohne Wahl: am Telefon die Liste, sonst gleich das erste Gespräch
  const threadId = $derived(
    page !== 'nachrichten' ? '' : net.threads.some((t) => t.id === route.id) ? route.id : form === 'handy' ? '' : (net.threads[0]?.id ?? ''),
  );
  const partner = $derived(threadId ? personById(net.threads.find((t) => t.id === threadId).with) : null);

  // Fenster auch über die Adresse (&fenster=schreiben|einstellungen|bild), damit jede Ansicht ein eigenes Bild hat
  const initialWindow = new URLSearchParams(location.search).get('fenster');
  let composing = $state(initialWindow === 'schreiben');
  let settingsOpen = $state(initialWindow === 'einstellungen');
  let treeOpen = $state(false);

  // Bildbetrachter
  /** @type {{ id: string, caption: string }[]} */
  let viewerItems = $state(initialWindow === 'bild' ? [{ id: 's4-1', caption: 'Altstadt: das alte Tor' }, { id: 's4-2', caption: 'Altstadt: Fenster mit Feuerschein' }, { id: 's4-3', caption: 'Altstadt: Laternen vor Sonnenaufgang' }] : []);
  let viewerIndex = $state(initialWindow === 'bild' ? 1 : 0);
  let viewerOpen = $state(initialWindow === 'bild');
  function openMedia(items, index) {
    viewerItems = items;
    viewerIndex = index;
    viewerOpen = true;
  }

  const navItems = $derived([
    { id: 'start', label: 'Verlauf', icon: 'house', href: href('start') },
    { id: 'mitteilungen', label: 'Mitteilungen', icon: 'bell', href: href('mitteilungen'), count: unreadNotifications() || undefined, countLabel: 'neu' },
    { id: 'nachrichten', label: 'Nachrichten', icon: 'envelope', href: href('nachrichten'), count: unreadMessages() || undefined, countLabel: 'ungelesen' },
    { id: 'gemerkt', label: 'Gemerkt', icon: 'bookmark', href: href('gemerkt'), count: net.saved.length || undefined, countLabel: 'gemerkt' },
    { id: 'profil', label: 'Profil', icon: 'user', href: href('profil', ME) },
  ]);
  const navValue = $derived(page === 'profil' && profileId !== ME ? '' : page);

  const tabItems = $derived([
    { id: 'start', label: 'Verlauf', icon: 'house', href: href('start') },
    { id: 'mitteilungen', label: 'Neues', icon: 'bell', href: href('mitteilungen'), count: unreadNotifications() || undefined, countLabel: 'neu' },
    { id: 'nachrichten', label: 'Chat', icon: 'envelope', href: href('nachrichten'), count: unreadMessages() || undefined, countLabel: 'ungelesen' },
    { id: 'profil', label: 'Profil', icon: 'user', href: href('profil', ME) },
  ]);

  const titles = $derived({
    start: 'Verlauf',
    mitteilungen: 'Mitteilungen',
    nachrichten: partner ? partner.name : 'Nachrichten',
    profil: personById(profileId).name,
    gemerkt: 'Gemerkt',
  });

  const crumbItems = $derived([
    { id: 'treffpunkt', label: social.title, href: href('start') },
    ...(page === 'start' ? [] : page === 'nachrichten' && partner ? [{ id: 'nachrichten', label: 'Nachrichten', href: href('nachrichten') }] : []),
    { id: 'hier', label: titles[page] },
  ]);

  const help = {
    start: 'Der Verlauf zeigt neue Beiträge zuerst. Suche, "Folge ich" und Schlagwörter grenzen ihn ein; Schreiben setzt einen Beitrag oben hinein.',
    mitteilungen: 'Hier steht, wer auf deine Beiträge reagiert hat. Ein Druck auf eine Mitteilung liest sie und führt hin.',
    nachrichten: 'Unterhaltungen stehen links, die ungelesenen mit Zahl. Gesendetes lässt sich kurz rückgängig machen.',
    profil: 'Das Profil zeigt Beschreibung, Zahlen, Beiträge und Bilder einer Person.',
    gemerkt: 'Gemerkte Beiträge bleiben hier, bis du sie wieder entfernst.',
  };

  // Telefon: Zurück im Kopf, wo eine Ansicht unter einer anderen liegt
  const back = $derived(
    page === 'nachrichten' && threadId
      ? { label: 'Nachrichten', href: href('nachrichten') }
      : page === 'profil' && profileId !== ME
        ? { label: 'Verlauf', href: href('start') }
        : page === 'gemerkt'
          ? { label: 'Profil', href: href('profil', ME) }
          : undefined,
  );

  const toggleTheme = () => setTheme(isDark() ? 'light' : 'dark');
</script>

<DemoKit
  title="{design.name} · Sozial"
  version="v{design.version}-{design.id}"
  catalogHref="../../../{design.bereich ?? 'web'}/{design.slug}/"
  viewerHref="../../../ansicht/{design.slug}/social/"
  darkClass={design.darkClass}
  {elements}
/>

{#snippet helpButton()}
  <Popover title="Hilfe zu {titles[page]}" align="end">
    {#snippet trigger({ open, toggle, id })}
      <IconButton variant="bare" icon="circle-info" label="Hilfe zu dieser Ansicht" help aria-expanded={open} aria-controls={id} onclick={toggle} />
    {/snippet}
    <p class="text-ki-klein">{help[page]}</p>
  </Popover>
{/snippet}

<AppShell {form} noMiddle={form === 'tablet' && page === 'nachrichten'} bind:treeOpen label={titles[page]} treeLabel="Gespräche" treeIcon="comments">
  {#snippet sidebar(ctx)}
    <Sidebar
      form={ctx.form === 'tablet' ? 'tablet' : 'rechner'}
      brand={social.title}
      brandHref={href('start')}
      label="Bereiche"
      items={navItems}
      value={navValue}
      user={{ name: me.name, detail: `@${me.handle} · ${me.city}` }}
      version="Treffpunkt 0.1"
      status="verbunden"
      statusLabel="Verbunden, Verlauf ist aktuell"
      ontheme={toggleTheme}
    />
  {/snippet}

  {#snippet middleHead()}
    <SearchInput bind:value={net.threadQuery} label="Gespräche durchsuchen" placeholder="Gespräche durchsuchen" class="col-span-3" />
  {/snippet}
  {#snippet middle(ctx)}
    <ThreadList current={threadId} dense={ctx.form === 'rechner'} onpick={() => (treeOpen = false)} />
  {/snippet}

  {#snippet header(ctx)}
    {#if ctx.form === 'handy'}
      <PhoneHeader title={titles[page]} scrolled={ctx.scrolled} {back} brand={back || ctx.scrolled ? undefined : social.title}>
        {#snippet actions()}
          <IconButton variant="bare" icon="gear" label="Einstellungen" onclick={() => (settingsOpen = true)} />
        {/snippet}
      </PhoneHeader>
    {:else}
      <PageHeader title={titles[page]}>
        {#snippet crumbs()}<Breadcrumb items={crumbItems} />{/snippet}
        {#snippet actions()}
          {#if page === 'start'}
            <Button variant="primary" icon="pen" onclick={() => (composing = true)}>Schreiben</Button>
          {:else if page === 'mitteilungen'}
            <Button icon="check-double" disabled={!unreadNotifications()} reason="Alles schon gelesen" onclick={markAllNotifications}>Alle gelesen</Button>
          {/if}
        {/snippet}
        {#snippet fixed()}
          {@render helpButton()}
          <IconButton variant="bare" icon="gear" label="Einstellungen" onclick={() => (settingsOpen = true)} />
        {/snippet}
        {#snippet sub()}
          {#if page === 'start'}
            <span><b>{feedPosts().length}</b> Beiträge im Verlauf, du folgst <b>{net.following.length}</b> {net.following.length === 1 ? 'Person' : 'Personen'}</span>
          {:else if page === 'mitteilungen'}
            <span><b>{unreadNotifications()}</b> neu von <b>{net.notifications.length}</b> Mitteilungen</span>
          {:else if page === 'nachrichten'}
            <span><b>{net.threads.length}</b> Unterhaltungen, <b>{unreadMessages()}</b> ungelesen</span>
          {:else if page === 'profil'}
            <span class="font-ki-code">@{personById(profileId).handle}</span><span>{personById(profileId).role}, {personById(profileId).city}</span>
          {:else}
            <span><b>{savedPosts().length}</b> {savedPosts().length === 1 ? 'gemerkter Beitrag' : 'gemerkte Beiträge'}</span>
          {/if}
        {/snippet}
      </PageHeader>
    {/if}
  {/snippet}

  {#if page === 'start'}
    <Feed {phone} oncompose={() => (composing = true)} onopenmedia={openMedia} />
  {:else if page === 'mitteilungen'}
    <Notifications {phone} />
  {:else if page === 'nachrichten'}
    <Messages id={threadId} {form} />
  {:else if page === 'profil'}
    {#key profileId}<Profile id={profileId} onopenmedia={openMedia} />{/key}
  {:else}
    <Saved {phone} onopenmedia={openMedia} />
  {/if}

  {#snippet tabbar(ctx)}
    {#if ctx.form === 'handy'}
      <TabBar items={tabItems} value={page === 'profil' && profileId !== ME ? '' : page} scan={{ label: 'Beitrag schreiben', icon: 'pen', onclick: () => (composing = true) }} label="Bereiche" />
    {/if}
  {/snippet}

  <!-- Meldungen in der Ebene der Hülle: Telefon unter dem Kopf, Tablet unten mittig, Rechner unten rechts -->
  {#snippet toasts()}
  {#each notes.list as note (note.id)}
    <Toast
      text={note.text}
      tone={note.tone}
      icon={note.icon}
      onundo={note.undo
        ? () => {
            note.undo?.();
            dismiss(note.id);
          }
        : undefined}
      ondismiss={() => dismiss(note.id)}
      onexpire={() => dismiss(note.id)}
    />
  {/each}
  {/snippet}
</AppShell>

<Composer bind:open={composing} onsent={() => page !== 'start' && navigate(href('start'))} />

<Dialog bind:open={settingsOpen} title="Einstellungen" sub="Gilt sofort für diese Sitzung." size="schmal">
  <div class="grid gap-3">
    <Switch bind:checked={net.commentsOpen} label="Kommentare gleich aufgeklappt" note="Alle Beiträge zeigen ihre Kommentare ohne Druck auf Kommentare." />
    <Switch bind:checked={net.replyToasts} label="Antworten als Meldung zeigen" note="Kommt in einem Gespräch eine Antwort, erscheint eine Meldung." />
  </div>
  {#snippet footer()}
    <Button variant="primary" onclick={() => (settingsOpen = false)}>Fertig</Button>
  {/snippet}
</Dialog>

<ImageViewer items={viewerItems.map((m) => ({ id: m.id, title: m.caption, caption: m.caption }))} bind:index={viewerIndex} bind:open={viewerOpen}>
  {#snippet image(item)}<Bild bild={bildFuer(item.id)} alt={item.caption} eager />{/snippet}
</ImageViewer>
