<script>
  // Muster der Gruppe Feedback: je Kennung ein Specimen-Block. Bauteile aus @designkatalog/strukturblick importieren.
  import {
    Alert, Toast, ProgressBlocks, ProgressBar, Spinner, Placeholder, EmptyState, ErrorState, ErrorPage,
    Button, Badge, Grid, Card,
  } from '@designkatalog/strukturblick';
  import Specimen from '../Specimen.svelte';

  // Meldung mit Rückgängig: der Preis ändert sich wirklich und lässt sich zurücknehmen
  let preis = $state('2.59');
  let meldung = $state(false);
  function aendern() {
    preis = preis === '2.59' ? '2.69' : '2.59';
    meldung = true;
  }
  function rueckgaengig() {
    preis = preis === '2.69' ? '2.59' : '2.69';
    meldung = false;
  }

  let bandOffen = $state(true);

  // Fortschritt in Blöcken: Erzeugen läuft, Anhalten hält an
  let fertig = $state(2);
  let anteil = $state(40);
  let laeuft = $state(false);
  $effect(() => {
    if (!laeuft) return;
    const timer = setInterval(() => {
      if (fertig >= 5) {
        laeuft = false;
        return;
      }
      anteil += 20;
      if (anteil >= 100) {
        fertig += 1;
        anteil = 0;
      }
    }, 400);
    return () => clearInterval(timer);
  });
  function neuStarten() {
    fertig = 0;
    anteil = 0;
    laeuft = true;
  }

  let ladeWert = $state(64);
</script>

<Specimen id="strukturblick/alert">
  <div class="grid gap-3">
    <Alert tone="highlight">Ausschnitt: 14 von 2.621 Knoten, Fokus verschieben per Klick</Alert>
    {#if bandOffen}
      <Alert tone="info" icon="clock-rotate-left" onclose={() => (bandOffen = false)}>
        Du siehst Stand 9 von 14. Änderungen gelten erst, wenn du zu diesem Stand zurückkehrst.
        {#snippet actions()}<Button size="sm">Zu Stand 14</Button>{/snippet}
      </Alert>
    {:else}
      <Button size="sm" icon="rotate-left" onclick={() => (bandOffen = true)} class="justify-self-start">Band wieder zeigen</Button>
    {/if}
    <Alert tone="panel" title="3 von 412 Zeilen lassen sich reparieren.">Fehlende Kommas und offene Klammern, der Rest bleibt unverändert.</Alert>
    <Alert tone="warn" title="Ergebnis gekürzt:">Die Abfrage liefert 2.318 Zeilen, gezeigt werden die ersten 500.
      {#snippet actions()}<Button size="sm">Alle laden</Button>{/snippet}
    </Alert>
    <Alert tone="error" live>Das Schema lässt sich nicht lesen: unbekannter Typ "nummer" in Zeile 12.</Alert>
    <Alert tone="good">Rezept passt: alle 5 Spalten gefunden.{#snippet actions()}<Badge tone="good" font="sans">5 von 5</Badge>{/snippet}</Alert>
    <Alert tone="info" icon="lightbulb" href="#el-strukturblick-alert">4 ähnliche Schreibweisen in ort: zusammenführen unter Ähnliche Werte</Alert>
    <Alert tone="note">Nichts wird übernommen, bevor du klickst. Gesendet wird nur der Ausdruck, keine Daten.</Alert>
  </div>
  <p class="mt-2 mb-0 text-sb-marke text-sb-text-2">Ausschnitt, Info mit Aktion und Schließen, Tafel, Warnung, Fehler, Urteil, Verweis, Fußnote.</p>
</Specimen>

<Specimen id="strukturblick/toast">
  <div class="grid gap-4">
    <div class="flex flex-wrap items-center gap-3 text-sb-klein">
      <span>Preis: <span class="font-sb-mono">{preis}</span></span>
      <Button icon="pen" onclick={aendern}>Preis ändern</Button>
      <span class="text-sb-text-3">zeigt die Meldung unten mittig über dem Fuß</span>
    </div>
    <div class="flex flex-col items-start gap-3">
      <Toast placement="inline" action="Rückgängig" onaction={() => {}}>Preis von 2.49 auf 2.59 geändert</Toast>
      <Toast placement="inline" tone="info" onclose={() => {}}>3 Dokumente in den Papierkorb gelegt, sie bleiben 30 Tage.</Toast>
      <Toast placement="inline" tone="error" action="Nochmal" actionIcon="rotate" onclose={() => {}}>Ablegen fehlgeschlagen: der Speicher antwortet nicht. Die Änderung bleibt hier erhalten.</Toast>
    </div>
  </div>
  {#if meldung}
    <Toast action="Rückgängig" onaction={rueckgaengig} onclose={() => (meldung = false)} duration={8000}>
      Preis von {preis === '2.69' ? '2.59 auf 2.69' : '2.69 auf 2.59'} geändert
    </Toast>
  {/if}
</Specimen>

<Specimen id="strukturblick/progress-blocks">
  <Grid cols={{ base: 1, '@4xl': 2 }} gap={3}>
    <ProgressBlocks done={fertig} share={anteil} title={`Block ${Math.min(fertig + 1, 5)} von 5`} detail={`${fertig * 100 + anteil} von 500 Datensätzen`}>
      {#snippet footer()}
        <span>{laeuft ? 'Fertig in etwa 2 s' : fertig >= 5 ? 'Fertig' : 'Angehalten'}</span>
        <span class="ml-auto flex gap-2">
          <Button icon="pause" disabled={!laeuft} onclick={() => (laeuft = false)}>Anhalten</Button>
          <Button variant="primary" icon="play" disabled={laeuft} onclick={neuStarten}>Neu erzeugen</Button>
        </span>
      {/snippet}
    </ProgressBlocks>
    <div class="grid gap-3">
      <ProgressBlocks done={0} title="Wartet" detail="noch nicht gestartet" />
      <ProgressBlocks done={5} title="Fertig" detail="500 von 500 Datensätzen" />
    </div>
  </Grid>
</Specimen>

<Specimen id="strukturblick/progress-bar">
  <Grid cols={{ base: 1, '@4xl': 2 }} gap={3}>
    <Card title="Bestimmt">
      <ProgressBar value={ladeWert} step={`kunden.csv wird gelesen, ${ladeWert} %`} label="kunden.csv lesen" />
      {#snippet footer()}
        <Button size="sm" onclick={() => (ladeWert = Math.max(0, ladeWert - 16))}>Weniger</Button>
        <Button size="sm" onclick={() => (ladeWert = Math.min(100, ladeWert + 16))}>Mehr</Button>
      {/snippet}
    </Card>
    <Card title="Unbestimmt">
      <ProgressBar step="Verbindung zur Ablage wird aufgebaut" label="Verbindung aufbauen" />
    </Card>
  </Grid>
</Specimen>

<Specimen id="strukturblick/spinner">
  <div class="grid gap-3">
    <div class="flex flex-wrap items-center gap-6">
      <Spinner label="Lädt" />
      <Spinner>Rechnet die Statistik</Spinner>
      <Button loading>Speichern</Button>
    </div>
    <div class="max-w-xl bg-sb-panel sb-erhaben">
      <Spinner variant="block">Das Modell denkt nach, meist unter 10 s</Spinner>
    </div>
  </div>
</Specimen>

<Specimen id="strukturblick/placeholder">
  <Grid cols={{ base: 1, '@4xl': 3 }} gap={3}>
    <div class="bg-sb-panel p-3 sb-lichtkante"><Placeholder lines={6} label="Baum wird geladen" /></div>
    <Placeholder variant="card" lines={3} label="Karte wird geladen" />
    <Placeholder variant="card" lines={3} pulse label="Karte wird geladen, atmet" />
  </Grid>
</Specimen>

<Specimen id="strukturblick/empty-state">
  <Grid cols={{ base: 1, '@4xl': 2 }} gap={3}>
    <div class="grid gap-3 self-start">
      <div class="bg-sb-panel sb-lichtkante">
        <EmptyState>Keine Objekte im Dokument: Es ist eine Liste aus Texten.</EmptyState>
      </div>
      <div class="bg-sb-panel sb-lichtkante">
        <EmptyState>Keine Zeile passt zum Filter.
          {#snippet actions()}<Button size="sm" icon="xmark">Filter aufheben</Button>{/snippet}
        </EmptyState>
      </div>
    </div>
    <div class="bg-sb-panel sb-erhaben">
      <EmptyState variant="center" title="Noch keine Dokumente hier" icon="folder-open">
        Datei hineinziehen oder wählen. JSON, CSV, YAML und NDJSON werden erkannt.
        {#snippet actions()}<Button variant="primary" icon="file-arrow-up">Datei wählen</Button><Button icon="paste">Einfügen</Button>{/snippet}
      </EmptyState>
    </div>
  </Grid>
</Specimen>

<Specimen id="strukturblick/error-state">
  <Grid cols={{ base: 1, '@4xl': 2 }} gap={3}>
    <div class="bg-sb-panel sb-lichtkante">
      <ErrorState detail="Zeile 1, Zeichen 15: Name nach dem Punkt fehlt">
        Das Dokument lässt sich so nicht lesen; der Graph braucht ein lesbares Dokument.
        {#snippet actions()}<Button size="sm" icon="code">Im Editor öffnen</Button>{/snippet}
      </ErrorState>
    </div>
    <ErrorState variant="panel" title="Spalte fehlt:" class="self-start">plz kommt im Rezept vor, aber nicht in kunden.csv. Schritt 2 wird übersprungen.</ErrorState>
  </Grid>
</Specimen>

<Specimen id="strukturblick/error-page" bleed>
  <ErrorPage title="Seite nicht gefunden" code="404" details="/ablage/kundenimport/alt.csv" home="#el-strukturblick-error-page" onreload={() => {}}>
    Unter dieser Adresse liegt kein Dokument mehr. Vielleicht wurde es verschoben oder liegt im Papierkorb.
  </ErrorPage>
</Specimen>
