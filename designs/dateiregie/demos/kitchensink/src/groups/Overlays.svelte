<script>
  // Muster der Gruppe Überlagerungen (Vorgabe G1, F3, 5.4 und Abschnitt 4): je Kennung eine offene Vorschau in einer
  // Musterfläche (sofort sichtbar, ohne der Seite den Fokus zu nehmen) und ein Knopf, der das echte Teil mit
  // Fokusfalle und Escape öffnet.
  import {
    Dialog,
    Backdrop,
    ConfirmDelete,
    Drawer,
    Menu,
    Tooltip,
    Popover,
    Button,
    IconButton,
    Segmented,
    Surface,
    Sidebar,
    SidebarSection,
    RootFolder,
    FolderTree,
    Stepper,
    StateBadge,
    PhoneHeader,
    PhoneMore,
    Icon,
    LABEL,
  } from '@designkatalog/dateiregie';
  import Specimen from '../Specimen.svelte';

  const caption = 'mb-2 text-dr-marke text-dr-text-2';
  const said = 'text-dr-marke text-dr-text-2';
  const stage = 'relative overflow-hidden rounded-dr-r3 border border-dr-rand bg-dr-hg';
  const phone = 'relative mx-auto flex h-[34rem] w-[24.375rem] max-w-full flex-col overflow-hidden rounded-dr-r3 border border-dr-rand bg-dr-hg';

  // Fenster
  let settingsOpen = $state(false);
  let lockedOpen = $state(false);
  let scheme = $state('system');
  const schemes = [
    { value: 'system', label: 'System' },
    { value: 'hell', label: 'Hell' },
    { value: 'dunkel', label: 'Dunkel' },
  ];
  const schemeNames = { system: 'System', hell: 'Hell', dunkel: 'Dunkel' };
  let font = $state(100);
  let dialogClosed = $state(0);

  // Löschbestätigung
  let confirmShown = $state(true);
  let confirmResult = $state('');
  let confirmDialogOpen = $state(false);
  const affectedProfile = [
    { id: 'a', name: 'Belege fortlaufend', detail: 'Namen', path: 'Profil Belege / Belege fortlaufend' },
    { id: 'b', name: 'Rechnungen nach Datum', detail: 'Auswahl', path: 'Profil Belege / Rechnungen nach Datum' },
  ];
  const affectedFiles = [
    { id: '1', name: 'Atlas der Welt.epub', path: '/Users/beispiel/Ablage/Bücher/Atlas der Welt.epub' },
    { id: '2', name: 'Aufnahme Probe.m4a', path: '/Users/beispiel/Ablage/Gemischt/Aufnahme Probe.m4a' },
    { id: '3', name: 'Bildschirmfoto 2026-11-02.png', path: '/Users/beispiel/Ablage/Fotos/Bildschirmfoto 2026-11-02.png' },
    { id: '4', name: 'Beleg-001.pdf', path: '/Users/beispiel/Ablage/Belege 2026/Beleg-001.pdf' },
    { id: '5', name: 'Beleg-002.pdf', path: '/Users/beispiel/Ablage/Belege 2026/Beleg-002.pdf' },
    { id: '6', name: 'Kopie von Notizen.txt', path: '/Users/beispiel/Ablage/Gemischt/Kopie von Notizen.txt' },
  ];

  // Schublade
  let drawerOpen = $state(false);
  let sheetOpen = $state(false);
  let step = $state('auswahl');
  const steps = [
    { id: 'auswahl', label: 'Auswählen', state: '7 ausgewählt', light: 'gut' },
    { id: 'namen', label: 'Benennen', state: '4 bereit, 2 Konflikte', light: 'warn' },
    { id: 'ergebnis', label: 'Ergebnis', state: 'nach dem Umbenennen', light: 'aus', disabled: true },
  ];
  const folderPath = [{ id: 'ablage', name: 'Ablage' }];
  const subfolders = [
    { id: 'belege', name: 'Belege 2026' },
    { id: 'buecher', name: 'Bücher' },
    { id: 'fotos', name: 'Fotos' },
  ];
  const moreItems = [
    { id: 'verlauf', label: 'Verlauf', icon: 'clock-rotate-left' },
    { id: 'vorlagen', label: 'Vorlagen', icon: 'bookmark', iconVariant: 'regular' },
    { id: 'einstellungen', label: 'Einstellungen', icon: 'sliders' },
  ];

  // Menü
  let menuLast = $state('');
  const rowMenu = [
    { id: 'zeigen', label: 'Im Ordner zeigen', icon: 'eye', iconVariant: 'regular', shortcut: '⌘R' },
    { id: 'kopieren', label: 'Pfad kopieren', icon: 'copy', iconVariant: 'regular', shortcut: '⌥⌘C' },
    { id: 'hand', label: 'Name von Hand', icon: 'pen', shortcut: '↵' },
    { id: 'auslassen', label: 'Auslassen', icon: 'ban', disabled: true, reason: 'Schon ausgelassen' },
    { separator: true },
    { id: 'entfernen', label: 'Aus der Auswahl entfernen', icon: 'xmark', danger: true },
  ];
  const sortMenu = $derived([
    { heading: 'Sortieren nach' },
    { id: 'name', label: 'Name', checked: sortBy === 'name' },
    { id: 'groesse', label: 'Größe', checked: sortBy === 'groesse' },
    { id: 'datum', label: 'Geändert', checked: sortBy === 'datum' },
  ]);
  let sortBy = $state('name');
  const menuNames = { zeigen: 'Im Ordner zeigen', kopieren: 'Pfad kopieren', hand: 'Name von Hand', entfernen: 'Aus der Auswahl entfernen' };
  const sortNames = { name: 'Name', groesse: 'Größe', datum: 'Geändert' };

  // Infofenster
  let popoverOpen = $state(false);
</script>

<!-- G1 Fenster -->
<Specimen id="dateiregie/dialog">
  <div class="grid gap-5">
    <div class="grid grid-cols-2 gap-4">
      <div>
        <p class={caption}>Schmal (38rem): Einstellungen</p>
        <div class={[stage, 'h-[26rem]']}>
          <Dialog preview open title="Einstellungen" size="narrow">
            <Surface class="grid gap-3 p-4">
              <p class={[LABEL, 'flex items-center gap-2']}><Icon name="palette" />Darstellung</p>
              <div class="grid grid-cols-[var(--dr-bez-b)_minmax(0,1fr)] items-center gap-x-3 gap-y-2">
                <span class="text-dr-klein font-semibold text-dr-text-2">Farbschema</span>
                <Segmented label="Farbschema" options={schemes} bind:value={scheme} class="justify-self-start" />
                <span class="text-dr-klein font-semibold text-dr-text-2">Schriftgröße</span>
                <div class="flex flex-wrap items-center gap-2">
                  <Button size="sm" disabled={font <= 75} onclick={() => (font -= 10)}>A-</Button>
                  <span class="dr-zahl w-14 text-center text-dr-klein whitespace-nowrap">{font} %</span>
                  <Button size="sm" disabled={font >= 200} onclick={() => (font += 10)}>A+</Button>
                  <Button size="sm" disabled={font === 100} onclick={() => (font = 100)}>Normal</Button>
                </div>
              </div>
            </Surface>
          </Dialog>
        </div>
        <p class={['mt-2', said]} role="status">Farbschema {schemeNames[scheme]} · Schrift <span class="dr-zahl">{font} %</span> · Normal gesperrt bei 100 %</p>
      </div>
      <div>
        <p class={caption}>Klein (28rem), gesperrt während einer Arbeit: Schließen und Escape gesperrt</p>
        <div class={[stage, 'h-[26rem]']}>
          <Dialog preview open title="Verlauf" size="small" locked lockedReason="Schließen geht erst, wenn die Rücknahme fertig ist.">
            <Surface class="grid gap-2 p-4">
              <p class="flex items-center justify-between gap-2"><b class="font-semibold">Auftrag vom 03.11.2026</b><StateBadge state="zwischen" /></p>
              <p class="text-dr-klein text-dr-text-2">4 Dateien werden zurückgenommen.</p>
            </Surface>
          </Dialog>
        </div>
      </div>
    </div>
    <div class="flex flex-wrap items-center gap-3">
      <Button icon="sliders" onclick={() => (settingsOpen = true)}>Einstellungen öffnen</Button>
      <Button icon="lock" onclick={() => (lockedOpen = true)}>Gesperrtes Fenster öffnen</Button>
      <span class={said} role="status">Geschlossen: <span class="dr-zahl">{dialogClosed}</span>-mal</span>
    </div>
  </div>
  <Dialog bind:open={settingsOpen} title="Einstellungen" size="narrow" onclose={() => dialogClosed++}>
    <Surface class="grid gap-3 p-4">
      <p class={[LABEL, 'flex items-center gap-2']}><Icon name="palette" />Darstellung</p>
      <Segmented label="Farbschema" options={schemes} bind:value={scheme} class="justify-self-start" />
      <p class="text-dr-klein text-dr-text-2">Escape oder "Schließen" schließt das Fenster, der Fokus kehrt zum Knopf zurück.</p>
    </Surface>
  </Dialog>
  <Dialog bind:open={lockedOpen} title="Rücknahme läuft" size="small" locked lockedReason="Schließen geht erst, wenn die Rücknahme fertig ist.">
    <Surface class="grid gap-2 p-4">
      <p class="text-dr-klein text-dr-text-2">Hier endet die Arbeit nur über den Knopf unten.</p>
    </Surface>
    {#snippet actions()}
      <Button variant="danger" icon="xmark" onclick={() => (lockedOpen = false)}>Abbrechen</Button>
    {/snippet}
  </Dialog>
</Specimen>

<!-- Abdunkeln -->
<Specimen id="dateiregie/backdrop">
  <div class={[stage, 'h-56']}>
    <div class="grid gap-3 p-4">
      <Surface class="grid gap-2 p-4">
        <p class={LABEL}>Arbeitsfläche dahinter</p>
        <p class="text-dr-klein text-dr-text-2">Das Abdunkeln legt sich über alles, im Dunkel kräftiger (Schwarz 60 %).</p>
      </Surface>
    </div>
    <Backdrop contained />
  </div>
</Specimen>

<!-- F3 Löschbestätigung -->
<Specimen id="dateiregie/confirm-delete">
  <div class="grid gap-5">
    <div>
      <p class={caption}>Für sich, mit betroffenen Vorlagen samt Ort (bedienbar)</p>
      {#if confirmShown}
        <ConfirmDelete
          question={'Profil "Belege" löschen?'}
          consequence="Mit dem Profil verschwinden diese 2 Vorlagen:"
          items={affectedProfile}
          location="vorlagen.json"
          onkeep={() => {
            confirmShown = false;
            confirmResult = 'behalten';
          }}
          onconfirm={() => {
            confirmShown = false;
            confirmResult = 'gelöscht (Muster: es wird nichts gelöscht)';
          }}
        />
      {:else}
        <div class="flex flex-wrap items-center gap-3">
          <Button icon="rotate-left" onclick={() => (confirmShown = true)}>Rückfrage wieder zeigen</Button>
        </div>
      {/if}
      <p class={['mt-2', said]} role="status">Ergebnis: {confirmResult || 'noch offen'}</p>
    </div>
    <div class="grid grid-cols-2 gap-4">
      <div>
        <p class={caption}>Viele Objekte: die Liste rollt ab 144 px</p>
        <ConfirmDelete
          question="6 Dateien aus dem Verlauf löschen?"
          consequence="Die Einträge verschwinden aus dem Protokoll dieses Stammordners; die Dateien selbst bleiben:"
          items={affectedFiles}
          location="/Users/beispiel/Ablage/.dateiregie/protokoll.jsonl"
        />
      </div>
      <div>
        <p class={caption}>Löschen läuft: beide Knöpfe gesperrt</p>
        <ConfirmDelete question={'Vorlage "Alle E-Books ohne Entwürfe" löschen?'} location="vorlagen.json" busy />
      </div>
    </div>
    <div>
      <p class={caption}>Im Fenster über dem Inhalt (wie im Fenster Vorlagen)</p>
      <div class={[stage, 'h-[24rem]']}>
        <Dialog preview open title="Vorlagen">
          <ConfirmDelete question={'Vorlage "Alle E-Books ohne Entwürfe" löschen?'} location="vorlagen.json" />
          <Surface class="grid gap-2 p-4">
            <p class={[LABEL, 'flex items-center gap-2']}><Icon name="bookmark" variant="regular" />Vorlagen in Allgemein</p>
            <p class="text-dr-klein text-dr-text-2">Alle E-Books ohne Entwürfe · Fortlaufend nummerieren · Kopie-Zusatz entfernen</p>
          </Surface>
        </Dialog>
      </div>
    </div>
    <div class="flex flex-wrap items-center gap-3">
      <Button variant="danger" icon="trash-can" onclick={() => (confirmDialogOpen = true)}>Profil löschen</Button>
      <span class={said}>öffnet die Rückfrage als Fenster; der Fokus steht auf "Behalten".</span>
    </div>
  </div>
  <Dialog bind:open={confirmDialogOpen} title="Profil löschen" size="narrow" role="alertdialog" initial="[data-behalten] button">
    <div data-behalten>
      <ConfirmDelete
        question={'Profil "Belege" löschen?'}
        consequence="Mit dem Profil verschwinden diese 2 Vorlagen:"
        items={affectedProfile}
        location="vorlagen.json"
        onkeep={() => (confirmDialogOpen = false)}
        onconfirm={() => {
          confirmDialogOpen = false;
          confirmResult = 'gelöscht (Muster: es wird nichts gelöscht)';
        }}
      />
    </div>
  </Dialog>
</Specimen>

<!-- 5.4 Schublade -->
<Specimen id="dateiregie/drawer">
  <div class="grid gap-4">
    <div class={[stage, 'h-[34rem]']}>
      <div class="grid gap-3 p-4 pl-[18rem]">
        <Surface class="grid gap-2 p-4">
          <p class={LABEL}>Arbeitsfläche</p>
          <p class="text-dr-klein text-dr-text-2">Am Tablet hochkant kommt die Seitenleiste als Schublade von links.</p>
        </Surface>
      </div>
      <Drawer preview open title="Ordner und Ablauf">
        <SidebarSection label="Stammordner"><RootFolder name="Ablage" path="/Users/beispiel/Ablage" /></SidebarSection>
        <SidebarSection label="Ordner"><FolderTree path={folderPath} {subfolders} /></SidebarSection>
        <SidebarSection label="Ablauf"><Stepper {steps} bind:current={step} /></SidebarSection>
      </Drawer>
    </div>
    <div class="flex flex-wrap items-center gap-3">
      <Button icon="bars" onclick={() => (drawerOpen = true)}>Schublade öffnen</Button>
      <span class={said}>Escape, "Schließen" oder Tippen aufs Abdunkeln schließen.</span>
    </div>
  </div>
  <Drawer bind:open={drawerOpen} title="Ordner und Ablauf">
    <SidebarSection label="Stammordner"><RootFolder name="Ablage" path="/Users/beispiel/Ablage" /></SidebarSection>
    <SidebarSection label="Ordner"><FolderTree path={folderPath} {subfolders} /></SidebarSection>
    <SidebarSection label="Ablauf"><Stepper {steps} bind:current={step} /></SidebarSection>
  </Drawer>
</Specimen>

<Specimen id="dateiregie/sheet">
  <div class="grid grid-cols-2 items-start gap-6">
    <div class={phone}>
      <PhoneHeader name="Dateiregie" status={{ tone: 'gut', label: 'Leitstelle bereit' }} />
      <div class="flex-1"></div>
      <Drawer side="bottom" preview open title="Ordner">
        <RootFolder name="Ablage" />
        <FolderTree path={folderPath} {subfolders} size="lg" />
      </Drawer>
    </div>
    <div class="grid content-start gap-3">
      <p class={said}>Tafel von unten mit Griff, höchstens 92 % hoch; der Inhalt rollt, der Kopf steht.</p>
      <div class="flex flex-wrap items-center gap-3">
        <Button icon="ellipsis" onclick={() => (sheetOpen = true)}>Tafel von unten öffnen</Button>
      </div>
    </div>
  </div>
  <Drawer side="bottom" bind:open={sheetOpen} title="Mehr">
    <PhoneMore items={moreItems} status={{ tone: 'gut', label: 'Leitstelle bereit', text: 'Anweisungen werden übersetzt.' }} onselect={() => (sheetOpen = false)} />
  </Drawer>
</Specimen>

<!-- Menü -->
<Specimen id="dateiregie/menu">
  <div class="grid gap-5">
    <div class="flex flex-wrap items-start gap-3">
      <Menu label="Zeile" icon="ellipsis" iconOnly trigger="quiet" items={rowMenu} onselect={(id) => (menuLast = menuNames[id])} />
      <Menu label="Sortieren" icon="arrow-down-wide-short" items={sortMenu} onselect={(id) => (sortBy = id)} />
      <Menu label="Klein" size="sm" items={rowMenu} onselect={(id) => (menuLast = menuNames[id])} />
      <Menu label="Groß" size="lg" items={rowMenu} onselect={(id) => (menuLast = menuNames[id])} />
      <Menu label="Gesperrt" items={rowMenu} disabled />
      <span class={['self-center', said]} role="status">Zuletzt: {menuLast || 'noch nichts'} · Sortiert nach {sortNames[sortBy]} · "Gesperrt": keine Zeile gewählt</span>
    </div>
    <div class="flex flex-wrap items-start gap-6">
      <div>
        <p class={caption}>Offen: Kürzel, gesperrt mit Grund, gefährlicher Eintrag</p>
        <Menu label="Zeile" icon="ellipsis" iconOnly trigger="quiet" items={rowMenu} preview />
      </div>
      <div>
        <p class={caption}>Offen: Wahlgruppe mit Überschrift</p>
        <Menu label="Sortieren" icon="arrow-down-wide-short" items={sortMenu} onselect={(id) => (sortBy = id)} preview />
      </div>
      <div>
        <p class={caption}>Offen: groß fürs Telefon, Einträge 44 px</p>
        <Menu label="Zeile" icon="ellipsis" iconOnly trigger="quiet" size="lg" items={rowMenu} preview />
      </div>
    </div>
    <div class="grid max-w-[26rem] gap-1">
      <p class={caption}>In einem Rollbereich: die Tafel schwebt über dessen Rand; fehlt unten der Platz, öffnet sie nach oben</p>
      <ul data-probe="menue-rollbereich" class="m-0 grid max-h-36 list-none overflow-y-auto rounded-dr-r3 border border-dr-rand bg-dr-flaeche p-0">
        {#each ['bericht-2026.pdf', 'tabelle-mai.csv', 'foto-0412.jpg', 'notiz.md', 'aufnahme-03.mp3', 'vortrag.pdf'] as file (file)}
          <li class="flex min-h-dr-h2 items-center justify-between gap-2 px-3 [&+&]:border-t [&+&]:border-dr-rand">
            <span class="dr-code min-w-0 dr-umbruch text-dr-klein">{file}</span>
            <Menu label="Mehr zu {file}" icon="ellipsis" iconOnly trigger="quiet" size="sm" align="end" items={rowMenu} onselect={(id) => (menuLast = menuNames[id])} />
          </li>
        {/each}
      </ul>
    </div>
  </div>
</Specimen>

<!-- Kurzinfo -->
<Specimen id="dateiregie/tooltip">
  <div class="grid grid-cols-[minmax(0,1fr)] gap-6">
    <!-- Spalten so breit wie die längste Kurzinfo (20rem): passt keine dritte daneben, bricht sie in die nächste Reihe um, statt die mittlere zu überdecken -->
    <div class="grid grid-cols-[repeat(auto-fill,minmax(min(100%,20rem),1fr))] items-start gap-x-8 gap-y-14 pb-14">
      <div>
        <p class={caption}>Offen: mit Kürzel</p>
        <Tooltip text="Darstellung und Leitstelle" shortcut="⌘," open>
          {#snippet children(attrs)}<IconButton icon="sliders" label="Einstellungen" variant="quiet" {...attrs} />{/snippet}
        </Tooltip>
      </div>
      <div>
        <p class={caption}>Offen: Sperrgrund an gesperrtem Knopf</p>
        <Tooltip text="Rückgängig geht erst nach dem Umbenennen" reason open>
          {#snippet children(attrs)}<Button icon="rotate-left" disabled {...attrs}>Rückgängig</Button>{/snippet}
        </Tooltip>
      </div>
      <div>
        <p class={caption}>Offen: langer Text bricht bei 20rem um</p>
        <Tooltip text="Alle Umbenennungen in diesem Stammordner mit Zeit, Anzahl und Rückgängig; beschädigte Einträge erscheinen mit Raute." open>
          {#snippet children(attrs)}<Button icon="clock-rotate-left" variant="quiet" {...attrs}>Verlauf</Button>{/snippet}
        </Tooltip>
      </div>
    </div>
    <div>
      <p class={caption}>Bedienbar: Zeiger verweilen lassen (400 ms) oder mit Tab hinspringen</p>
      <div class="flex flex-wrap items-center gap-3">
        <Tooltip text="Alle Umbenennungen in diesem Stammordner" shortcut="⌘⇧H">
          {#snippet children(attrs)}<Button icon="clock-rotate-left" {...attrs}>Verlauf</Button>{/snippet}
        </Tooltip>
        <Tooltip text="Gespeicherte Anweisungen in Profilen" shortcut="⌘⇧V">
          {#snippet children(attrs)}<IconButton icon="bookmark" iconVariant="regular" label="Vorlagen" {...attrs} />{/snippet}
        </Tooltip>
        <Tooltip text="Weiter geht erst mit mindestens einer ausgewählten Datei" reason>
          {#snippet children(attrs)}<Button variant="primary" iconRight="arrow-right" disabled {...attrs}>Weiter: 0 Dateien benennen</Button>{/snippet}
        </Tooltip>
        <Tooltip text="Oberhalb, wenn unten kein Platz ist" placement="top">
          {#snippet children(attrs)}<Button variant="quiet" icon="circle-info" {...attrs}>Oben</Button>{/snippet}
        </Tooltip>
      </div>
    </div>
  </div>
</Specimen>

<!-- Infofenster -->
<Specimen id="dateiregie/popover">
  <div class="grid grid-cols-2 items-start gap-6">
    <div>
      <p class={caption}>Offen</p>
      <Popover title="Platzhalter im Namen" preview>
        {#snippet trigger(attrs)}<Button size="sm" variant="quiet" icon="circle-info" {...attrs}>Platzhalter</Button>{/snippet}
        <p><span class="dr-code text-dr-text">{'{nr}'}</span> setzt die laufende Nummer ein, <span class="dr-code text-dr-text">{'{datum}'}</span> das Änderungsdatum.</p>
        <p>Beispiel: Beleg-{'{nr}'} wird Beleg-001, Beleg-002 und so weiter.</p>
      </Popover>
    </div>
    <div>
      <p class={caption}>Bedienbar: Klick öffnet, Escape und Klick außerhalb schließen</p>
      <Popover title="Geladen halten" bind:open={popoverOpen}>
        {#snippet trigger(attrs)}<IconButton icon="circle-question" iconVariant="regular" label="Was heißt geladen halten?" variant="quiet" {...attrs} />{/snippet}
        <p>So lange bleibt das Modell nach jeder Anfrage geladen. 0 entlädt sofort, höchstens 3600 Sekunden.</p>
        {#snippet footer()}<Button size="sm" onclick={() => (popoverOpen = false)}>Verstanden</Button>{/snippet}
      </Popover>
      <p class={['mt-2', said]} role="status">Infofenster {popoverOpen ? 'offen' : 'zu'}</p>
    </div>
  </div>
</Specimen>
