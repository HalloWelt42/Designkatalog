<script>
  import {
    Badge,
    Chip,
    Counter,
    StatusDot,
    Stat,
    Surface,
    Icon,
    Button,
    IconButton,
    FileKind,
    Card,
    Avatar,
    ListGroup,
    Accordion,
    Collapse,
    MediaObject,
    Histogram,
    LevelMeter,
    ToggleButton,
    Grid,
    STAT_ROW,
    HEADLINE,
  } from '@designkatalog/atelier';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import Specimen from '../Specimen.svelte';

  const caption = 'text-at-status text-at-text-3';
  let chips = $state(['Ebene Buch', 'Luminanz 40 bis 80 %', 'Weiche Kante 4 px']);

  // Karte
  let chosenCard = $state('offline');
  const cards = [
    { id: 'offline', title: 'Offline-Wissen Titelbild', bild: 'b3', meta: '5 Ebenen · aus der Bildablage · heute 14:32', marks: [['akzent', 'newspaper', 'Artikelbild'], ['neutral', 'sliders', 'Profi']] },
    { id: 'speicher', title: 'Speicherpreise Grafik', bild: 'b2', meta: '7 Ebenen · gestern 18:05', marks: [['neutral', 'diagram-project', 'Grafik mit Beschriftung']] },
    { id: 'werkstatt', title: 'Werkstatt Stimmungsbild', bild: 'b4', meta: '4 Ebenen · 28.10.2026', marks: [['akzent', 'camera', 'Foto aufbereiten'], ['flieder', 'server', 'Leitstelle']] },
  ];

  // Listengruppe
  let step = $state('licht');
  const history = [
    { id: 'zuschnitt', label: 'Zugeschnitten auf 1200 x 630', icon: 'crop-simple', meta: '14:20' },
    { id: 'farbe', label: 'Farbe: Sättigung +10', icon: 'droplet', meta: '14:22' },
    { id: 'maske', label: 'Hintergrund entfernt (Maske)', icon: 'scissors', meta: '14:24' },
    { id: 'pfeil', label: 'Pfeil gezogen', icon: 'arrow-right', meta: '14:29' },
    { id: 'licht', label: 'Licht: Helligkeit +12', icon: 'sun', meta: '14:32' },
    { id: 'text', label: 'Text "Offline wissen"', icon: 'font', meta: '14:35', muted: true },
  ];
  let mask = $state('buch');
  const masks = [
    { id: 'buch', label: 'Buch', sub: '3 Bausteine · 2-mal verwendet' },
    { id: 'himmel', label: 'Hintergrund weich', sub: '1 Baustein · 1-mal verwendet' },
    { id: 'ki', label: 'Globus (Leitstelle)', sub: 'Erst mit Verbindung zur Leitstelle', disabled: true, reason: 'Leitstelle nicht erreichbar' },
  ];

  // Akkordeon
  let openCats = $state(['weich']);
  let filter = $state('gauss');
  const categories = [
    { id: 'weich', title: 'Weichzeichnen', count: 4, filters: [['gauss', 'Gaußscher Weichzeichner'], ['bewegung', 'Bewegungsunschärfe'], ['radial', 'Radial'], ['flaeche', 'Fläche']] },
    { id: 'schaerfe', title: 'Schärfen', count: 2, filters: [['unscharf', 'Unscharf maskieren'], ['hochpass', 'Hochpass']] },
    { id: 'rauschen', title: 'Rauschen', count: 3, filters: [['hinzu', 'Hinzufügen'], ['entfernen', 'Entfernen'], ['median', 'Median']] },
    { id: 'ki', title: 'Leitstelle', count: 2, disabled: true, reason: 'Erst mit Verbindung zur Leitstelle', filters: [] },
  ];

  // Aufklapper
  let navOpen = $state(true);
  let infoOpen = $state(false);

  // Histogramm: Verteilung mit zwei Bergen wie im Foto
  const hist = Array.from({ length: 64 }, (_, i) => {
    const x = i / 63;
    return 4 + 70 * Math.exp(-((x - 0.32) ** 2) / 0.02) + 92 * Math.exp(-((x - 0.78) ** 2) / 0.012) + 10 * Math.exp(-((x - 0.05) ** 2) / 0.002);
  });

  // ---------- Pegelanzeige ----------
  let pegelLaeuft = $state(false);
  let pegel = $state([-14.2, -9.6]);
  let pegelSpitze = $state([false, false]);
  $effect(() => {
    if (!pegelLaeuft) return;
    const start = performance.now();
    let id = requestAnimationFrame(function schritt(jetzt) {
      const t = (jetzt - start) / 1000;
      const welle = (k) => -20 + 14 * Math.abs(Math.sin(t * (2.1 + k) + k)) + 6 * Math.sin(t * 9.3 * (1 + k)) + (Math.sin(t * 0.7) > 0.96 ? 22 : 0);
      pegel = [welle(0), welle(0.4)];
      id = requestAnimationFrame(schritt);
    });
    return () => cancelAnimationFrame(id);
  });
</script>

<Specimen id="atelier/badge">
  <div class="space-y-4">
    <div class="flex flex-wrap items-center gap-at-l8">
      <Badge>Profi</Badge>
      <Badge tone="akzent" icon="star">Vorgabe</Badge>
      <Badge tone="flieder" icon="server">Leitstelle</Badge>
      <Badge tone="gut" icon="cloud-arrow-up">Gesichert</Badge>
      <Badge tone="warn" icon="triangle-exclamation">Verbindung gestört</Badge>
      <Badge tone="gefahr" icon="circle-exclamation">Fehlgeschlagen</Badge>
      <Badge tone="info" icon="circle-info">Neu</Badge>
    </div>
    <div class="flex flex-wrap items-center gap-at-l12">
      <Badge plain icon="microchip">Im Browser</Badge>
      <Badge plain tone="flieder" icon="server">Leitstelle</Badge>
      <Badge plain tone="gut" icon="cloud-arrow-up">Gesichert 14:32</Badge>
      <span class={caption}>ohne Fläche als Rechenort und Zustand</span>
    </div>
  </div>
</Specimen>

<Specimen id="atelier/chip">
  <div class="space-y-3">
    <div class="flex flex-wrap items-center gap-at-l4">
      {#each chips as chip (chip)}
        <Chip label={chip} onremove={() => (chips = chips.filter((c) => c !== chip))} />
      {/each}
      {#if !chips.length}<span class={caption}>Alle Bausteine entfernt</span>{/if}
    </div>
    <div class="flex flex-wrap items-center gap-at-l4">
      <Chip label="Weichzeichnen" icon="droplet" />
      <Chip label="Schärfen" />
      <Chip label="Rauschen" />
      <span class={caption}>ohne Entfernen</span>
    </div>
  </div>
</Specimen>

<Specimen id="atelier/counter">
  <div class="flex flex-wrap items-center gap-8">
    <span class="flex items-center gap-at-l6">Ebenen <Counter value={7} tone="leise" /></span>
    <span class="flex items-center gap-at-l6">Pixel <Counter value={756000} /></span>
    <span class="flex items-center gap-at-l6">Zoom <Counter value="62 %" tone="stark" /></span>
    <span class="flex items-center gap-at-l6">Varianten <Counter value={2} tone="akzent" /></span>
    <span class="flex items-center gap-at-l6">Projekte <Counter value={12} boxed label="Projekte" /></span>
  </div>
</Specimen>

<Specimen id="atelier/status-dot">
  <div class="space-y-4">
    <div class="flex h-at-status items-center gap-at-l10 bg-at-leiste px-at-l10 text-at-status text-at-text-2 shadow-[0_-1px_0_var(--at-rand)]">
      <StatusDot tone="gut">Kellerwolke</StatusDot>
      <StatusDot tone="gut">Bildablage</StatusDot>
      <StatusDot tone="flieder">Leitstelle rechnet</StatusDot>
      <StatusDot tone="warn">Verbindung langsam</StatusDot>
      <StatusDot tone="gefahr">Getrennt</StatusDot>
      <StatusDot tone="aus">Aus</StatusDot>
    </div>
    <p class="flex items-center gap-at-l8 text-at-basis text-at-text-2"><StatusDot tone="gut" label="verbunden" /> ohne Wort: Name als Hinweis und für Vorleser</p>
  </div>
</Specimen>

<Specimen id="atelier/stat">
  <div class="space-y-4">
    <div class={STAT_ROW}>
      <Stat label="Breite" value={1200} unit="px" />
      <Stat label="Höhe" value={630} unit="px" />
      <Stat label="Ebenen" value={7} />
      <Stat label="Zoom" value={62} unit="%" tone="akzent" />
      <Stat label="Auftrag" value="2 von 4" tone="flieder" />
      <Stat label="Speicher frei" value={8.4} unit="GB" tone="gut" />
      <Stat label="Mittelwert" value={null} />
    </div>
    <Surface class="w-at-tafel max-w-full px-at-l8 py-at-l6">
      <p class={[HEADLINE, 'mb-2 flex items-center gap-at-l6']}><Icon name="chart-area" />In der Tafel</p>
      <div class="grid grid-cols-2 gap-at-l4">
        <Stat label="Mittel" value={118.4} />
        <Stat label="Abweichung" value={52.1} tone="warn" />
      </div>
    </Surface>
  </div>
</Specimen>

<Specimen id="atelier/file-kind">
  <div class="space-y-4">
    <div class="flex flex-wrap items-center gap-at-l6">
      {#each ['Titelbild.atl', 'Buch.jpg', 'Vorspann.mp4', 'Sprecher.wav', 'Bericht.pdf', 'Preise.csv', 'Vortrag.odp', 'Sicherung.zip', 'gestaltung.toml', 'Notiz'] as name (name)}
        <FileKind {name} />
      {/each}
      <FileKind art="ordner" name="Projekte" />
    </div>
    <div class="flex flex-wrap items-center gap-at-l12 text-at-basis">
      <span class="flex items-center gap-at-l6"><FileKind name="Buch.jpg" iconOnly /> Buch.jpg</span>
      <span class="flex items-center gap-at-l6"><FileKind name="Sprecher.wav" iconOnly /> Sprecher.wav</span>
      <span class="flex items-center gap-at-l6"><FileKind art="ordner" iconOnly /> Projekte</span>
      <FileKind name="Preise.csv" plain />
      <span class={caption}>nur Symbol, ohne Fläche</span>
    </div>
  </div>
</Specimen>

<Specimen id="atelier/card">
  <div class="space-y-3">
    <Grid min={12} gap={8}>
      <Card variant="neu" title="Neues Projekt" meta="Hochladen, aus der Bildablage oder leere Fläche" onclick={() => (chosenCard = 'neu')} />
      {#each cards as card (card.id)}
        <Card title={card.title} meta={card.meta} selected={chosenCard === card.id} onclick={() => (chosenCard = card.id)}>
          {#snippet cover()}<Bild bild={bildFuer(card.bild)} class="size-full object-cover" />{/snippet}
          {#snippet badges()}
            {#each card.marks as [tone, icon, text] (text)}<Badge tone={tone} {icon}>{text}</Badge>{/each}
          {/snippet}
        </Card>
      {/each}
    </Grid>
    <Grid min={12} gap={8}>
      <Card title="Ohne Vorschaubild" meta="Noch nicht berechnet">
        {#snippet footer()}<Button size="sm" icon="rotate">Neu berechnen</Button>{/snippet}
      </Card>
      <Card title="Nur Anzeige: Laptop freigestellt" meta="2 Ebenen · 02.11.2026">
        {#snippet cover()}<Bild bild={bildFuer('pl1')} class="size-full object-cover" />{/snippet}
        {#snippet footer()}<Button size="sm" icon="folder-open" iconVariant="regular">Öffnen</Button><Button size="sm" variant="quiet" icon="share-from-square">Weitergeben</Button>{/snippet}
      </Card>
    </Grid>
    <p class={caption}>Gewählt: {chosenCard === 'neu' ? 'Neues Projekt' : cards.find((c) => c.id === chosenCard)?.title}</p>
  </div>
</Specimen>

<Specimen id="atelier/avatar">
  <div class="space-y-4">
    <div class="flex flex-wrap items-center gap-at-l12">
      <Avatar name="Admin" size="sm" />
      <Avatar name="Admin" />
      <Avatar name="Admin Besitzer" size="lg" />
      <Avatar name="Gast Zugang" tone="neutral" />
      <Avatar name="Leitstelle" tone="flieder" status="flieder" statusLabel="rechnet" size="lg" />
      <Avatar name="Bildablage" tone="neutral" status="gut" statusLabel="verbunden" size="lg" />
      <Avatar name="Archiv" tone="neutral" status="gefahr" statusLabel="nicht erreichbar" />
      <Avatar name="Bildkonto" size="lg">
        {#snippet bild()}<Bild bild={bildFuer('b5')} class="size-full object-cover" />{/snippet}
      </Avatar>
    </div>
    <div class="flex w-at-tafel max-w-full items-center gap-at-l8 bg-at-leiste px-at-l8 py-at-l6 shadow-[0_0_0_1px_var(--at-rand)]">
      <Avatar name="Admin" size="lg" />
      <span class="min-w-0 flex-1"><b class="block font-semibold">admin</b><span class="text-at-einheit text-at-text-3">Besitzer</span></span>
      <IconButton label="Abmelden" icon="arrow-right-from-bracket" />
    </div>
  </div>
</Specimen>

<Specimen id="atelier/list-group">
  <Grid cols={{ base: 1, '@xl': 3 }} gap={12}>
    <div class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l4">
      <p class={HEADLINE}>Verlauf in der Tafel</p>
      <Surface class="py-at-l4">
        <ListGroup items={history} bind:selected={step} variant="tafel" label="Verlauf" />
      </Surface>
      <p class={caption}>Gewählt: {history.find((h) => h.id === step)?.label}</p>
    </div>
    <div class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l4">
      <p class={HEADLINE}>Masken im Feld</p>
      <Surface class="px-at-l8 py-at-l6">
        <ListGroup items={masks} bind:selected={mask} label="Masken">
          {#snippet media(item)}<span class="block h-[calc(1.125rem*var(--at-faktor))] w-[calc(1.375rem*var(--at-faktor))] border border-at-rand bg-[linear-gradient(90deg,#000_0_30%,#fff_30%_70%,#000_70%)]" aria-hidden="true"></span>{/snippet}
        </ListGroup>
      </Surface>
    </div>
    <div class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l4">
      <p class={HEADLINE}>Nur Anzeige</p>
      <Surface class="px-at-l8 py-at-l6">
        <ListGroup label="Verbindungen" items={[
          { id: 'kw', label: 'Kellerwolke', icon: 'cloud', meta: '12 ms' },
          { id: 'ba', label: 'Bildablage', icon: 'images', meta: '18 ms' },
          { id: 'ls', label: 'Leitstelle', icon: 'server', meta: 'getrennt', muted: true },
        ]} />
      </Surface>
    </div>
  </Grid>
</Specimen>

<Specimen id="atelier/accordion">
  <Grid cols={{ base: 1, '@lg': 2 }} gap={12}>
    <div class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l4">
      <Accordion items={categories} bind:open={openCats}>
        {#snippet panel(cat)}
          {#each cat.filters as [id, name] (id)}
            <ToggleButton size="sm" pressed={filter === id} onchange={() => (filter = id)}>{name}</ToggleButton>
          {/each}
        {/snippet}
      </Accordion>
      <p class={caption}>Offen: {openCats.map((id) => categories.find((c) => c.id === id)?.title).join(', ') || 'keine'}</p>
    </div>
    <div class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l4">
      <Accordion items={categories.slice(0, 3)} open={['schaerfe']} multiple={false}>
        {#snippet panel(cat)}<p class="text-at-status text-at-text-2">{cat.filters.map((f) => f[1]).join(', ')}</p>{/snippet}
      </Accordion>
      <p class={caption}>nur eines offen</p>
    </div>
  </Grid>
</Specimen>

<Specimen id="atelier/collapse">
  <div class="grid grid-cols-[minmax(0,1fr)] w-at-tafel max-w-full gap-px bg-at-rand">
    <Collapse title="Navigator" bind:open={navOpen}>
      <div class="aspect-[1200/630] overflow-hidden border border-at-rand"><Bild bild={bildFuer('b3')} class="size-full object-cover" /></div>
    </Collapse>
    <Collapse title="Info" icon="circle-info" bind:open={infoOpen}>
      <p class="text-at-status text-at-text-2">R 214 · G 132 · B 58</p>
    </Collapse>
    <Collapse title="Leitstelle" icon="server" open={false} disabled reason="Erst mit Verbindung zur Leitstelle">
      <p>nicht erreichbar</p>
    </Collapse>
  </div>
  <p class={['mt-2', caption]}>Navigator {navOpen ? 'offen' : 'eingeklappt'}, Info {infoOpen ? 'offen' : 'eingeklappt'}</p>
</Specimen>

<Specimen id="atelier/media-object">
  <Grid cols={{ base: 1, '@lg': 2 }} gap={12}>
    <div class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l4">
      <p class={HEADLINE}>Aufträge (klein)</p>
      <div class="flex flex-col border border-at-rand bg-at-feld [&>*+*]:border-t [&>*+*]:border-at-rand">
        <MediaObject size="klein" title="Buchseiten leuchten lassen" sub="2 Varianten">
          {#snippet media()}<Bild bild={bildFuer('b3')} class="size-full object-cover" />{/snippet}
          {#snippet aside()}<span class="font-at-zahl">14:41</span>{/snippet}
        </MediaObject>
        <MediaObject size="klein" title="Globus schärfer" sub="verworfen">
          {#snippet media()}<Bild bild={bildFuer('n9')} class="size-full object-cover" />{/snippet}
          {#snippet aside()}<span class="font-at-zahl">14:12</span>{/snippet}
        </MediaObject>
        <MediaObject size="klein" title="Hintergrund entfernen" sub="übernommen" selected>
          {#snippet media()}<Bild bild={bildFuer('b4')} class="size-full object-cover" />{/snippet}
          {#snippet aside()}<span class="font-at-zahl">13:58</span>{/snippet}
        </MediaObject>
      </div>
    </div>
    <div class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l4">
      <p class={HEADLINE}>Schnappschuss (mittel) und Maske (groß)</p>
      <Surface class="grid grid-cols-[minmax(0,1fr)] gap-at-l4 py-at-l4">
        <MediaObject title="Geöffnet aus der Bildablage" strong>
          {#snippet media()}<Bild bild={bildFuer('b3')} class="size-full object-cover" />{/snippet}
        </MediaObject>
        <MediaObject size="gross" title="Buch" sub="3 Bausteine · 2-mal verwendet">
          {#snippet media()}<span class="block size-full bg-[linear-gradient(90deg,#000_0_32%,#fff_32%_76%,#000_76%)]"></span>{/snippet}
          {#snippet aside()}<IconButton label="Maske bearbeiten" icon="pen" size="xs" />{/snippet}
        </MediaObject>
        <MediaObject title="Ohne Vorschau.atl" sub="Vorschau fehlt" icon="file-image" />
      </Surface>
    </div>
  </Grid>
</Specimen>

<Specimen id="atelier/histogram">
  <Grid cols={{ base: 1, '@xl': 3 }} gap={12}>
    <Surface class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l4 px-at-l8 py-at-l6">
      <p class={HEADLINE}>Luminanz</p>
      <Histogram values={hist} label="Histogramm der Luminanz" stats={{ mittel: 118.4, abweichung: 61.2, zentral: 104 }} />
    </Surface>
    <Surface class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l4 px-at-l8 py-at-l6">
      <p class={HEADLINE}>Groß, ohne Kennwerte</p>
      <Histogram values={hist.map((v, i) => v * (0.7 + 0.3 * Math.cos(i / 9)))} height="gross" label="Histogramm Rot" />
    </Surface>
    <Surface class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l6 px-at-l8 py-at-l6">
      <p class={HEADLINE}>Leer und lädt</p>
      <Histogram />
      <Histogram loading />
    </Surface>
  </Grid>
</Specimen>

<Specimen id="atelier/level-meter">
  <Grid cols={{ base: 1, '@xl': 2 }} gap={12}>
    <Surface class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l8 px-at-l8 py-at-l6">
      <p class={HEADLINE}>Senkrecht, Stereo</p>
      <div class="flex flex-wrap items-end gap-at-l12">
        <div class="grid grid-cols-[minmax(0,1fr)] justify-items-center gap-at-l4">
          <LevelMeter values={pegel} labels={['L', 'R']} label="Pegel Summe" scale readout bind:clipped={pegelSpitze} />
          <span class="text-at-einheit text-at-text-3">mit Skala</span>
        </div>
        <div class="grid grid-cols-[minmax(0,1fr)] justify-items-center gap-at-l4">
          <LevelMeter values={[2.4, -3.1]} labels={['L', 'R']} label="Pegel Sprecher" readout />
          <span class="text-at-einheit text-at-text-3">übersteuert</span>
        </div>
        <div class="grid grid-cols-[minmax(0,1fr)] justify-items-center gap-at-l4">
          <LevelMeter values={[-Infinity, -Infinity]} labels={['L', 'R']} label="Pegel Musik" readout />
          <span class="text-at-einheit text-at-text-3">still</span>
        </div>
        <div class="grid grid-cols-[minmax(0,1fr)] justify-items-center gap-at-l4">
          <LevelMeter values={[-22]} label="Pegel Titel" size="sm" length={80} />
          <span class="text-at-einheit text-at-text-3">klein, mono</span>
        </div>
      </div>
      <div class="flex flex-wrap items-center gap-at-l6">
        <ToggleButton bind:pressed={pegelLaeuft} icon={pegelLaeuft ? 'pause' : 'play'}>{pegelLaeuft ? 'Anhalten' : 'Abspielen'}</ToggleButton>
        <span class="text-at-status text-at-text-3">{pegelSpitze.some(Boolean) ? 'Summe übersteuert: Lampe klicken löscht' : 'Spitze hält 1,5 s, dann fällt sie'}</span>
      </div>
    </Surface>
    <Surface class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l8 px-at-l8 py-at-l6">
      <p class={HEADLINE}>Waagrecht</p>
      <LevelMeter values={pegel} labels={['L', 'R']} orientation="horizontal" label="Pegel Summe waagrecht" scale readout />
      <LevelMeter values={[-6.5, -30]} labels={['L', 'R']} orientation="horizontal" size="sm" label="Pegel Vorhören" />
    </Surface>
  </Grid>
</Specimen>
