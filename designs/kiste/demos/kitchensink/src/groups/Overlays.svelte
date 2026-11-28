<script>
  // Muster der Gruppe Überlagerungen (Vorgabe 3.1, 3.2, 5.2, 5.3, B25, B29, B30, C4, C9, C31, Abschnitt 4): je Kennung
  // eine offene Vorschau in einer Musterfläche (preview: sofort sichtbar, ohne der Seite den Fokus zu nehmen) und ein
  // Knopf, der das echte Teil mit Fokusfalle, Esc und Rückkehr des Fokus öffnet. Rechner und Telefon nebeneinander.
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import {
    Dialog,
    Backdrop,
    Drawer,
    ConfirmDelete,
    Menu,
    RowActions,
    Tooltip,
    Popover,
    HelpWindow,
    ImageViewer,
    Scanner,
    Button,
    IconButton,
    HoldButton,
    ButtonGroup,
    Segmented,
    Job,
    EntryList,
    EntryRow,
    Panel,
    Icon,
    Grid,
    ChoiceCard,
    QuantityStepper,
    EYEBROW,
  } from '@designkatalog/kiste';
  import Specimen from '../Specimen.svelte';

  const caption = 'text-ki-klein text-ki-tinte-leise';
  const said = 'text-ki-klein text-ki-tinte-weich';
  const stage = 'relative overflow-hidden rounded-ki-2 border border-ki-papier-linie ki-karo';
  const phone = 'relative mx-auto w-[24.5rem] max-w-full overflow-hidden rounded-ki-2 border border-ki-papier-linie ki-karo';

  // Inhalt hinter den Überlagerungen
  const shelfRows = [
    { name: 'Geschirrtabs', code: 'T9B5', icon: 'box', amount: [{ value: 3, unit: 'Karton' }, { value: 89, unit: 'Tabs' }] },
    { name: 'Spülmittel', code: 'P3W7', icon: 'pump-soap', amount: [{ value: 1, unit: 'Flasche' }, { value: 320, unit: 'ml' }] },
  ];

  // Fenster und Blatt
  let windowOpen = $state(false);
  let sheetOpen = $state(false);
  let lockedOpen = $state(false);
  let closedCount = $state(0);
  let amountWay = $state('menge');
  const ways = [
    { value: 'menge', label: 'Menge' },
    { value: 'packung', label: 'Packung' },
    { value: 'alles', label: 'Alles' },
  ];

  // Schublade
  let jobsOpen = $state(false);

  // Löschen
  let deleteOpen = $state(false);
  let deleteSheetOpen = $state(false);
  let deleteWay = $state('ablage');
  let deleted = $state(0);
  const affected = [
    { id: 'schrank', name: 'Spülenschrank', path: 'Wohnung / Küche / Spülenschrank', code: 'S6P1', icon: 'sink' },
    { id: 'tabs', name: 'Geschirrtabs', path: 'Wohnung / Küche / Spülenschrank / Geschirrtabs', code: 'T9B5', icon: 'box' },
    { id: 'spuelmittel', name: 'Spülmittel', path: 'Wohnung / Küche / Spülenschrank / Spülmittel', code: 'P3W7', icon: 'pump-soap' },
  ];
  const deleteWays = [
    { value: 'ablage', label: 'Inhalt in die Ablage', note: 'Die 2 Einträge bleiben erhalten und warten dort auf einen neuen Ort.' },
    { value: 'alles', label: 'Samt Inhalt löschen', note: 'Auch die 2 Einträge werden gelöscht.' },
  ];
  let scanAmount = $state(6);
  const affectedNow = $derived(deleteWay === 'ablage' ? affected.slice(0, 1) : affected);
  const consequence = $derived(
    deleteWay === 'ablage' ? 'Gelöscht wird nur der Spülenschrank; 2 Einträge kommen in die Ablage.' : 'Gelöscht werden der Spülenschrank und 2 Einträge.',
  );

  // Menü
  let menuOpen = $state(false);
  /** @type {HTMLElement | null} */
  let menuAnchor = $state(null);
  let menuLast = $state('');
  let sortBy = $state('name');
  const menuItems = $derived([
    { heading: 'Sortieren nach' },
    { id: 'name', label: 'Name', checked: sortBy === 'name' },
    { id: 'haltbarkeit', label: 'Haltbarkeit', checked: sortBy === 'haltbarkeit' },
    { id: 'menge', label: 'Menge', checked: sortBy === 'menge' },
    { separator: true },
    { id: 'bewegen', label: 'Bewegen', icon: 'up-down-left-right', shortcut: 'B' },
    { id: 'bearbeiten', label: 'Bearbeiten', icon: 'pen', shortcut: 'E' },
    { id: 'mehrere', label: 'Mehrere auswählen', icon: 'list-check', detail: 'für Bewegen und Löschen' },
    { id: 'etikett', label: 'Etikett drucken', icon: 'print', disabled: true, reason: 'Kein Drucker verbunden' },
    { separator: true },
    { id: 'loeschen', label: 'Löschen', icon: 'trash-can', danger: true, shortcut: 'Entf' },
  ]);
  const menuNames = { bewegen: 'Bewegen', bearbeiten: 'Bearbeiten', mehrere: 'Mehrere auswählen', loeschen: 'Löschen', name: 'Name', haltbarkeit: 'Haltbarkeit', menge: 'Menge' };
  const actionItems = [
    { id: 'bewegen', label: 'Bewegen', icon: 'up-down-left-right' },
    { id: 'bearbeiten', label: 'Bearbeiten', icon: 'pen' },
    { id: 'mehrere', label: 'Mehrere auswählen', icon: 'list-check' },
    { id: 'loeschen', label: 'Löschen', icon: 'trash-can', danger: true },
  ];

  // Zeilenaktionen
  let rowLast = $state('');

  // Lagen von Kurzinfo und Infofenster
  let tipSide = $state('top');
  let popSide = $state('bottom');
  const sides = [
    { value: 'top', label: 'Oben' },
    { value: 'bottom', label: 'Unten' },
    { value: 'left', label: 'Links' },
    { value: 'right', label: 'Rechts' },
  ];
  const sideNames = { top: 'oben', bottom: 'unten', left: 'links', right: 'rechts' };

  // Infofenster
  let popOpen = $state(false);
  let fontStep = $state(100);

  // Hilfefenster
  let helpOpen = $state(false);
  let helpTopic = $state('codes');
  const helpTopics = [
    { id: 'erste', label: 'Erste Schritte' },
    { id: 'lagerorte', label: 'Lagerorte anlegen', level: 1 },
    { id: 'codes', label: 'Codes und Etiketten', level: 1 },
    { id: 'mengen', label: 'Mengen und Packungen' },
    { id: 'haltbarkeit', label: 'Haltbarkeit' },
  ];
  const helpText = {
    erste: 'Leg zuerst die Hauptbereiche an, etwa Wohnung, Garage und Auto. Darin entstehen Räume und Behälter.',
    lagerorte: 'Jeder Ort kann weitere Orte enthalten. Ziehe einen Ort im Baum auf einen anderen, um ihn zu bewegen.',
    codes: 'Jeder Eintrag bekommt einen Code aus vier Zeichen, etwa R2D5. Er steht auf dem Etikett und lässt sich scannen.',
    mengen: 'Mengen zählen in Packungen und Einheiten, zum Beispiel 3 Karton mit zusammen 89 Tabs.',
    haltbarkeit: 'Mit Haltbarkeit erscheint ein Eintrag rechtzeitig in der Liste "bald fällig".',
  };

  // Bildbetrachter
  let viewerOpen = $state(false);
  let viewerIndex = $state(1);
  let phoneViewerIndex = $state(0);
  const photos = [
    { id: 'v7', title: 'Brot im Vorratsschrank', caption: 'Titelbild, aufgenommen am 02.10.2026' },
    { id: 'pl2', title: 'Frühstück aus dem Kühlschrank', caption: 'aufgenommen am 05.10.2026' },
    { id: 'n8', title: 'Orangen vom Markt', caption: 'aufgenommen am 06.10.2026' },
  ];

  // Scanner
  let scanOpen = $state(false);
  let scanMode = $state('einbuchen');
  let scanLight = $state(false);
  const scanLog = [
    { id: '1', icon: 'plus', name: 'Joghurt', detail: '1 Becher dazu' },
    { id: '2', icon: 'plus', name: 'Apfelsaft', detail: '6 Flaschen dazu' },
    { id: '3', icon: 'location-dot', name: 'Kühlschrank', detail: 'als Ziel gesetzt', quiet: true },
  ];
</script>

<!-- Fenster und Blatt -->
<Specimen id="kiste/dialog">
  <div class="grid gap-5">
    <div class="grid grid-cols-[minmax(0,1fr)_24.5rem] items-start gap-6">
      <div class="grid gap-4">
        <div>
          <p class={[EYEBROW, 'mb-2']}>Rechner: Fenster mittel (640) mit Fuß</p>
          <div data-oberflaeche="rechner" class={[stage, 'h-[26rem]']}>
            <Dialog preview open form="fenster" title="Milch verbrauchen" sub="Kühlschrank, 3 Tetrapack, 2,8 l">
              <Segmented options={ways} bind:value={amountWay} label="Wie viel" />
              <p class="text-ki-tinte-weich">Wähle, wie viel du verbrauchst. Der Rest bleibt im Kühlschrank.</p>
              {#snippet footer()}
                <Button variant="quiet">Abbrechen</Button>
                <Button variant="primary">200 ml verbrauchen</Button>
              {/snippet}
            </Dialog>
          </div>
        </div>
        <div>
          <p class={[EYEBROW, 'mb-2']}>Schmal (460), gesperrt während einer Arbeit</p>
          <div data-oberflaeche="rechner" class={[stage, 'h-[16rem]']}>
            <Dialog preview open form="fenster" size="schmal" title="Etiketten werden gedruckt" locked lockedReason="Schließen geht erst, wenn der Druck fertig ist.">
              <p class="text-ki-tinte-weich">12 von 20 Etiketten gedruckt.</p>
            </Dialog>
          </div>
        </div>
      </div>
      <div class="grid gap-4">
        <div>
          <p class={[EYEBROW, 'mb-2']}>Telefon: Halbblatt</p>
          <div class={[phone, 'h-[26rem]']}>
            <Dialog preview open form="blatt" title="Milch verbrauchen">
              <Segmented options={ways} bind:value={amountWay} label="Wie viel" full />
              <p class="text-ki-tinte-weich">Der Rest bleibt im Kühlschrank.</p>
              {#snippet footer()}<Button variant="primary" size="lg" block>200 ml verbrauchen</Button>{/snippet}
            </Dialog>
          </div>
        </div>
        <div>
          <p class={[EYEBROW, 'mb-2']}>Vollblatt: ohne Griff und Ecken</p>
          <div class={[phone, 'h-[16rem]']}>
            <Dialog preview open form="blatt" full title="Eintrag anlegen">
              <p class="text-ki-tinte-weich">Anlegen, Bearbeiten und Hilfe stehen auf der ganzen Fläche und schließen nur über den Kopf.</p>
              {#snippet footer()}
                <ButtonGroup layout="split"><Button>Abbrechen</Button><Button variant="primary">Anlegen</Button></ButtonGroup>
              {/snippet}
            </Dialog>
          </div>
        </div>
      </div>
    </div>
    <div class="flex flex-wrap items-center gap-3">
      <Button icon="window-maximize" onclick={() => (windowOpen = true)}>Fenster öffnen</Button>
      <Button icon="mobile-screen" onclick={() => (sheetOpen = true)}>Blatt öffnen</Button>
      <Button icon="lock" onclick={() => (lockedOpen = true)}>Gesperrtes Fenster öffnen</Button>
      <span class={said} role="status">Geschlossen: {closedCount}-mal</span>
    </div>
    <p class={caption}>Esc schließt Fenster und Halbblatt, Tippen auf den Schleier und Wischen am Griff das Halbblatt. Der Fokus springt hinein und kehrt zum Knopf zurück.</p>
  </div>
  <Dialog bind:open={windowOpen} form="fenster" title="Milch verbrauchen" sub="Kühlschrank, 3 Tetrapack" onclose={() => closedCount++}>
    <Segmented options={ways} bind:value={amountWay} label="Wie viel" />
    {#snippet footer()}
      <Button variant="quiet" onclick={() => (windowOpen = false)}>Abbrechen</Button>
      <Button variant="primary" onclick={() => (windowOpen = false)}>200 ml verbrauchen</Button>
    {/snippet}
  </Dialog>
  <Dialog bind:open={sheetOpen} form="blatt" title="Milch verbrauchen" onclose={() => closedCount++}>
    <Segmented options={ways} bind:value={amountWay} label="Wie viel" full />
    {#snippet footer()}<Button variant="primary" size="lg" block onclick={() => (sheetOpen = false)}>200 ml verbrauchen</Button>{/snippet}
  </Dialog>
  <Dialog bind:open={lockedOpen} form="fenster" size="schmal" title="Etiketten werden gedruckt" locked lockedReason="Schließen geht erst, wenn der Druck fertig ist.">
    <p class="text-ki-tinte-weich">Hier endet die Arbeit nur über den Knopf unten.</p>
    {#snippet footer()}<Button variant="danger" icon="xmark" onclick={() => (lockedOpen = false)}>Druck abbrechen</Button>{/snippet}
  </Dialog>
</Specimen>

<!-- Schleier -->
<Specimen id="kiste/backdrop">
  <div data-oberflaeche="rechner" class={[stage, 'h-48']}>
    <div class="grid gap-3 p-4">
      <EntryList variant="kompakt" label="Spülenschrank">
        {#each shelfRows as row (row.code)}<EntryRow {...row} />{/each}
      </EntryList>
    </div>
    <Backdrop contained />
  </div>
  <p class={['mt-2', caption]}>Der Schleier legt sich über alles, im Dunkel kräftiger (Schwarz 60 %).</p>
</Specimen>

<!-- Schublade -->
<Specimen id="kiste/drawer">
  <div class="grid gap-5">
    <div class="grid grid-cols-[minmax(0,1fr)_22rem] items-start gap-6">
      <div>
        <p class={[EYEBROW, 'mb-2']}>Rechner: Vorgänge rechts (440)</p>
        <div data-oberflaeche="rechner" class={[stage, 'h-[42rem]']}>
          <div class="p-6"><p class="ki-titelschrift text-ki-titel">Zuhause</p><p class="text-ki-tinte-leise">4 Hauptbereiche, 224 Gegenstände</p></div>
          <Drawer preview open form="schublade" title="Vorgänge" sub="1 läuft, 1 wartet. Vorgänge laufen weiter, auch wenn die Schublade zu ist.">
            <Job title="Foto erkennen: Sahne" state="laeuft" value={60} step="Schritt 2 von 3: Bild auswerten" detail="60 Prozent, noch etwa 20 Sekunden">
              {#snippet actions()}<Button size="sm">Abbrechen</Button>{/snippet}
            </Job>
            <Job title="Kategorie und Icon vorschlagen: Verlängerungskabel" state="wartet" note="Wartet auf den KI-Rechner. Läuft von selbst weiter, sobald er antwortet.">
              {#snippet actions()}<Button size="sm">Abbrechen</Button>{/snippet}
            </Job>
            <Job title="Abruf: Strichcode 4012345678901" state="fertig" detail="vor 2 Minuten, Vorschlag liegt bereit">
              {#snippet actions()}<Button size="sm">Entfernen</Button><Button size="sm" variant="primary">Vorschlag ansehen</Button>{/snippet}
            </Job>
          </Drawer>
        </div>
      </div>
      <div>
        <p class={[EYEBROW, 'mb-2']}>Tablet: Baum links mit Schleier</p>
        <div data-oberflaeche="tablet" class={[stage, 'h-[42rem]']}>
          <Drawer preview open form="schublade" side="left" size="baum" title="Lager">
            <ul class="grid gap-1 text-ki-tinte-weich">
              {#each ['Wohnung', 'Garage', 'Auto', 'Garten', 'Ablage'] as place (place)}
                <li class="flex min-h-ki-griff items-center gap-2 rounded-ki-2 px-2"><Icon name="box" class="text-ki-tinte-leise" />{place}</li>
              {/each}
            </ul>
          </Drawer>
        </div>
      </div>
    </div>
    <div class="flex flex-wrap items-center gap-3">
      <Button icon="list-check" count={2} onclick={() => (jobsOpen = true)}>Vorgänge öffnen</Button>
      <span class={caption}>Esc oder ein Druck außerhalb schließt; am Telefon wird die Schublade ein Vollblatt.</span>
    </div>
  </div>
  <Drawer bind:open={jobsOpen} title="Vorgänge" sub="1 läuft. Vorgänge laufen weiter, auch wenn die Schublade zu ist.">
    <Job title="Foto erkennen: Sahne" state="laeuft" value={60} step="Schritt 2 von 3: Bild auswerten" detail="60 Prozent, noch etwa 20 Sekunden">
      {#snippet actions()}<Button size="sm">Abbrechen</Button>{/snippet}
    </Job>
    <Job title="Anreichern: Vitamin-Tabletten" state="gescheitert" detail="Das Arzneiverzeichnis antwortet nicht.">
      {#snippet actions()}<Button size="sm">Entfernen</Button><Button size="sm" icon="rotate">Wiederholen</Button>{/snippet}
    </Job>
  </Drawer>
</Specimen>

<!-- Löschrückfrage -->
<Specimen id="kiste/confirm-delete">
  <div class="grid gap-5">
    <div class="grid grid-cols-[minmax(0,1fr)_24.5rem] items-start gap-6">
      <div>
        <p class={[EYEBROW, 'mb-2']}>Rechner: schmales Fenster mit Halten</p>
        <div data-oberflaeche="rechner" class={[stage, 'h-[38rem]']}>
          <ConfirmDelete preview open form="fenster" title="Spülenschrank löschen" question="Im Spülenschrank liegen 2 Einträge. Was soll mit ihnen geschehen?" affected={affectedNow} {consequence}>
            {#snippet choices()}{#each deleteWays as way (way.value)}<ChoiceCard name="loeschen-1" value={way.value} checked={deleteWay === way.value} label={way.label} note={way.note} onselect={(v) => (deleteWay = v)} />{/each}{/snippet}
          </ConfirmDelete>
        </div>
      </div>
      <div>
        <p class={[EYEBROW, 'mb-2']}>Telefon: Halbblatt, Halten in voller Breite</p>
        <div class={[phone, 'h-[38rem]']}>
          <ConfirmDelete preview open form="blatt" title="Spülenschrank löschen" question="Im Spülenschrank liegen 2 Einträge. Was soll mit ihnen geschehen?" affected={affectedNow} {consequence}>
            {#snippet choices()}{#each deleteWays as way (way.value)}<ChoiceCard name="loeschen-2" value={way.value} checked={deleteWay === way.value} label={way.label} note={way.note} onselect={(v) => (deleteWay = v)} />{/each}{/snippet}
          </ConfirmDelete>
        </div>
      </div>
    </div>
    <div class="flex flex-wrap items-center gap-3">
      <Button variant="danger" icon="trash-can" onclick={() => (deleteOpen = true)}>Spülenschrank löschen</Button>
      <Button icon="mobile-screen" onclick={() => (deleteSheetOpen = true)}>Als Blatt</Button>
      <span class={said} role="status">Gelöscht: {deleted}-mal · Wahl: {deleteWays.find((w) => w.value === deleteWay)?.label}</span>
    </div>
    <p class={caption}>Die Folgenvorschau nennt jedes betroffene Objekt mit Ort und Code. Erst Drücken und Halten (1,2 Sekunden) löst aus, Loslassen bricht ab.</p>
  </div>
  <ConfirmDelete bind:open={deleteOpen} form="fenster" title="Spülenschrank löschen" question="Im Spülenschrank liegen 2 Einträge. Was soll mit ihnen geschehen?" affected={affectedNow} {consequence} onconfirm={() => deleted++}>
    {#snippet choices()}{#each deleteWays as way (way.value)}<ChoiceCard name="loeschen-3" value={way.value} checked={deleteWay === way.value} label={way.label} note={way.note} onselect={(v) => (deleteWay = v)} />{/each}{/snippet}
  </ConfirmDelete>
  <ConfirmDelete bind:open={deleteSheetOpen} form="blatt" title="Spülenschrank löschen" question="Im Spülenschrank liegen 2 Einträge. Was soll mit ihnen geschehen?" affected={affectedNow} {consequence} onconfirm={() => deleted++}>
    {#snippet choices()}{#each deleteWays as way (way.value)}<ChoiceCard name="loeschen-4" value={way.value} checked={deleteWay === way.value} label={way.label} note={way.note} onselect={(v) => (deleteWay = v)} />{/each}{/snippet}
  </ConfirmDelete>
</Specimen>

<!-- Aufklappmenü -->
<Specimen id="kiste/menu">
  <div class="grid gap-5">
    <div class="grid grid-cols-[minmax(0,1fr)_24.5rem] items-start gap-6">
      <div data-oberflaeche="rechner" class="flex flex-wrap items-start gap-6">
        <div class="grid gap-2">
          <p class={EYEBROW}>Rechner (Vorschau)</p>
          <Menu items={menuItems} open preview label="Handlungen zu Milch" presentation="liste" onselect={(id) => (menuLast = id)} />
        </div>
        <div class="grid gap-2">
          <p class={EYEBROW}>Bedienbar</p>
          <Button
            iconRight={menuOpen ? 'chevron-up' : 'chevron-down'}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            onclick={(e) => {
              menuAnchor = e.currentTarget;
              menuOpen = !menuOpen;
            }}>Handlungen</Button
          >
          <p class={said} role="status">Zuletzt: {menuLast ? menuNames[menuLast] : 'nichts'} · Sortiert nach {menuNames[sortBy]}</p>
        </div>
      </div>
      <div>
        <p class={[EYEBROW, 'mb-2']}>Telefon: Aktions-Blatt</p>
        <div class={[phone, 'h-[24rem]']}>
          <Menu items={actionItems} open preview label="Handlungen zu Milch" title="Milch" presentation="blatt" />
        </div>
      </div>
    </div>
    <p class={caption}>Pfeile wandern, Eingabe wählt, Esc und Tab schließen. Haken für die Sortierung, Kürzel in Mono, gesperrt mit Grund, Gefahr in Ochsenblut.</p>
  </div>
  <Menu
    items={menuItems}
    bind:open={menuOpen}
    anchor={menuAnchor}
    label="Handlungen zu Milch"
    presentation="liste"
    onselect={(id) => {
      if (['name', 'haltbarkeit', 'menge'].includes(id)) sortBy = id;
      else menuLast = id;
    }}
  />
</Specimen>

<!-- Zeilenaktionen -->
<Specimen id="kiste/row-actions">
  <div class="grid grid-cols-[minmax(0,1fr)_24.5rem] items-start gap-6">
    <div data-oberflaeche="rechner" class="grid gap-3">
      <EntryList variant="kompakt" label="Spülenschrank">
        {#each shelfRows as row (row.code)}
          <EntryRow {...row} href="#">
            {#snippet actions()}<RowActions items={actionItems} name={row.name} presentation="liste" onselect={(id) => (rowLast = `${row.name}: ${actionItems.find((a) => a.id === id)?.label}`)} />{/snippet}
          </EntryRow>
        {/each}
      </EntryList>
      <div class="flex items-start gap-2">
        <span class={caption}>Offen (Vorschau):</span>
        <RowActions items={actionItems} name="Spülmittel" presentation="liste" open preview />
      </div>
      <p class={said} role="status">Zuletzt: {rowLast || 'nichts'}</p>
    </div>
    <div data-oberflaeche="handy" class="grid gap-2">
      <EntryList label="Spülenschrank">
        {#each shelfRows as row (row.code)}
          <EntryRow {...row} href="#">
            {#snippet actions()}<RowActions items={actionItems} name={row.name} presentation="blatt" onselect={(id) => (rowLast = `${row.name}: ${actionItems.find((a) => a.id === id)?.label}`)} />{/snippet}
          </EntryRow>
        {/each}
      </EntryList>
      <p class={caption}>Am Telefon öffnet der Knopf das Aktions-Blatt mit dem Namen als Titel.</p>
    </div>
  </div>
</Specimen>

<!-- Schwebehinweis -->
<Specimen id="kiste/tooltip">
  <div data-oberflaeche="rechner" class="grid gap-6">
    <div class="grid min-h-28 grid-cols-[20rem_20rem] items-start justify-between gap-10">
      <div class="grid content-start gap-2">
        <p class={EYEBROW}>Vorschau</p>
        <Tooltip preview text="Öffnet das Fenster zum Anlegen mit allen Feldern der Kategorie.">
          <Button variant="primary" icon="plus">Hinzufügen</Button>
        </Tooltip>
      </div>
      <div class="grid content-start justify-items-end gap-2">
        <p class={EYEBROW}>Am rechten Rand nach links</p>
        <Tooltip preview align="end" text="Bearbeiten: Name, Ort, Mengen und Bilder">
          <IconButton variant="bare" icon="pen" label="Bearbeiten" />
        </Tooltip>
      </div>
    </div>
    <div class="grid gap-2">
      <p class={EYEBROW}>Bevorzugte Lage (Vorschau)</p>
      <Grid cols={{ base: 2, '@4xl': 4 }} gap={4}>
        {#each sides as s (s.value)}
          <div class={['grid h-36 place-items-center rounded-ki-2 border border-ki-papier-linie bg-ki-papier', s.value === 'left' ? 'justify-items-end pr-4' : s.value === 'right' ? 'justify-items-start pl-4' : '']}>
            <Tooltip preview side={s.value} text="Lage {sideNames[s.value]}">
              <Button size="sm">{s.label}</Button>
            </Tooltip>
          </div>
        {/each}
      </Grid>
    </div>
    <div class="flex flex-wrap items-center gap-6">
      <p class={EYEBROW}>Bedienbar: überfahren oder Fokus</p>
      <Segmented options={sides} bind:value={tipSide} label="Lage der Kurzinfo" />
      <Tooltip side={tipSide} text="Zeigt alle Bewegungen der letzten 30 Tage.">
        <Button icon="clock-rotate-left">Verlauf</Button>
      </Tooltip>
      <Tooltip side={tipSide} text="Gesperrt: Erst nach dem Zählen möglich">
        <Button icon="arrows-rotate" disabled reason="Erst nach dem Zählen möglich">Neu zählen</Button>
      </Tooltip>
    </div>
    <p class={caption}>Gesperrte Knöpfe nehmen keinen Zeiger an; der Hinweis hängt am Rahmen und nennt den Grund, der zusätzlich sichtbar daneben steht. Esc schließt.</p>
  </div>
</Specimen>

<!-- Infofenster -->
<Specimen id="kiste/popover">
  <div data-oberflaeche="rechner" class="grid gap-4">
    <div class="@container"><div class="grid min-h-[15rem] grid-cols-[minmax(0,1fr)] items-start gap-10 @4xl:grid-cols-[22rem_minmax(0,1fr)]">
      <div class="grid content-start gap-2">
        <p class={EYEBROW}>Vorschau: Schrift im Seitenfuß</p>
        <Popover title="Schriftgröße" open preview>
          {#snippet trigger({ open, toggle, id })}
            <IconButton icon="text-height" label="Schriftgröße" aria-expanded={open} aria-controls={id} onclick={toggle} />
          {/snippet}
          <p>Gilt für alle Ansichten und bleibt gespeichert.</p>
          <div class="flex flex-wrap items-center gap-2">
            <Button size="sm" disabled={fontStep <= 75} onclick={() => (fontStep -= 10)}>A-</Button>
            <span class="ki-zahl w-12 text-center whitespace-nowrap">{fontStep} %</span>
            <Button size="sm" disabled={fontStep >= 200} onclick={() => (fontStep += 10)}>A+</Button>
            <Button size="sm" variant="quiet" disabled={fontStep === 100} onclick={() => (fontStep = 100)}>Normal</Button>
          </div>
        </Popover>
      </div>
      <div class="grid content-start gap-2">
        <p class={EYEBROW}>Vorschau: bevorzugt rechts</p>
        <div class="min-h-[11rem]">
          <Popover title="Haltbarkeit" side="right" open preview>
            {#snippet trigger({ open, toggle, id })}
              <IconButton icon="hourglass-half" label="Haltbarkeit erklären" aria-expanded={open} aria-controls={id} onclick={toggle} />
            {/snippet}
            <p>Seitlich am Auslöser, wenn rechts Platz ist; sonst links.</p>
          </Popover>
        </div>
        <p class={EYEBROW}>Bedienbar</p>
        <Segmented options={sides} bind:value={popSide} label="Lage des Infofensters" />
        <Popover title="Was heißt bald fällig?" side={popSide} bind:open={popOpen}>
          {#snippet trigger({ open, toggle, id })}
            <Button icon="circle-info" aria-expanded={open} aria-controls={id} onclick={toggle}>Bald fällig</Button>
          {/snippet}
          <p>Alles, was in den nächsten 7 Tagen abläuft. Die Frist stellst du in den Einstellungen ein.</p>
          {#snippet actions()}<Button size="sm" variant="primary" onclick={() => (popOpen = false)}>Verstanden</Button>{/snippet}
        </Popover>
        <p class={said} role="status">Infofenster {popOpen ? 'offen' : 'zu'} · bevorzugt {sideNames[popSide]}; ohne Platz auf der Gegenseite</p>
      </div>
    </div></div>
  </div>
</Specimen>

<!-- Hilfefenster -->
<Specimen id="kiste/help-window">
  <div class="grid gap-4">
    <div data-oberflaeche="rechner" class={[stage, 'h-[30rem]']}>
      <div class="p-6"><p class="ki-titelschrift text-ki-titel">Kühlschrank</p><p class="text-ki-tinte-leise">Die Seite bleibt bedienbar, das Hilfefenster liegt darüber.</p></div>
      <HelpWindow open preview topics={helpTopics} bind:topic={helpTopic} x={180} y={56} width={680} height={340}>
        {#snippet children(current)}
          <div class="grid gap-3">
            <h3 class="text-ki-titel-3">{helpTopics.find((t) => t.id === current)?.label}</h3>
            <p class="text-ki-tinte-weich">{helpText[current ?? 'erste']}</p>
          </div>
        {/snippet}
      </HelpWindow>
    </div>
    <div class="flex flex-wrap items-center gap-3">
      <Button icon="circle-info" onclick={() => (helpOpen = true)}>Hilfe öffnen</Button>
      <span class={caption}>Am Kopf verschieben, am Griff unten rechts in der Größe ziehen; F6 wechselt zwischen Seite und Hilfefenster.</span>
    </div>
  </div>
  <HelpWindow bind:open={helpOpen} topics={helpTopics} bind:topic={helpTopic} x={120} y={120}>
    {#snippet children(current)}
      <div class="grid gap-3">
        <h3 class="text-ki-titel-3">{helpTopics.find((t) => t.id === current)?.label}</h3>
        <p class="text-ki-tinte-weich">{helpText[current ?? 'erste']}</p>
      </div>
    {/snippet}
  </HelpWindow>
</Specimen>

<!-- Bildbetrachter -->
<Specimen id="kiste/image-viewer">
  <div class="grid gap-5">
    <div class="grid grid-cols-[minmax(0,1fr)_24.5rem] items-start gap-6">
      <div>
        <p class={[EYEBROW, 'mb-2']}>Rechner</p>
        <div class={[stage, 'h-[34rem]']}>
          <ImageViewer open preview form="rechner" items={photos} bind:index={viewerIndex}>
            {#snippet image(item)}<Bild bild={bildFuer(item.id)} eager />{/snippet}
            {#snippet actions()}
              <Button icon="rotate-right">Drehen</Button>
              <Button icon="star">Als Titelbild</Button>
              <Button icon="download">Herunterladen</Button>
            {/snippet}
          </ImageViewer>
        </div>
      </div>
      <div>
        <p class={[EYEBROW, 'mb-2']}>Telefon</p>
        <div class={[phone, 'h-[34rem]']}>
          <ImageViewer open preview form="handy" items={photos} bind:index={phoneViewerIndex}>
            {#snippet image(item)}<Bild bild={bildFuer(item.id)} eager />{/snippet}
          </ImageViewer>
        </div>
      </div>
    </div>
    <div class="flex flex-wrap items-center gap-3">
      <Button icon="image" onclick={() => (viewerOpen = true)}>Bilder ansehen</Button>
      <span class={said} role="status">Rechner: Bild {viewerIndex + 1} von {photos.length} · Telefon: Bild {phoneViewerIndex + 1} von {photos.length}</span>
    </div>
    <p class={caption}>Nachtfläche in beiden Themen, Bild immer ganz eingepasst. Pfeil links und rechts blättern, R dreht, Esc schließt; am Rand ist Blättern gesperrt.</p>
  </div>
  <ImageViewer bind:open={viewerOpen} items={photos} bind:index={viewerIndex}>
    {#snippet image(item)}<Bild bild={bildFuer(item.id)} eager />{/snippet}
    {#snippet actions()}
      <Button icon="rotate-right">Drehen</Button>
      <Button icon="star">Als Titelbild</Button>
    {/snippet}
  </ImageViewer>
</Specimen>

<!-- Scanner -->
<Specimen id="kiste/scanner">
  <div class="grid gap-5">
    <div class="grid grid-cols-[minmax(0,1fr)_24.5rem] items-start gap-6">
      <div>
        <p class={[EYEBROW, 'mb-2']}>Rechner: Schublade</p>
        <div data-oberflaeche="rechner" class={[stage, 'h-[56rem]']}>
          <div class="p-6"><p class="ki-titelschrift text-ki-titel">Kühlschrank</p></div>
          <Scanner open preview form="schublade" bind:mode={scanMode} bind:light={scanLight} target={{ label: 'Neues kommt nach', name: 'Kühlschrank' }} ontarget={() => {}} log={scanLog}>
            {#snippet footer()}<Button>Code tippen</Button><Button variant="primary">Fertig</Button>{/snippet}
          </Scanner>
        </div>
      </div>
      <div>
        <p class={[EYEBROW, 'mb-2']}>Telefon: Vollfläche, Anzahl über 1, Treffer</p>
        <div class={[phone, 'h-[56rem]']}>
          <Scanner
            open
            preview
            form="handy"
            bind:mode={scanMode}
            bind:light={scanLight}
            target={{ label: 'Neues kommt nach', name: 'Kühlschrank' }}
            ontarget={() => {}}
            more={scanAmount > 1}
            moreText={scanAmount > 1 ? `Nächster Scan zählt ${scanAmount}, danach wieder 1` : 'Jeder Scan zählt 1'}
            flash="gut"
            log={scanLog}
          >
            {#snippet amount()}<QuantityStepper bind:value={scanAmount} min={1} max={99} label="Anzahl für den nächsten Scan" />{/snippet}
            {#snippet result()}
              <Panel>
                <p class="flex items-center gap-3"><Icon name="cow" class="text-ki-tinte-leise" /><span class="grid"><b class="font-semibold">Milch</b><small class="text-ki-klein text-ki-tinte-leise">1 Tetrapack dazu, jetzt 4 Tetrapack</small></span></p>
                <div class="flex flex-wrap gap-2"><Button size="sm">Rückgängig</Button><Button size="sm" icon="camera">Haltbarkeit</Button></div>
              </Panel>
            {/snippet}
            {#snippet footer()}<Button>Code tippen</Button><Button variant="primary">Fertig</Button>{/snippet}
          </Scanner>
        </div>
      </div>
    </div>
    <div class="flex flex-wrap items-center gap-3">
      <Button icon="qrcode" onclick={() => (scanOpen = true)}>Scanner öffnen</Button>
      <span class={said} role="status">Art: {scanMode === 'einbuchen' ? 'Einbuchen' : scanMode === 'verbrauchen' ? 'Verbrauchen' : scanMode === 'nachschlagen' ? 'Nachschlagen' : 'Umräumen'} · Licht {scanLight ? 'an' : 'aus'}</span>
    </div>
  </div>
  <Scanner bind:open={scanOpen} bind:mode={scanMode} bind:light={scanLight} target={{ label: 'Neues kommt nach', name: 'Kühlschrank' }} log={scanLog}>
    {#snippet footer()}<Button>Code tippen</Button><Button variant="primary" onclick={() => (scanOpen = false)}>Fertig</Button>{/snippet}
  </Scanner>
</Specimen>
