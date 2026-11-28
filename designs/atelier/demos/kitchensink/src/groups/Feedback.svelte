<script>
  import { Alert, Toast, ToastStack, Progress, Spinner, Placeholder, EmptyState, Button, Grid, Surface, HEADLINE } from '@designkatalog/atelier';
  import Specimen from '../Specimen.svelte';

  const caption = 'text-at-status text-at-text-3';

  // Hinweis
  let hinweisDa = $state(true);

  // Meldungsleiste
  let toasts = $state([
    { id: 'start', tone: 'warn', title: 'Verbindung langsam', text: 'Vorschauen kommen verzögert. Weiterarbeiten geht.' },
    { id: 'start2', tone: 'gefahr', title: 'Hintergrund entfernen fehlgeschlagen', text: 'Die Leitstelle ist nicht erreichbar. Der Auftrag startet neu, sobald die Verbindung steht.' },
  ]);
  let nr = 0;
  const vorlagen = [
    { tone: 'gut', title: 'Gesichert 14:32', text: 'Alle Ebenen liegen in der Kellerwolke.' },
    { tone: 'gefahr', title: 'Hintergrund entfernen fehlgeschlagen', text: 'Die Leitstelle ist nicht erreichbar. Der Auftrag bleibt in der Liste und startet neu, sobald die Verbindung steht.' },
    { tone: 'flieder', title: '2 Varianten fertig', text: 'Buchseiten leuchten lassen: als Vorschlag in den Eigenschaften.' },
    { tone: 'warn', title: 'Speicher fast voll', text: 'Noch 1,2 GB in der Kellerwolke. Alte Schnappschüsse löschen schafft Platz.' },
  ];
  function melde() {
    const v = vorlagen[nr++ % vorlagen.length];
    toasts = [...toasts, { ...v, id: `m${nr}` }];
  }

  // Fortschritt
  let wert = $state(45);
</script>

<Specimen id="atelier/alert">
  <Grid cols={{ base: 1, '@xl': 2 }} gap={8}>
    <Alert>Neue Fassung neben dem Original in der Bildablage. Das Original bleibt unverändert.</Alert>
    <Alert tone="info" title="Auf die Ebene darunter beschränkt">Die Einstellungsebene wirkt nur auf Buch.</Alert>
    <Alert tone="gut" title="Gesichert 14:32">Alle 7 Ebenen liegen in der Kellerwolke.</Alert>
    <Alert tone="warn" title="Verbindung langsam">Vorschauen kommen verzögert. Weiterarbeiten geht.</Alert>
    <Alert tone="gefahr" title="Datei beschädigt">
      Die Ebene Pfeil ließ sich nicht lesen und fehlt im Bild.
      {#snippet actions()}<Button size="sm" icon="rotate-left">Erneut laden</Button><Button size="sm" variant="quiet">Ohne Ebene weiter</Button>{/snippet}
    </Alert>
    <Alert tone="flieder" icon="images" title="Sammlung der Leitstelle">2 Varianten liegen bereit. Weiterarbeiten geht; das Ergebnis kommt als Vorschlag.</Alert>
    {#if hinweisDa}
      <Alert tone="info" compact title="Tipp" ondismiss={() => (hinweisDa = false)}>Wahltaste beim Ziehen kopiert die Ebene.</Alert>
    {:else}
      <p class={caption}>Hinweis geschlossen <Button size="sm" variant="quiet" onclick={() => (hinweisDa = true)}>Wieder zeigen</Button></p>
    {/if}
  </Grid>
</Specimen>

<Specimen id="atelier/toast">
  <div class="flex flex-wrap items-start gap-at-l12">
    <Toast tone="gut" title="Gesichert 14:32" text="Alle Ebenen liegen in der Kellerwolke." onclose={() => {}} />
    <Toast tone="gefahr" title="Export fehlgeschlagen" text="Kein Platz im Zielordner. Erst 240 MB frei machen, dann erneut exportieren." onclose={() => {}} />
    <Toast tone="flieder" title="Auftrag an die Leitstelle" text="Hintergrund entfernen läuft, 45 %.">
      {#snippet action()}<Button size="sm">Abbrechen</Button>{/snippet}
    </Toast>
    <Toast tone="warn" title="Ebene gelöscht" text="Pfeil ist weg.">
      {#snippet action()}<Button size="sm" icon="rotate-left">Rückgängig</Button>{/snippet}
    </Toast>
  </div>
</Specimen>

<Specimen id="atelier/toast-stack">
  <div class="relative h-[calc(17rem*var(--at-faktor))] overflow-hidden bg-at-grund shadow-[0_0_0_1px_var(--at-rand)]">
    <div class="p-at-l12">
      <Button icon="bell" onclick={melde}>Meldung auslösen</Button>
      <p class={['mt-2 max-w-[44ch]', caption]}>Erfolg und Leitstelle verschwinden nach 6 s, Fehler und Warnungen bleiben bis Schließen. Offen: {toasts.length}</p>
    </div>
    <ToastStack items={toasts} placement="bereich" ondismiss={(id) => (toasts = toasts.filter((t) => t.id !== id))} />
    <div class="absolute inset-x-0 bottom-0 flex h-at-status items-center bg-at-leiste px-at-l10 text-at-status text-at-text-2 shadow-[0_-1px_0_var(--at-rand)]">Statuszeile</div>
  </div>
</Specimen>

<Specimen id="atelier/progress">
  <Grid cols={{ base: 1, '@xl': 2 }} gap={12}>
    <Surface class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l8 px-at-l8 py-at-l8">
      <Progress value={wert} label="Leitstelle: Hintergrund entfernen" icon="server" />
      <Progress value={3} max={4} valueText="Schritt 3 von 4" label="Varianten" tone="flieder" />
      <Progress value={100} label="Hochladen fertig" tone="gut" />
      <Progress value={88} label="Speicher in der Kellerwolke" tone="warn" valueText="88 % belegt" />
      <Progress label="Vorschauen werden berechnet" tone="akzent" />
      <div class="flex flex-wrap items-center gap-at-l6">
        <Button size="sm" onclick={() => (wert = Math.max(0, wert - 15))}>-15</Button>
        <Button size="sm" onclick={() => (wert = Math.min(100, wert + 15))}>+15</Button>
        <span class={caption}>bestimmt ohne Übergang; unbestimmt steht bei weniger Bewegung still</span>
      </div>
    </Surface>
    <div class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l8">
      <p class={HEADLINE}>Als Zeile in der Statuszeile</p>
      <div class="flex h-at-status items-center gap-at-l10 overflow-hidden bg-at-leiste px-at-l10 shadow-[0_0_0_1px_var(--at-rand)]">
        <Progress layout="zeile" value={wert} label="Leitstelle: bild_bearbeiten" icon="server" />
      </div>
      <div class="flex h-at-status items-center gap-at-l10 overflow-hidden bg-at-leiste px-at-l10 shadow-[0_0_0_1px_var(--at-rand)]">
        <Progress layout="zeile" label="Kopiere 12 Dateien" icon="copy" tone="neutral" />
      </div>
    </div>
  </Grid>
</Specimen>

<Specimen id="atelier/spinner">
  <div class="flex flex-wrap items-center gap-8">
    <Spinner label="Lädt Ebenen" />
    <Spinner label="Leitstelle rechnet" tone="flieder" />
    <Spinner label="Sucht" size="sm" tone="leise" />
    <Spinner label="Öffnet Projekt" size="lg" tone="leise" />
    <span class="flex items-center gap-at-l6">Nur Symbol <Spinner label="Lädt Vorschau" labelHidden /></span>
    <Button loading>Exportieren</Button>
  </div>
</Specimen>

<Specimen id="atelier/placeholder">
  <Grid cols={{ base: 1, '@xl': 3 }} gap={12}>
    <Surface class="px-at-l8 py-at-l8"><Placeholder lines={4} label="Hilfetext lädt" /></Surface>
    <Surface class="px-at-l8 py-at-l8"><Placeholder variant="zeilen" lines={4} label="Ebenen laden" /></Surface>
    <Surface class="px-at-l8 py-at-l8"><Placeholder variant="bild" label="Vorschau lädt" /></Surface>
  </Grid>
</Specimen>

<Specimen id="atelier/empty-state">
  <Grid cols={{ base: 1, '@xl': 3 }} gap={12}>
    <Surface>
      <EmptyState icon="mask" text="Noch keine Maske. Auswahl ziehen und Maske aus Auswahl.">
        {#snippet action()}<Button size="sm" icon="square" iconVariant="regular">Maske aus Auswahl</Button>{/snippet}
      </EmptyState>
    </Surface>
    <Surface>
      <EmptyState icon="magnifying-glass" title="Keine Treffer" text="Kein Filter heißt so. Anderes Wort versuchen oder die Kategorie wechseln." />
    </Surface>
    <Surface class="grid grid-cols-[minmax(0,1fr)] content-start gap-at-l6 px-at-l8 py-at-l6">
      <p class={HEADLINE}>Kompakt in der Tafel</p>
      <EmptyState compact text="Noch keine Maske. Auswahl ziehen und Maske aus Auswahl." />
      <EmptyState compact title="Verlauf leer." text="Jeder Schritt erscheint hier." />
    </Surface>
  </Grid>
</Specimen>
