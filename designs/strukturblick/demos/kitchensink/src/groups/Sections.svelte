<script>
  // Muster der Gruppe Sections: je Kennung ein Specimen-Block. Bauteile aus @designkatalog/strukturblick importieren.
  // Abschnitte bestehen nur aus vorhandenen Bauteilen; Inhalte neutral (keine echten Personen, keine erfundenen Angebote).
  import {
    Announcement, Hero, Marquee, FeatureGrid, LogoCloud, Testimonials, Pricing, CallToAction, Faq, Button, Link, Grid, Badge,
  } from '@designkatalog/strukturblick';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import Specimen from '../Specimen.svelte';

  // Ankündigung: Schließen blendet das Band aus, der Knopf holt es zurück
  let bandOffen = $state(true);

  // Laufband: angehalten oder laufend, deutsch angezeigt
  let angehalten = $state(false);
  const FORMATE = [
    { label: 'JSON', icon: 'file-code' },
    { label: 'CSV', icon: 'table' },
    { label: 'YAML', icon: 'file-lines' },
    { label: 'NDJSON', icon: 'bars' },
    { label: 'XML', icon: 'code' },
    { label: 'TOML', icon: 'sliders' },
    { label: 'SQL', icon: 'database' },
    { label: 'JSON Schema', icon: 'clipboard-check', tone: 'second' },
  ];
  const WERTE = [
    { label: '2.318 Zeilen', mono: true },
    { label: '12 Spalten', mono: true },
    { label: '3 Duplikate', mono: true, tone: 'warn' },
    { label: '0 Fehler', mono: true, tone: 'good' },
    { label: '184 Treffer', mono: true },
    { label: '58 verschiedene', mono: true },
    { label: '1 Schema', mono: true, tone: 'second' },
  ];

  const FUNKTIONEN = [
    { title: 'Baum', icon: 'folder-tree', text: 'Arbeitsplatz mit Pfad, Inspektor, Rückgängig und Verlauf.', href: '#el-strukturblick-feature-grid' },
    { title: 'Editor', icon: 'code', text: 'Syntaxfarben, Falten, Warnung und Fehler samt Diagnoseliste.', href: '#el-strukturblick-feature-grid' },
    { title: 'Tabelle', icon: 'table', text: 'Spaltenköpfe mit Typvorschlag und Profil, Zelle in Bearbeitung.', href: '#el-strukturblick-feature-grid' },
    { title: 'Statistik', icon: 'chart-column', text: 'Kennzahlen, Typverteilung, Feld-Profil und Histogramm.', href: '#el-strukturblick-feature-grid' },
    { title: 'Abfrage', icon: 'terminal', text: 'Ergebnis beim Tippen, Treffer im Baum markiert, als neues Dokument.' },
    { title: 'Validieren', icon: 'clipboard-check', text: 'Gegen ein Schema prüfen, Befunde mit Pfad und Sprung zur Fundstelle.' },
  ];
  const MIT_BILD = [
    { title: 'Ruhig ansehen', icon: 'eye', text: 'Ebene für Ebene lesen, ohne etwas zu verändern.', bild: 'b1' },
    { title: 'Ordnung finden', icon: 'table-cells', text: 'Raster und Spalten zeigen, was zusammengehört.', bild: 'b2' },
    { title: 'Werkzeuge nutzen', icon: 'screwdriver-wrench', text: 'Bereinigen, umwandeln und reparieren mit Vorschau.', bild: 'b4' },
  ];

  const ZEICHEN = [
    { label: 'Zeichen A', icon: 'cube', href: '#el-strukturblick-logo-cloud' },
    { label: 'Zeichen B', icon: 'layer-group' },
    { label: 'Zeichen C', icon: 'server' },
    { label: 'Zeichen D', icon: 'database' },
    { label: 'Zeichen E', icon: 'diagram-project' },
    { label: 'Zeichen F', icon: 'shapes' },
  ];

  const STIMMEN = [
    { quote: 'Die Vorschau vor jeder Massenänderung erspart mir das Nachrechnen.', initials: 'MK', role: 'Nutzer im Büro', note: 'arbeitet mit Tabellen' },
    { quote: 'Ähnliche Schreibweisen zusammenführen dauert jetzt Minuten statt eines Abends.', initials: 'JS', role: 'Datenpflege im Verein' },
    { quote: 'Alles bleibt im Heimnetz, und jeder Schritt landet im Verlauf.', initials: 'AB', role: 'Betrieb im Heimnetz', note: 'eigener Server' },
  ];

  const STUFEN = [
    {
      id: 'geraet',
      name: 'Auf diesem Gerät',
      icon: 'laptop',
      price: '0 €',
      unit: 'ohne Konto',
      text: 'Öffnen, ansehen und umbauen direkt im Browser.',
      features: ['Alle Ansichten', 'Abfrage und Bereinigen', { text: 'Ablage für mehrere Geräte', included: false }, { text: 'Fragen an ein Sprachmodell', included: false }],
      action: 'So starten',
    },
    {
      id: 'heimnetz',
      name: 'Im Heimnetz',
      icon: 'server',
      price: '0 €',
      unit: 'eigener Server',
      text: 'Gemeinsame Ablage, Papierkorb und Rezepte für alle Geräte im Haus.',
      features: ['Alle Ansichten', 'Abfrage und Bereinigen', 'Ablage für mehrere Geräte', { text: 'Fragen an ein Sprachmodell', included: false }],
      action: 'Einrichten',
      recommended: true,
    },
    {
      id: 'ki',
      name: 'Mit KI',
      icon: 'wand-magic-sparkles',
      price: '0 €',
      unit: 'eigenes Modell',
      text: 'Fragen in Abfragen übersetzen, mit Probelauf vor jeder Änderung.',
      features: ['Alle Ansichten', 'Abfrage und Bereinigen', 'Ablage für mehrere Geräte', 'Fragen an ein Sprachmodell'],
      action: 'Einrichten',
      disabled: true,
      note: 'Braucht ein Sprachmodell im Heimnetz.',
    },
  ];
  let stufe = $state('');

  const FRAGEN = [
    { id: 'daten', question: 'Wohin gehen meine Daten?', answer: 'Nirgendwohin. Auf diesem Gerät bleibt alles im Browser, im Heimnetz auf deinem eigenen Server.' },
    { id: 'formate', question: 'Welche Formate kann ich öffnen?', answer: 'JSON, NDJSON, CSV, YAML, TOML und XML. Beim Speichern wählst du das Zielformat; Verluste zeigt die Verlustkarte vorher an.' },
    { id: 'zurueck', question: 'Kann ich eine Änderung zurücknehmen?', answer: 'Ja. Jede Änderung landet im Verlauf und lässt sich einzeln rückgängig machen, auch nach dem Speichern.' },
    { id: 'gross', question: 'Wie groß darf eine Datei sein?', answer: 'Die Grenze stellst du in den Einstellungen ein. Darüber öffnet Strukturblick die Datei in Teilen.' },
  ];
  let offen = $state(['daten']);
</script>

<Specimen id="strukturblick/announcement">
  <div class="grid gap-4">
    {#if bandOffen}
      <Announcement href="#el-strukturblick-announcement" linkLabel="Was ist neu" onclose={() => (bandOffen = false)}>
        Fassung 2.1: Rezepte lassen sich jetzt auf neue Dateien anwenden.
      </Announcement>
    {:else}
      <div><Button size="sm" icon="rotate-left" onclick={() => (bandOffen = true)}>Ankündigung wieder zeigen</Button></div>
    {/if}
    <Announcement tone="highlight" icon="code-branch" title="Vorschau-Fassung." href="#el-strukturblick-announcement" linkLabel="Zur festen Fassung">
      Du siehst den Stand vor der Abnahme.
    </Announcement>
    <Announcement tone="warn" icon="screwdriver-wrench" title="Wartung heute ab 22 Uhr.">
      Die Ablage im Heimnetz ist etwa 15 Minuten nicht erreichbar; Arbeit auf diesem Gerät läuft weiter.
    </Announcement>
  </div>
</Specimen>

<Specimen id="strukturblick/hero">
  <div class="grid gap-6">
    <Hero
      eyebrow="Werkzeug für strukturierte Daten"
      title="Daten lesen und umbauen"
      icon="sitemap"
      lead="JSON, CSV und YAML öffnen, als Baum, Tabelle oder Statistik ansehen und mit Vorschau bereinigen. Jeder Schritt landet im Verlauf."
    >
      {#snippet actions()}
        <Button variant="primary" icon="folder-open">Datei öffnen</Button>
        <Button icon="flask">Beispiel laden</Button>
      {/snippet}
      {#snippet cover()}<Bild bild={bildFuer('pl1')} />{/snippet}
    </Hero>
    <Grid cols={{ base: 1, '@4xl': 2 }} gap={4}>
      <Hero level={2} title="Ohne Bild" icon="table" lead="Kopf ohne Bildfläche: der Text nimmt die ganze Breite.">
        {#snippet actions()}<Button variant="primary">Loslegen</Button>{/snippet}
        <div class="flex flex-wrap gap-2"><Badge>JSON</Badge><Badge>CSV</Badge><Badge tone="second">YAML</Badge></div>
      </Hero>
      <Hero level={2} title="Schmales Feld" icon="mobile-screen" lead="Unter 48rem Feldbreite steht das Bild unter dem Text." ratio="photo">
        {#snippet cover()}<Bild bild={bildFuer('b1')} />{/snippet}
      </Hero>
    </Grid>
    <Hero level={2} title="Bild fehlt" icon="image" lead="Ohne Bild bleibt der Platzhalter in der Mulde sichtbar." coverLabel="Bildschirmfoto folgt" />
  </div>
</Specimen>

<Specimen id="strukturblick/marquee">
  <div class="grid gap-4">
    <Marquee label="Unterstützte Formate" items={FORMATE} bind:paused={angehalten} />
    <p class="m-0 text-sb-klein text-sb-text-2">Zustand: {angehalten ? 'angehalten' : 'läuft'}</p>
    <Marquee label="Kennzahlen des Dokuments" items={WERTE} moving={false} />
  </div>
</Specimen>

<Specimen id="strukturblick/feature-grid">
  <div class="grid gap-8">
    <FeatureGrid
      eyebrow="Arbeitsplatz und Ansichten"
      title="Was Strukturblick kann"
      icon="sitemap"
      lead="Jede Ansicht zeigt dasselbe Dokument anders. Die ersten vier Karten sind ganze Verweise."
      items={FUNKTIONEN}
    />
    <FeatureGrid eyebrow="Mit Titelbild" items={MIT_BILD}>
      {#snippet cover(item)}<Bild bild={bildFuer(item.bild)} />{/snippet}
    </FeatureGrid>
  </div>
</Specimen>

<Specimen id="strukturblick/logo-cloud">
  <div class="grid gap-6">
    <LogoCloud title="Im Einsatz bei" items={ZEICHEN} />
    <div class="max-w-md"><LogoCloud title="Schmales Feld" items={ZEICHEN.slice(0, 4)} /></div>
  </div>
</Specimen>

<Specimen id="strukturblick/testimonials">
  <Testimonials eyebrow="Stimmen" title="Aus dem Alltag" icon="comments" items={STIMMEN} />
</Specimen>

<Specimen id="strukturblick/pricing">
  <div class="grid gap-3">
    <Pricing
      eyebrow="Bauarten"
      title="Wo Strukturblick läuft"
      icon="layer-group"
      lead="Drei Stufen derselben Anwendung. Die Mittlere ist empfohlen, die letzte ist hier gesperrt."
      tiers={STUFEN}
      onchoose={(tier) => (stufe = tier.name)}
    />
    <p class="m-0 text-sb-klein text-sb-text-2">Gewählt: {stufe || 'noch nichts'}</p>
  </div>
</Specimen>

<Specimen id="strukturblick/cta">
  <div class="grid gap-4">
    <CallToAction title="Eigene Datei ansehen" icon="folder-open" text="Ziehe eine Datei hierher oder wähle sie aus. Sie verlässt dieses Gerät nicht.">
      {#snippet actions()}
        <Button variant="primary" icon="folder-open">Datei öffnen</Button>
        <Button variant="quiet">Beispiel laden</Button>
      {/snippet}
    </CallToAction>
    <Grid cols={{ base: 1, '@4xl': 3 }} gap={3}>
      <CallToAction title="Schmales Feld" level={3} text="Knöpfe rutschen unter den Satz.">
        {#snippet actions()}<Button variant="primary">Weiter</Button>{/snippet}
      </CallToAction>
      <div class="@4xl:col-span-2">
        <CallToAction title="Nur ein Satz und ein Knopf" level={3}>
          {#snippet actions()}<Button variant="primary" icon="check">Übernehmen</Button>{/snippet}
        </CallToAction>
      </div>
    </Grid>
  </div>
</Specimen>

<Specimen id="strukturblick/faq">
  <div class="grid gap-3">
    <Faq eyebrow="Hilfe" title="Häufige Fragen" icon="circle-question" items={FRAGEN} bind:open={offen}>
      {#snippet footer()}
        <span class="text-sb-klein text-sb-text-2">Frage nicht dabei?</span>
        <Link href="#el-strukturblick-faq" iconRight="arrow-right">Im Lexikon nachsehen</Link>
      {/snippet}
    </Faq>
    <p class="m-0 text-sb-klein text-sb-text-2">Offen: {offen.length} von {FRAGEN.length}</p>
  </div>
</Specimen>
