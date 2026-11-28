<script>
  import {
    Alert,
    Understood,
    Toast,
    ToastStack,
    Progress,
    StatusBar,
    Spinner,
    Placeholder,
    EmptyState,
    ErrorPage,
    WorkArea,
    LoadMore,
    createToasts,
    Button,
    Panel,
    StatusLight,
    LABEL,
  } from '@designkatalog/dateiregie';
  import Specimen from '../Specimen.svelte';

  const sub = 'text-dr-marke text-dr-text-2';
  const caption = 'text-dr-marke text-dr-text-3';

  let hintOpen = $state(true);
  const toasts = createToasts();
  let toastCount = 0;
  function pushInfo() {
    toastCount += 1;
    toasts.push(`${toastCount + 3} Dateien umbenannt.`);
  }
  function pushError() {
    toasts.push('Der Ordner "Gesperrt" ist nicht lesbar: keine Berechtigung.', 'fehler');
  }
  toasts.push('4 Dateien umbenannt.');
  toasts.push('Der Ordner "Gesperrt" ist nicht lesbar: keine Berechtigung.', 'fehler');

  let percent = $state(42);

  // Laufende Arbeit
  let working = $state(false);
  let workMessage = $state('');
  function startWork() {
    working = true;
    workMessage = '';
  }
  function cancelWork() {
    working = false;
    workMessage = 'Abgebrochen.';
  }

  // Wächterzeile
  let loaded = $state(200);
  const total = 430;
</script>

<Specimen id="dateiregie/alert">
  <div class="grid gap-3">
    {#if hintOpen}
      <Alert icon="robot">
        Je Datei prüft das Modell: Ist es ein Roman? <span class="dr-zahl">12</span> von <span class="dr-zahl">40</span> geprüft, <span class="dr-zahl">9</span> passen.
        {#snippet action()}<Button size="sm" onclick={() => (hintOpen = false)}>Verwerfen</Button>{/snippet}
      </Alert>
    {:else}
      <div class="flex items-center gap-3"><span class={sub}>Hinweis verworfen.</span><Button size="sm" icon="rotate-left" onclick={() => (hintOpen = true)}>Zurückholen</Button></div>
    {/if}
    <Alert tone="fehler">Kein Dateiname erfüllt alle Bedingungen zugleich. Unter "Name enthält" muss jeder Teil vorkommen; für "X oder Y" eine Bedingung entfernen.</Alert>
    <Alert led="gut">
      Leitstelle bereit, Modell geladen.
      {#snippet action()}<Button size="sm">Prüfen</Button>{/snippet}
    </Alert>
    <Alert tone="fehler" led="fehler" title="Leitstelle fehlt.">Ohne sie bleiben alle Felder von Hand nutzbar.{#snippet action()}<Button size="sm">Prüfen</Button>{/snippet}</Alert>
    <Alert tone="warn">Zwei Dateien liegen noch unter Zwischennamen; der Verlauf setzt sie fort.</Alert>
    <Alert tone="gut" ondismiss={() => {}}>Alle Zeilen zurückgenommen. Der Ordner ist wieder wie vorher.</Alert>
    <p class={sub}>Töne: Hinweis, Fehler, Leuchte statt Symbol, Warnung, gut mit Schließen. Drei Spalten, ohne Knopf bleibt die dritte leer.</p>
  </div>
</Specimen>

<Specimen id="dateiregie/understood">
  <div class="grid gap-2">
    <Understood>Felder gesetzt.</Understood>
    <Understood>Felder gesetzt. Je Datei prüft das Modell: Ist es ein Roman?</Understood>
    <Understood>Regel gesetzt. Weitere Schreibweisen ergänzt: "Rechnung", "rechnung".</Understood>
    <Understood>Regel aus der Vorlage gesetzt.</Understood>
    <Understood tone="warn">Keine Regel möglich. Das Modell benennt je Datei: Titel des Buchs.</Understood>
  </div>
</Specimen>

<Specimen id="dateiregie/toast">
  <div class="grid max-w-[28rem] gap-2">
    <Toast onclose={() => {}}>4 Dateien umbenannt.</Toast>
    <Toast tone="fehler" onclose={() => {}}>Der Ordner "Gesperrt" ist nicht lesbar: keine Berechtigung.</Toast>
    <Toast tone="gut" onclose={() => {}}>Alter Name zurück: 4 Dateien.</Toast>
    <Toast tone="warn" onclose={() => {}}>Abgebrochen.</Toast>
    <Toast>Ohne Schließen: verschwindet nach 6 s von selbst.</Toast>
    <Toast tone="fehler" onclose={() => {}}>Ein langer Pfad bricht um: /Users/beispiel/Ablage/Belege 2026/Rechnungen/Stadtwerke/2026-11/Rechnung-Nummer-000123456789.pdf</Toast>
  </div>
</Specimen>

<Specimen id="dateiregie/toast-stack">
  <div class="grid grid-cols-[minmax(0,1fr)_28rem] items-end gap-6">
    <div class="grid content-start gap-3">
      <div class="flex flex-wrap gap-2">
        <Button size="sm" icon="circle-info" onclick={pushInfo}>Info melden</Button>
        <Button size="sm" icon="triangle-exclamation" onclick={pushError}>Fehler melden</Button>
        <Button size="sm" variant="quiet" onclick={() => toasts.clear()} disabled={!toasts.list.length}>Alle schließen</Button>
      </div>
      <p class={sub}>Neueste unten. Info verschwindet nach 6 s, Fehler bleiben bis zum Schließen. In der App fest unten rechts über der Statuszeile; hier an Ort und Stelle.</p>
      <p class={sub}>Lage wählbar: unten rechts, unten mittig oder oben rechts; der Abstand zum Rand ist einstellbar, damit der Stapel über einem Abspieler oder einer unteren Leiste steht.</p>
      <p class={sub}>Gezeigt: {toasts.list.length} {toasts.list.length === 1 ? 'Meldung' : 'Meldungen'}</p>
    </div>
    <div class="min-h-28"><ToastStack {toasts} placement="inline" /></div>
  </div>
</Specimen>

<Specimen id="dateiregie/progress">
  <div class="grid max-w-[40rem] gap-4">
    <div class="grid gap-1"><span class={caption}>Bestimmt, {percent} %</span><Progress value={percent} label="Fortschritt" showValue /></div>
    <div class="flex flex-wrap gap-2">
      {#each [0, 25, 42, 100] as v (v)}<Button size="sm" pressed={percent === v} onclick={() => (percent = v)}>{v} %</Button>{/each}
    </div>
    <div class="grid gap-1"><span class={caption}>Unbestimmt: läuft; bei reduzierter Bewegung steht er still, voll breit und blass</span><Progress label="Leitstelle deutet die Anweisung" /></div>
    <div class="flex flex-wrap items-center gap-6">
      <span class="flex flex-col gap-1"><span class={caption}>Statuszeile 144 px</span><Progress value={30} label="Fortschritt" width="status" /></span>
      <span class="flex flex-col gap-1"><span class={caption}>unbestimmt 144 px</span><Progress label="Arbeit läuft" width="status" /></span>
      <span class="flex flex-col gap-1"><span class={caption}>Gut</span><Progress value={100} tone="gut" label="Fertig" width="status" /></span>
      <span class="flex flex-col gap-1"><span class={caption}>Gefahr</span><Progress value={64} tone="gefahr" label="Speicher" width="status" /></span>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/status-bar">
  <div class="grid gap-3">
    <div class="grid gap-1"><span class={caption}>Ruhe</span><StatusBar path="/Users/beispiel/Ablage" version="v0.6.20" /></div>
    <div class="grid gap-1">
      <span class={caption}>Arbeit, unbestimmt, abbrechbar</span>
      <StatusBar version="v0.6.20" work={{ text: 'Die Leitstelle deutet die Anweisung, seit 9 s. Das Modell wird geladen (1 von 2).', cancellable: true }} oncancel={() => {}} />
    </div>
    <div class="grid gap-1"><span class={caption}>Arbeit, bestimmt</span><StatusBar version="v0.6.20" work={{ text: 'Dateien werden umbenannt, 3 von 7.', value: 43 }} /></div>
    <div class="grid gap-1"><span class={caption}>Lange Pfade kürzen mit Auslassung</span><StatusBar path="/Users/beispiel/Ablage/Belege 2026/Rechnungen/Stadtwerke/2026-11/Sehr langer Unterordner mit vielen Wörtern" version="v0.6.20" /></div>
    <div class="w-[22rem]"><span class={caption}>schmal: Version und Balken treten zurück</span><StatusBar version="v0.6.20" work={{ text: 'Dateien werden umbenannt, 3 von 7.', value: 43, cancellable: true }} oncancel={() => {}} /></div>
  </div>
</Specimen>

<Specimen id="dateiregie/spinner">
  <div class="flex flex-wrap items-center gap-8">
    <span class="flex flex-col items-start gap-1"><Spinner size="sm" /><span class={caption}>klein</span></span>
    <span class="flex flex-col items-start gap-1"><Spinner /><span class={caption}>mittel</span></span>
    <span class="flex flex-col items-start gap-1"><Spinner size="lg" /><span class={caption}>groß</span></span>
    <span class="flex flex-col items-start gap-1"><Spinner tone="akzent" /><span class={caption}>Akzent</span></span>
    <Spinner>Vorschau wird berechnet</Spinner>
    <Button loading loadingLabel="Prüft">Prüfen</Button>
  </div>
  <p class={[sub, 'mt-3']}>Das Symbol steht still, es dreht sich nie.</p>
</Specimen>

<Specimen id="dateiregie/placeholder">
  <div class="grid grid-cols-3 gap-4">
    <div class="grid grid-rows-[auto_minmax(0,1fr)] gap-2"><p class={LABEL}>Zeilen in einer Tafel</p><Panel><Placeholder /></Panel></div>
    <div class="grid grid-rows-[auto_minmax(0,1fr)] gap-2"><p class={LABEL}>Tafel als Ganzes</p><Placeholder shape="tafel" lines={[80, 60, 90]} /></div>
    <div class="grid grid-rows-[auto_minmax(0,1fr)] gap-2"><p class={LABEL}>Titel und Grundschrift</p><Panel><Placeholder size="titel" lines={[50]} /><Placeholder size="gross" lines={[100, 90, 70]} /></Panel></div>
  </div>
  <div class="mt-4 grid gap-2">
    <p class={LABEL}>Zeilen einer Dateiliste</p>
    <Panel pad="sm"><Placeholder shape="liste" rows={4} /></Panel>
  </div>
</Specimen>

<Specimen id="dateiregie/empty-state">
  <div class="grid grid-cols-2 gap-4">
    <Panel><EmptyState title="Noch nichts ausgewählt">Endung anklicken, Text eingeben oder Dateien anhaken.</EmptyState></Panel>
    <Panel><EmptyState title="Keine sichtbaren Dateien in diesem Ordner">Links stehen die Unterordner.</EmptyState></Panel>
    <Panel><EmptyState title="Vorschau wird berechnet" icon="spinner" tone="leise" /></Panel>
    <Panel>
      <EmptyState title="Die Regel lässt sich so nicht anwenden" icon="triangle-exclamation" tone="fehler">Im neuen Namen fehlt ein Teil, der jede Datei unterscheidet, etwa {'{nr}'}.</EmptyState>
    </Panel>
  </div>
</Specimen>

<Specimen id="dateiregie/welcome">
  <div class="grid grid-cols-2 gap-4">
    <Panel>
      <EmptyState variant="start" title="Stammordner wählen">
        Dateiregie arbeitet nur innerhalb dieses Ordners und seiner Unterordner. Danach erscheinen die Dateien sofort in der Liste.
        {#snippet action()}<Button variant="primary" icon="folder-open" iconVariant="regular">Stammordner wählen</Button>{/snippet}
      </EmptyState>
    </Panel>
    <Panel>
      <EmptyState variant="start" title="Ordner nicht lesbar" icon="folder-open">
        Der Ordner "/Users/beispiel/Gesperrt" ist nicht lesbar: keine Berechtigung.
        {#snippet action()}<Button variant="primary" icon="folder-open" iconVariant="regular">Anderen Ordner wählen</Button>{/snippet}
      </EmptyState>
    </Panel>
    <Panel class="col-span-2"><EmptyState variant="start" title="Dateiregie startet." icon="spinner" tone="leise" /></Panel>
  </div>
</Specimen>

<Specimen id="dateiregie/error-page">
  <div class="grid grid-cols-2 gap-4">
    <Panel>
      <ErrorPage title="Ordner nicht lesbar" details="EACCES: /Users/beispiel/Gesperrt">
        Ohne Leserecht zeigt die Liste nichts. Wähle einen anderen Stammordner oder gib den Ordner frei.
        {#snippet actions()}<Button variant="primary" icon="rotate-right">Neu laden</Button><Button icon="arrow-left">Zur Übersicht</Button>{/snippet}
      </ErrorPage>
    </Panel>
    <Panel>
      <ErrorPage title="Seite nicht gefunden" code="404" icon="circle-question">
        Diese Adresse gibt es nicht oder nicht mehr.
        {#snippet actions()}<Button variant="primary" icon="arrow-left">Zur Übersicht</Button>{/snippet}
      </ErrorPage>
    </Panel>
  </div>
</Specimen>

<Specimen id="dateiregie/work">
  <div class="grid gap-3">
    <WorkArea
      active={working}
      text="Die Leitstelle deutet die Anweisung"
      fallback="Ist das Modell nicht geladen, lädt die Leitstelle es zuerst."
      cancellable
      oncancel={cancelWork}
      path="/Users/beispiel/Ablage"
      version="v0.6.20"
    >
      <Panel title="Anweisung an die Leitstelle" icon="wand-magic-sparkles">
        <p class="dr-klein">nur die Romane</p>
        <div class="flex flex-wrap gap-2"><Button icon="wand-magic-sparkles" onclick={startWork}>Umsetzen</Button><Button>Zurücksetzen</Button></div>
      </Panel>
    </WorkArea>
    <div class="flex flex-wrap items-center gap-3">
      {#if working}
        <Button size="sm" variant="danger" icon="xmark" onclick={cancelWork}>Abbrechen</Button>
        <span class={sub}>Gewählt: läuft. Alle Bedienelemente sind gesperrt; Esc bricht ab, ab 2 s steht die Laufzeit, nach 8 s die Lage.</span>
      {:else}
        <Button size="sm" icon="play" onclick={startWork}>Arbeit starten</Button>
        <span class={sub}>Gewählt: Ruhe.{#if workMessage} Meldung: {workMessage}{/if}</span>
      {/if}
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/load-more">
  <div class="grid grid-cols-2 gap-4">
    <Panel pad="sm">
      <div class="max-h-48 overflow-auto">
        <ul class="m-0 list-none p-0 text-dr-klein">
          {#each Array(loaded) as _, i (i)}<li class="border-t border-dr-rand px-3 py-2 first:border-t-0">Scan {String(i + 1).padStart(3, '0')}.pdf</li>{/each}
        </ul>
        <LoadMore as="block" remaining={total - loaded} button onload={() => (loaded = Math.min(total, loaded + 200))} />
      </div>
    </Panel>
    <div class="grid content-start gap-2">
      <p class={sub}>Gezeigt: {loaded} von {total}. Die Zeile lädt je 200 nach, sobald sie bis 600 px an den sichtbaren Teil herankommt; der Knopf tut dasselbe für die Tastatur.</p>
      <div><Button size="sm" icon="rotate-left" onclick={() => (loaded = 200)} disabled={loaded === 200}>Zurück auf 200</Button></div>
      <p class="flex items-center gap-2 text-dr-marke text-dr-text-2"><StatusLight tone="info" />In der Dateiliste steht sie als letzte Tabellenzeile.</p>
    </div>
  </div>
</Specimen>
