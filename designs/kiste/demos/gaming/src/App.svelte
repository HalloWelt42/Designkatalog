<script>
  // Spiele-Demo "Spielhalle" im Design Kiste: das Spielregal im Haus wie ein Lagerbuch. Hülle nach der Vorgabe 5.7 über
  // AppShell, Fassung aus lib/form.svelte.js:
  //   Telefon (Handy-Hülle): Kopf mit Markenzeichen oder Zurück, Band der laufenden Sitzung, Titelblock im Rollfeld,
  //            untere Leiste, deren erhabener Knopf Weiterspielen oder Beenden ist.
  //   Tablet:  eingeklappte Seitenleiste, Bibliothek als Schublade von links, Seitenkopf mit Handlungen.
  //   Rechner: Seitenleiste, Mittelspalte mit dem Baum der Bibliothek (Gerät, Reihe, Spiel), Inhalt mit Seitenkopf.
  // Eine Sitzung zählt im Sekundentakt und bucht beim Beenden die Zeit auf das Spiel.
  import { DemoKit, isDark, setTheme } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/kiste/registry';
  import {
    AppShell,
    Breadcrumb,
    Button,
    Chip,
    CodeStamp,
    Dialog,
    ErrorPage,
    Heading,
    IconButton,
    PageHeader,
    PhoneHeader,
    Prose,
    Sidebar,
    TabBar,
    Toast,
  } from '@designkatalog/kiste';
  import design from '../../../design.json';
  import own from '../elements.json';
  import { appName, chipTone, friendName, hoursText, places, player, series } from './data.js';
  import { shell, watchForm } from './lib/form.svelte.js';
  import { hrefFor, route, watchRoute } from './lib/router.svelte.js';
  import { notes, shelf } from './lib/store.svelte.js';
  import LibraryTree from './parts/LibraryTree.svelte';
  import SessionBand from './parts/SessionBand.svelte';
  import AllAchievements from './views/AllAchievements.svelte';
  import Game from './views/Game.svelte';
  import Overview from './views/Overview.svelte';
  import People from './views/People.svelte';
  import Start from './views/Start.svelte';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'gaming' }))];

  let helpOpen = $state(false);
  let treeOpen = $state(false);

  $effect(() => watchRoute());
  $effect(() => watchForm());

  // Die Sitzung zählt im Sekundentakt, nur solange sie läuft
  $effect(() => {
    if (!shelf.session) return;
    const timer = setInterval(() => shelf.tick(1), 1000);
    return () => clearInterval(timer);
  });
  // Wechselt die Ansicht, schließt die Schublade der Bibliothek (Tablet)
  $effect(() => {
    void route.seite;
    void route.id;
    treeOpen = false;
  });

  const phone = $derived(shell.form === 'handy');
  const game = $derived(route.seite === 'spiel' ? shelf.game(route.id) : undefined);
  const known = ['start', 'bibliothek', 'spiel', 'erfolge', 'freunde'];
  const missing = $derived(!known.includes(route.seite) || (route.seite === 'spiel' && !game));
  const section = $derived(route.seite === 'spiel' ? 'bibliothek' : route.seite);
  const running = $derived(shelf.session ? shelf.game(shelf.session.game) : undefined);
  /** Weiterspielen: das gezeigte Spiel, sonst das zuletzt gespielte */
  const next = $derived(game && !game.lentTo ? game : shelf.last);

  const page = $derived.by(() => {
    const root = { id: 'start', label: appName, href: hrefFor('start') };
    const lib = { id: 'bibliothek', label: 'Bibliothek', href: hrefFor('bibliothek') };
    if (missing) return { title: 'Nicht gefunden', crumbs: [root, { id: 'x', label: 'Nicht gefunden' }] };
    switch (route.seite) {
      case 'bibliothek':
        return { title: 'Bibliothek', crumbs: [root, lib] };
      case 'spiel': {
        const place = places.find((p) => p.id === game.place);
        const row = series.find((s) => s.id === game.series);
        return {
          title: game.title,
          crumbs: [lib, { id: place.id, label: place.short, href: hrefFor('bibliothek') }, { id: row.id, label: row.label, href: hrefFor('bibliothek') }, { id: game.id, label: game.title }],
          back: lib,
        };
      }
      case 'erfolge':
        return { title: 'Erfolge', crumbs: [root, { id: 'erfolge', label: 'Erfolge' }] };
      case 'freunde':
        return { title: 'Freunde und Verleih', crumbs: [root, { id: 'freunde', label: 'Freunde' }] };
      default:
        return { title: 'Spielregal', crumbs: [root] };
    }
  });

  const navItems = $derived([
    { id: 'start', label: 'Start', icon: 'house', href: hrefFor('start') },
    { id: 'bibliothek', label: 'Bibliothek', icon: 'layer-group', count: shelf.games.length, countLabel: 'Spiele', href: hrefFor('bibliothek') },
    { id: 'erfolge', label: 'Erfolge', icon: 'trophy', count: shelf.achievements.filter((a) => !a.done).length, countLabel: 'offen', href: hrefFor('erfolge') },
    { id: 'freunde', label: 'Freunde', icon: 'user-group', count: shelf.lent.length, countLabel: 'verliehen', href: hrefFor('freunde') },
  ]);
  const tabItems = [
    { id: 'start', label: 'Start', icon: 'house', href: '?' },
    { id: 'bibliothek', label: 'Bibliothek', icon: 'layer-group', href: '?seite=bibliothek' },
    { id: 'erfolge', label: 'Erfolge', icon: 'trophy', href: '?seite=erfolge' },
    { id: 'freunde', label: 'Freunde', icon: 'user-group', href: '?seite=freunde' },
  ];

  /** Haupthandlung: Sitzung beenden oder Weiterspielen */
  function main() {
    if (shelf.session) shelf.stop();
    else if (next) shelf.start(next.id);
  }
</script>

<DemoKit
  title="{design.name} · Spiele"
  version="v{design.version}-{design.id}"
  catalogHref="../../../{design.bereich ?? 'web'}/{design.slug}/"
  viewerHref="../../../ansicht/{design.slug}/gaming/"
  darkClass={design.darkClass}
  {elements}
/>

<!-- Haupthandlung von Start und Bibliothek im Seitenkopf (Rechner, Tablet); beim Spiel trägt sie der Mengenblock,
     am Telefon der erhabene Knopf der unteren Leiste -->
{#snippet actions()}
  {#if missing}
    <!-- keine -->
  {:else}
    <Button variant="primary" icon={shelf.session ? 'stop' : 'play'} onclick={main}>
      {shelf.session ? 'Sitzung beenden' : `${next?.title ?? ''} weiterspielen`}
    </Button>
  {/if}
{/snippet}

{#snippet sub()}
  {#if missing}
    <span>Diese Ansicht gibt es nicht.</span>
  {:else if route.seite === 'spiel'}
    <CodeStamp code={game.code} />
    <Chip label={game.genre} tone={chipTone(game.tone)} icon={game.icon} />
    {#if game.lentTo}<Chip label="Verliehen an {friendName(game.lentTo)}" tone="messing" icon="handshake" />{:else}<Chip label="Im Regal" tone="moos" icon="check" />{/if}
    <span><b>{hoursText(game.hours)}</b> Stunden, <b>{game.progress} %</b></span>
  {:else if route.seite === 'bibliothek'}
    <span><b>{shelf.games.length}</b> Spiele auf <b>{places.length}</b> Geräten, <b>{hoursText(shelf.totalHours)}</b> Stunden</span>
  {:else if route.seite === 'erfolge'}
    <span><b>{shelf.achievements.filter((a) => a.done).length}</b> von <b>{shelf.achievements.length}</b> erreicht</span>
  {:else if route.seite === 'freunde'}
    <span><b>{shelf.lent.length}</b> verliehen, Rangliste der Woche</span>
  {:else}
    <span>Stufe <b>{player.level}</b> · {player.name} · zuletzt <b>{shelf.last.title}</b></span>
  {/if}
{/snippet}

{#snippet help()}
  <IconButton variant="bare" icon="circle-info" label="Hilfe zu dieser Ansicht" help onclick={() => (helpOpen = true)} />
{/snippet}

{#snippet views()}
  {#if missing}
    <ErrorPage kind="fehlt" code="404" title="Nicht gefunden" text="Dieses Spiel steht nicht im Regal. Vielleicht ist der Verweis veraltet.">
      {#snippet action()}<Button href={hrefFor('bibliothek')} icon="layer-group">Zur Bibliothek</Button>{/snippet}
    </ErrorPage>
  {:else if route.seite === 'bibliothek'}
    {#if phone}<LibraryTree />{:else}<Overview />{/if}
  {:else if route.seite === 'spiel'}
    <Game {game} />
  {:else if route.seite === 'erfolge'}
    <AllAchievements />
  {:else if route.seite === 'freunde'}
    <People />
  {:else}
    <Start withSide={!phone} />
  {/if}
{/snippet}

{#snippet noteList()}
  {#each notes.list as note (note.id)}
    <Toast
      text={note.text}
      tone={note.tone}
      icon={note.tone === 'fehler' ? 'triangle-exclamation' : 'check'}
      onundo={note.undo
        ? () => {
            note.undo?.();
            notes.drop(note.id);
          }
        : undefined}
      ondismiss={() => notes.drop(note.id)}
      onexpire={() => notes.drop(note.id)}
      duration={note.tone === 'fehler' ? 0 : 8000}
    />
  {/each}
{/snippet}

<AppShell form={shell.form} label={page.title} treeLabel="Bibliothek" treeIcon="gamepad" bind:treeOpen noMiddle={phone}>
  {#snippet sidebar(ctx)}
    <Sidebar
      form={ctx.form === 'tablet' ? 'tablet' : 'rechner'}
      brand={appName}
      brandHref={hrefFor('start')}
      label="Bereiche"
      items={navItems}
      value={section}
      user={{ name: 'Ida Kärcher', detail: `${player.name} · Stufe ${player.level}` }}
      version="v{design.version}"
      status={shelf.session ? 'last' : 'verbunden'}
      statusLabel={shelf.session ? `Sitzung läuft: ${running?.title}` : 'Bereit'}
      ontheme={() => setTheme(isDark() ? 'light' : 'dark')}
    />
  {/snippet}
  {#snippet middleHead()}
    <Heading level={2} look={3}>Bibliothek</Heading>
    <span class="font-ki-code text-ki-winzig tracking-[0.12em] text-ki-tinte-leise uppercase">{shelf.games.length} Spiele</span>
    <span></span>
  {/snippet}
  {#snippet middle()}
    <LibraryTree onpick={() => (treeOpen = false)} />
  {/snippet}
  {#snippet header(ctx)}
    {#if ctx.form === 'handy'}
      <PhoneHeader title={page.title} scrolled={ctx.scrolled} brand={page.back ? undefined : appName} back={page.back ? { label: page.back.label, href: page.back.href } : undefined}>
        {#snippet actions()}{@render help()}{/snippet}
      </PhoneHeader>
    {:else}
      <PageHeader title={page.title} actions={route.seite === 'start' || route.seite === 'bibliothek' ? actions : undefined} {sub}>
        {#snippet crumbs()}<Breadcrumb items={page.crumbs} />{/snippet}
        {#snippet fixed()}{@render help()}{/snippet}
      </PageHeader>
    {/if}
  {/snippet}
  {#snippet band(ctx)}
    {#if ctx.form === 'handy'}<SessionBand />{/if}
  {/snippet}

  {#if !phone}<SessionBand class="-mx-ki-seitenrand -mt-6" />{/if}
  {#if phone}
    <div data-el="kiste/gaming-title-block" class="grid min-w-0 gap-3">
      <Heading level={1} class="ki-umbruch">{page.title}</Heading>
      <div class="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2 text-ki-tinte-leise [&_b]:font-semibold [&_b]:text-ki-tinte-weich">{@render sub()}</div>
    </div>
  {/if}
  {@render views()}

  {#snippet tabbar(ctx)}
    {#if ctx.form === 'handy'}
      <TabBar
        items={tabItems}
        value={section}
        label="Hauptbereiche"
        scan={{ label: shelf.session ? 'Sitzung beenden' : `${next?.title ?? ''} weiterspielen`, icon: shelf.session ? 'stop' : 'play', onclick: main }}
      />
    {/if}
  {/snippet}
  <!-- Meldungen in der Ebene der Hülle: am Telefon unter dem Kopf, am Tablet unten mittig, am Rechner unten rechts -->
  {#snippet toasts()}{@render noteList()}{/snippet}
</AppShell>

<Dialog bind:open={helpOpen} title="Hilfe: {appName}" size="schmal">
  <Prose>
    <p>Das Spielregal führt jedes Spiel wie einen Gegenstand im Lagerbuch: mit Code, Ort, Stand und wer es gerade hat.</p>
    <ul>
      <li>Weiterspielen startet eine Sitzung; die Uhr läuft im Band oben, Beenden bucht die Zeit auf das Spiel.</li>
      <li>Ein verliehenes Spiel lässt sich erst nach dem Zurückbekommen starten.</li>
      <li>Jede Buchung meldet sich unten mit Rückgängig.</li>
    </ul>
  </Prose>
  {#snippet footer()}<Button variant="primary" onclick={() => (helpOpen = false)}>Verstanden</Button>{/snippet}
</Dialog>
