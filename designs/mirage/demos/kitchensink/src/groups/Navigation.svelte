<script>
  import {
    Navbar,
    NavDropdown,
    NavDropdownItem,
    NavPill,
    NavHint,
    NavCta,
    NavSearch,
    NavArrow,
    HamburgerToggle,
    MobileMenu,
    MobileMenuLink,
    ThemeSwitch,
    Segmented,
    PlatformTabs,
    Tabs,
    Breadcrumb,
    Pagination,
    Stepper,
    DocsSidebar,
    DocsPlatformCard,
    DocsMobileMenu,
    DocsToc,
    DocsPager,
    DocsLayout,
    Footer,
    FooterColumn,
    FooterNewsletter,
    FooterSocialLink,
    FooterLegalLink,
    FooterDivider,
  } from '@designkatalog/mirage';
  import Specimen from '../Specimen.svelte';

  // Neutrale Beispielinhalte
  const productItems = [
    { title: 'Handbuch', subtitle: 'Erste Schritte und Grundlagen', icon: 'book-open', href: '#' },
    { title: 'Bausteine', subtitle: 'Erweiterungen für jeden Zweck', icon: 'puzzle-piece', href: '#' },
    { title: 'Beispiele', subtitle: 'Gebaute Projekte ansehen', icon: 'swatchbook', href: '#' },
    { title: 'quelltext', prefix: 'projekt/', subtitle: 'Offener Quelltext', icon: 'code', href: '#' },
  ];
  const serviceItems = [
    { title: 'Beratung', subtitle: 'Gemeinsam planen', icon: 'comments', href: '#' },
    { title: 'Kurse', subtitle: 'Lernen in kleinen Schritten', icon: 'graduation-cap', href: '#' },
    { title: 'Hilfe', subtitle: 'Fragen und Antworten', icon: 'life-ring', href: '#' },
  ];
  const menuLinks = [
    { label: 'Start', href: '#', active: true, icon: 'house' },
    { label: 'Angebot', href: '#', desktopHidden: true },
    { label: 'Neuigkeiten', href: '#' },
    { label: 'Partner', href: '#' },
    { label: 'Fördern', href: '#' },
    { label: 'Lernen', href: '#', badge: 'Neu', desktopHidden: true },
    { label: 'Hilfe', href: '#' },
    { label: 'Anmelden', href: '#' },
  ];

  let theme = $state(/** @type {'light' | 'system' | 'dark'} */ ('system'));
  let menuOpen = $state(false);
  /** @type {HTMLElement | undefined} */ let scrollBox = $state();

  // Einzelnes Glasblatt mit eigener Menütaste
  let soloOpen = $state(false);
  const soloId = 'muster-glasblatt';
  /** @type {HTMLButtonElement | undefined} */ let soloTrigger = $state();
  /** @type {HTMLElement | undefined} */ let soloAnchor = $state();

  let hamburger = $state(false);
  let billing = $state('monthly');
  let platform = $state('mobile');
  let tab = $state('overview');
  let page = $state(5);
  let blogPage = $state(1);
  let step = $state(2);
  let searchCount = $state(0);

  const docsGroups = [
    {
      title: 'Erste Schritte',
      items: [
        { title: 'Einführung', href: '#' },
        { title: 'Schnellstart', href: '#' },
        { title: 'Einrichten', href: '#', active: true },
        { title: 'Einstellungen', href: '#' },
        { title: 'Ausliefern', href: '#' },
      ],
    },
    {
      title: 'Grundlagen',
      items: [
        { title: 'Überblick', href: '#' },
        { title: 'Ereignisse', href: '#' },
        {
          title: 'Bausteine',
          items: [
            { title: 'Kamera', href: '#' },
            { title: 'Standort', href: '#' },
            { title: 'Speicher', href: '#' },
          ],
        },
      ],
    },
    {
      title: 'Weiterführend',
      items: [
        { title: 'Sicherheit', href: '#' },
        { title: 'Leistung', href: '#' },
      ],
    },
  ];

  const tocItems = [
    { id: 'muster-abschnitt-1', title: 'Paket einbinden', level: 2 },
    { id: 'muster-abschnitt-2', title: 'Hinweise für den Rechner', level: 3 },
    { id: 'muster-abschnitt-3', title: 'Einrichtung starten', level: 2 },
    { id: 'muster-abschnitt-4', title: 'Auf dem Gerät testen', level: 3 },
  ];
  /** @type {HTMLElement | undefined} */ let tocSource = $state();

  const footerColumns = [
    {
      title: 'Entdecken',
      links: [
        { label: 'Start' },
        { label: 'Neuigkeiten' },
        { label: 'Partner' },
        { label: 'Fördern' },
        { label: 'Angebot' },
        { label: 'Beratung' },
        { label: 'Lernen', badge: 'Neu' },
        { label: 'Hilfe' },
        { label: 'Stimmen' },
        { label: 'Sicherheit' },
      ],
    },
    { title: 'Telefon', links: [{ label: 'Handbuch' }, { label: 'Bausteine' }, { label: 'Beispiele' }] },
    { title: 'Desktop', links: [{ label: 'Handbuch' }, { label: 'Beispiele' }, { label: 'Quelltext' }] },
  ];
  const footerSocial = [
    { label: 'Quelltext', icon: 'code' },
    { label: 'Gespräche', icon: 'comments' },
    { label: 'Videos', icon: 'circle-play' },
    { label: 'Neuigkeiten als Feed', icon: 'rss' },
    { label: 'Post', icon: 'envelope' },
  ];
  const footerLegal = [{ label: 'Datenschutz' }, { label: 'Nutzungsbedingungen' }];

  const glassStage = 'relative overflow-hidden rounded-xl bg-[radial-gradient(circle_at_20%_120%,var(--color-violet-300),transparent_55%),radial-gradient(circle_at_80%_-20%,var(--color-cyan-300),transparent_55%)] dark:bg-[radial-gradient(circle_at_20%_120%,--alpha(var(--color-violet-500)/40%),transparent_55%),radial-gradient(circle_at_80%_-20%,--alpha(var(--color-cyan-500)/30%),transparent_55%)]';
  const caption = 'mb-2 text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-zinc-500';
</script>

{#snippet brand()}
  <a href="#top" class="flex items-center gap-2 font-semibold tracking-tight" aria-label="Zur Startseite">
    <span class="grid size-6 place-items-center rounded-lg bg-gradient-to-br from-violet-400 to-cyan-400 text-xs font-bold text-white" aria-hidden="true">M</span>
    <span class="hidden min-[500px]:inline">Marke</span>
  </a>
{/snippet}

{#snippet navStart()}
  <NavDropdown label="Telefon" icon="mobile-screen" items={productItems} />
  <NavDropdown label="Desktop" icon="desktop" items={serviceItems} align="center" />
{/snippet}

{#snippet navEnd()}
  <NavHint desktopOnly>Jetzt unterstützen</NavHint>
  <NavPill href="#" desktopOnly>Angebot</NavPill>
  <NavPill href="#" desktopOnly>Lernen</NavPill>
  <div class="hidden lg:block"><NavCta href="#">Wolke</NavCta></div>
{/snippet}

{#snippet navMenu()}
  <MobileMenu links={menuLinks}>
    {#snippet tools()}
      <NavSearch />
      <ThemeSwitch value={theme} onchange={(value) => (theme = value)} />
    {/snippet}
    {#snippet cta()}
      <NavCta href="#" size="lg">Wolke</NavCta>
    {/snippet}
  </MobileMenu>
{/snippet}

<Specimen id="mirage/navbar">
  <div class="space-y-6">
    <div>
      <p class={caption}>Oben (nicht gescrollt)</p>
      <div class={glassStage}>
        <Navbar sticky={false} scrolled={false} brand={brand} start={navStart} end={navEnd} menu={navMenu} />
      </div>
    </div>
    <div>
      <p class={caption}>Gescrollt (Glasfläche und Unterkante)</p>
      <div class={glassStage}>
        <Navbar sticky={false} scrolled={true} brand={brand} start={navStart} end={navEnd} menu={navMenu} />
      </div>
    </div>
    <div>
      <p class={caption}>Lebendig: im Feld scrollen, Menütaste öffnet das Glasblatt</p>
      <div bind:this={scrollBox} class="h-96 overflow-y-auto rounded-xl bg-white ring-1 ring-zinc-200/80 dark:bg-night dark:ring-white/10">
        <Navbar scrollRoot={scrollBox} bind:menuOpen brand={brand} start={navStart} end={navEnd} menu={navMenu} />
        <div class="space-y-4 px-6 pt-4 pb-10">
          {#each Array(8) as _, i (i)}
            <div class="h-24 rounded-2xl bg-gradient-to-br from-violet-200/70 to-cyan-100 dark:from-violet-500/20 dark:to-cyan-500/10"></div>
          {/each}
        </div>
      </div>
      <p class="mt-2 text-sm text-gray-600 dark:text-zinc-400">Menü: {menuOpen ? 'offen' : 'zu'} · Darstellung: {({ light: 'Hell', system: 'System', dark: 'Dunkel' })[theme]}</p>
    </div>
  </div>
</Specimen>

<Specimen id="mirage/nav-dropdown">
  <div class="flex min-h-80 flex-wrap items-start gap-3">
    <NavDropdown label="Telefon" icon="mobile-screen" items={productItems} />
    <NavDropdown label="Desktop" icon="desktop" items={serviceItems} align="center" />
    <NavDropdown label="Offen" icon="folder-open" items={serviceItems} open />
  </div>
</Specimen>

<Specimen id="mirage/nav-dropdown-item">
  <div role="menu" aria-label="Muster" class="flex max-w-xs flex-col gap-2 rounded-xl bg-white px-3.5 py-4 text-sm shadow-xl ring-1 shadow-black/5 ring-zinc-200/80 dark:bg-mirage dark:text-white dark:ring-zinc-700/70">
    {#each productItems as item (item.title)}
      <NavDropdownItem {...item} />
    {/each}
  </div>
</Specimen>

<Specimen id="mirage/nav-pill">
  <div class="flex flex-wrap items-center gap-2.5">
    <NavPill href="#">Angebot</NavPill>
    <NavPill href="#" active>Aktiv</NavPill>
    <NavPill href="#" disabled>Deaktiviert</NavPill>
    <NavPill href="#" desktopOnly>Erst ab lg</NavPill>
  </div>
</Specimen>

<Specimen id="mirage/nav-hint">
  <NavHint>Jetzt unterstützen</NavHint>
</Specimen>

<Specimen id="mirage/nav-cta">
  <div class="flex flex-wrap items-center gap-5">
    <NavCta href="#">Wolke</NavCta>
    <NavCta href="#" size="lg">Wolke öffnen</NavCta>
  </div>
</Specimen>

<Specimen id="mirage/nav-search">
  <div class="flex flex-wrap items-center gap-4">
    <NavSearch hotkey onclick={() => (searchCount += 1)} />
    <NavSearch label="Doku durchsuchen" shortcut="" />
    <span class="text-sm text-gray-600 dark:text-zinc-400">Aufgerufen: {searchCount} (auch mit Strg+K)</span>
  </div>
</Specimen>

<Specimen id="mirage/nav-arrow">
  <div class="flex flex-wrap items-center gap-6 text-gray-800 dark:text-white">
    <NavArrow class="size-3" />
    <NavArrow class="size-4" />
    <NavArrow class="size-6 text-violet-500" />
    <NavArrow class="size-8 text-cyan-500" flip />
  </div>
</Specimen>

<Specimen id="mirage/hamburger-toggle">
  <div class="flex items-center gap-6">
    <HamburgerToggle open={hamburger} onclick={() => (hamburger = !hamburger)} />
    <span class="text-sm text-gray-600 dark:text-zinc-400">{hamburger ? 'offen' : 'zu'} (antippen)</span>
    <HamburgerToggle open label="Offen" />
  </div>
</Specimen>

<Specimen id="mirage/mobile-menu">
  <div bind:this={soloAnchor} class="flex items-center justify-between rounded-xl bg-white/60 px-4 py-3 ring-1 ring-zinc-200/80 dark:bg-black/30 dark:ring-white/10">
    <span class="text-sm text-gray-600 dark:text-zinc-400">Glasblatt: {soloOpen ? 'offen' : 'zu'}. Escape oder Klick daneben schließt.</span>
    <HamburgerToggle bind:element={soloTrigger} open={soloOpen} popovertarget={soloId} />
  </div>
  <MobileMenu id={soloId} bind:open={soloOpen} anchor={soloAnchor} trigger={soloTrigger} links={menuLinks}>
    {#snippet tools()}
      <NavSearch />
      <ThemeSwitch value={theme} onchange={(value) => (theme = value)} />
    {/snippet}
    {#snippet cta()}
      <NavCta href="#" size="lg">Wolke</NavCta>
    {/snippet}
  </MobileMenu>
</Specimen>

<Specimen id="mirage/mobile-menu-link">
  <div class="@container">
    <div class="grid max-w-md grid-cols-2 @max-[15.25rem]:grid-cols-1 rounded-2xl bg-gray-200/50 px-6 py-4 text-xl ring-1 ring-gray-200/80 dark:bg-black/50 dark:text-white dark:ring-gray-700/70">
      <MobileMenuLink label="Start" active icon="house" />
      <MobileMenuLink label="Neuigkeiten" />
      <MobileMenuLink label="Lernen" badge="Neu" />
      <MobileMenuLink label="Hilfe" />
    </div>
  </div>
</Specimen>

<Specimen id="mirage/theme-switch">
  <div class="flex flex-wrap items-center gap-4">
    <ThemeSwitch value={theme} onchange={(value) => (theme = value)} />
    <span class="text-sm text-gray-600 dark:text-zinc-400">Wert von außen: {({ light: 'Hell', system: 'System', dark: 'Dunkel' })[theme]}</span>
  </div>
</Specimen>

<Specimen id="mirage/segmented">
  <div class="flex flex-wrap items-center gap-6">
    <Segmented
      label="Abrechnung"
      bind:value={billing}
      options={[
        { value: 'monthly', label: 'Monatlich' },
        { value: 'yearly', label: 'Jährlich', badge: '-20 %' },
      ]}
    />
    <Segmented
      label="Ansicht"
      value="list"
      options={[
        { value: 'grid', label: 'Raster' },
        { value: 'list', label: 'Liste' },
        { value: 'map', label: 'Karte', disabled: true },
      ]}
    />
    <span class="text-sm text-gray-600 dark:text-zinc-400">Gewählt: {billing === 'monthly' ? 'Monatlich' : 'Jährlich'}</span>
  </div>
</Specimen>

<Specimen id="mirage/platform-tabs">
  <PlatformTabs
    caption="Ich möchte bauen ..."
    bind:value={platform}
    tabs={[
      { value: 'mobile', label: 'Telefon-App', accent: 'cyan' },
      { value: 'desktop', label: 'Desktop-App', accent: 'violet' },
    ]}
  />
  <p class="mt-4 text-center text-sm text-gray-600 dark:text-zinc-400">Gewählt: {platform === 'mobile' ? 'Telefon-App' : 'Desktop-App'}</p>
</Specimen>

<Specimen id="mirage/tabs">
  <Tabs
    label="Projektansicht"
    bind:value={tab}
    tabs={[
      { value: 'overview', label: 'Überblick', icon: 'house' },
      { value: 'files', label: 'Dateien', icon: 'folder' },
      { value: 'settings', label: 'Einstellungen', icon: 'gear' },
      { value: 'archive', label: 'Archiv', disabled: true },
    ]}
  >
    {#snippet panel(current)}
      <p class="text-sm leading-relaxed text-gray-600 dark:text-zinc-400">Inhalt des Reiters "{current.label}". Pfeiltasten wechseln, deaktivierte werden übersprungen.</p>
    {/snippet}
  </Tabs>
</Specimen>

<Specimen id="mirage/breadcrumb">
  <div class="space-y-3">
    <Breadcrumb items={[{ label: 'Start', href: '#' }, { label: 'Handbuch', href: '#' }, { label: 'Einrichten' }]} />
    <Breadcrumb items={[{ label: 'Start', href: '#' }, { label: 'Neuigkeiten', href: '#' }, { label: '2026', href: '#' }, { label: 'Ein langer Beitragstitel' }]} />
  </div>
</Specimen>

<Specimen id="mirage/pagination">
  <div class="space-y-4">
    <Pagination bind:page pages={12} />
    <Pagination page={1} pages={3} />
    <p class="text-sm text-gray-600 dark:text-zinc-400">Seite {page} von 12</p>
  </div>
</Specimen>

<Specimen id="mirage/pagination-simple">
  <div class="max-w-xl">
    <Pagination variant="simple" bind:page={blogPage} pages={4} />
  </div>
</Specimen>

<Specimen id="mirage/stepper">
  <div class="space-y-8">
    <Stepper
      current={step}
      onselect={(i) => (step = i)}
      steps={[
        { label: 'Konto', description: 'Name und Ort' },
        { label: 'Projekt', description: 'Titel wählen' },
        { label: 'Bausteine', description: 'Auswahl treffen' },
        { label: 'Fertig' },
      ]}
    />
    <div class="flex flex-wrap gap-2">
      <button type="button" class="rounded-full bg-zinc-200/60 px-3 py-2 text-sm transition hover:bg-zinc-200 dark:bg-slate-950/30 dark:hover:bg-cloud/70" onclick={() => (step = Math.max(0, step - 1))}>Zurück</button>
      <button type="button" class="rounded-full bg-zinc-200/60 px-3 py-2 text-sm transition hover:bg-zinc-200 dark:bg-slate-950/30 dark:hover:bg-cloud/70" onclick={() => (step = Math.min(3, step + 1))}>Weiter</button>
    </div>
    <div class="max-w-xs">
      <Stepper orientation="vertical" current={1} steps={[{ label: 'Angemeldet', description: 'vor zwei Tagen' }, { label: 'In Prüfung', description: 'läuft gerade' }, { label: 'Freigegeben' }]} />
    </div>
  </div>
</Specimen>

<Specimen id="mirage/docs-sidebar">
  <div class="max-w-[18rem]">
    <DocsSidebar groups={docsGroups} />
  </div>
</Specimen>

<Specimen id="mirage/docs-platform-card">
  <div class="max-w-[18rem]">
    <DocsPlatformCard title="Doku für Telefone" from="Telefon" to="Desktop" icon="mobile-screen" />
  </div>
</Specimen>

<Specimen id="mirage/docs-mobile-menu">
  <div class="max-w-md">
    <DocsMobileMenu hint="für Telefone">
      <DocsSidebar groups={docsGroups} />
    </DocsMobileMenu>
  </div>
</Specimen>

<Specimen id="mirage/docs-toc">
  <div class="flex flex-wrap items-start gap-8">
    <div class="min-h-72 w-72">
      <p class={caption}>Feste Liste</p>
      <DocsToc sticky={false} items={tocItems} open />
    </div>
    <div class="min-h-72 w-72">
      <p class={caption}>Aus dem Artikel gelesen</p>
      <DocsToc sticky={false} source={tocSource} />
      <div bind:this={tocSource} class="hidden">
        <h2 id="muster-gelesen-1">Paket einbinden</h2>
        <h3 id="muster-gelesen-2">Abhängigkeiten</h3>
        <h2 id="muster-gelesen-3">Starten</h2>
      </div>
    </div>
  </div>
</Specimen>

<Specimen id="mirage/docs-pager">
  <DocsPager prev={{ href: '#', title: 'Umgebung einrichten' }} next={{ href: '#', title: 'Einstellungen' }} editHref="#" />
  <DocsPager next={{ href: '#', title: 'Schnellstart' }} />
</Specimen>

<Specimen id="mirage/docs-layout" bleed>
  <div class="bg-white py-4 dark:bg-night">
    <DocsLayout as="div" menuHint="für Telefone">
      {#snippet navTop()}
        <DocsPlatformCard title="Doku für Telefone" from="Telefon" to="Desktop" icon="mobile-screen" />
      {/snippet}
      {#snippet nav()}
        <DocsSidebar groups={docsGroups} />
      {/snippet}
      {#snippet meta()}
        <div class="space-y-3 text-sm">
          <div class="flex items-center gap-1.5 opacity-60">Version 3</div>
          <div class="mt-3 max-w-52 border-t border-t-black/20 pt-5 dark:border-t-white/15">
            <div class="rounded-2xl bg-gray-100 p-4 text-center dark:bg-mirage">Hinweisfläche</div>
          </div>
        </div>
      {/snippet}
      <div class="mt-3">
        <div class="flex flex-wrap items-center gap-x-3 gap-y-2"><h1 class="min-w-0 text-4xl font-semibold">Einrichten</h1></div>
        <hr class="mt-4 dark:border-gray-700" />
      </div>
      <DocsToc sticky={false} items={tocItems} />
      <div class="space-y-4 leading-7 text-gray-600 dark:text-gray-400">
        <h2 id="muster-abschnitt-1" class="text-xl font-bold text-gray-800 dark:text-white">Paket einbinden</h2>
        <p>Ein kurzer Hinweistext beschreibt den ersten Schritt. Die Navigation links klebt ab lg, die Meta-Spalte steht ab xl rechts.</p>
        <h3 id="muster-abschnitt-2" class="text-lg font-semibold text-gray-800 dark:text-white">Hinweise für den Rechner</h3>
        <p>Unter lg klappt das Doku-Menü über dem Artikel auf, die Meta-Teile wandern unter den Artikel.</p>
        <h2 id="muster-abschnitt-3" class="text-xl font-bold text-gray-800 dark:text-white">Einrichtung starten</h2>
        <p>Weiterer Text in Lesebreite.</p>
        <h3 id="muster-abschnitt-4" class="text-lg font-semibold text-gray-800 dark:text-white">Auf dem Gerät testen</h3>
        <p>Letzter Abschnitt vor den Weiter-Karten.</p>
      </div>
      <DocsPager prev={{ href: '#', title: 'Umgebung einrichten' }} next={{ href: '#', title: 'Einstellungen' }} editHref="#" />
    </DocsLayout>
  </div>
</Specimen>

<Specimen id="mirage/footer" bleed>
  <div class="bg-white dark:bg-night">
    <Footer columns={footerColumns} social={footerSocial} legal={footerLegal} note="2026 Musterprojekt" onnewsletter={() => {}}>
      {#snippet brand()}
        <a href="#top" class="flex items-center gap-2 text-lg font-semibold tracking-tight" aria-label="Zur Startseite">
          <span class="grid size-6 place-items-center rounded-lg bg-gradient-to-br from-violet-400 to-cyan-400 text-xs font-bold text-white" aria-hidden="true">M</span>
          Marke
        </a>
      {/snippet}
      {#snippet newsletter()}
        Monatlich ein kurzer Brief mit <b class="font-semibold">Neuigkeiten</b> und Hinweisen zum Projekt.
      {/snippet}
    </Footer>
  </div>
</Specimen>

<Specimen id="mirage/footer-column">
  <div class="flex flex-wrap gap-10">
    <FooterColumn title="Entdecken" links={footerColumns[0].links} wide />
    <FooterColumn title="Telefon" links={footerColumns[1].links} />
  </div>
</Specimen>

<Specimen id="mirage/footer-newsletter">
  <FooterNewsletter>Monatlich ein kurzer Brief mit <b class="font-semibold">Neuigkeiten</b> und Hinweisen.</FooterNewsletter>
</Specimen>

<Specimen id="mirage/footer-social-link">
  <div class="flex flex-wrap items-center gap-x-3 gap-y-2">
    {#each footerSocial as item (item.label)}
      <FooterSocialLink {...item} />
    {/each}
  </div>
</Specimen>

<Specimen id="mirage/footer-legal-link">
  <div class="flex flex-wrap items-center gap-2 text-sm">
    <FooterLegalLink>Datenschutz</FooterLegalLink>
    <div class="h-3 w-0.5 bg-gray-300 dark:bg-seam" role="presentation"></div>
    <FooterLegalLink>Nutzungsbedingungen</FooterLegalLink>
  </div>
</Specimen>

<Specimen id="mirage/footer-divider">
  <FooterDivider />
</Specimen>
