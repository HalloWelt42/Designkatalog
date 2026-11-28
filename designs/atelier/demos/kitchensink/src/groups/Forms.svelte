<script>
  import {
    Field,
    FieldMessage,
    FormRow,
    FormTable,
    TextInput,
    Textarea,
    Select,
    Combobox,
    Checkbox,
    Radio,
    RadioGroup,
    Switch,
    Slider,
    SliderRow,
    FileInput,
    InputGroup,
    Dimensions,
    AngleField,
    ReferencePoint,
    SearchInput,
    DateInput,
    Calendar,
    NumberField,
    Button,
    IconButton,
    Surface,
    Section,
    Icon,
    Divider,
    HEADLINE,
    deutsch,
  } from '@designkatalog/atelier';
  import Specimen from '../Specimen.svelte';

  const caption = 'text-at-status text-at-text-3';
  const col = 'flex flex-col items-start gap-at-l6';
  const tafel = 'w-at-tafel max-w-full px-at-l8 py-at-l6';

  // Feld
  let projektname = $state('Offline-Wissen Titelbild');
  const nameFehler = $derived(projektname.trim() ? '' : 'Ohne Namen lässt sich das Projekt nicht anlegen');

  // Feldzeile und Formtabelle
  let modus = $state('normal');
  const modi = [
    { group: 'Normal', options: [{ value: 'normal', label: 'Normal' }, { value: 'sprenkeln', label: 'Sprenkeln' }] },
    { group: 'Abdunkeln', options: [{ value: 'abdunkeln', label: 'Abdunkeln' }, { value: 'multiplizieren', label: 'Multiplizieren' }, { value: 'farbig-nachbelichten', label: 'Farbig nachbelichten' }] },
    { group: 'Aufhellen', options: [{ value: 'aufhellen', label: 'Aufhellen' }, { value: 'negativ-multiplizieren', label: 'Negativ multiplizieren' }] },
    { group: 'Kontrast', options: [{ value: 'ineinanderkopieren', label: 'Ineinanderkopieren' }, { value: 'weiches-licht', label: 'Weiches Licht' }, { value: 'hartes-licht', label: 'Hartes Licht', disabled: true }] },
  ];
  const modusName = $derived(modi.flatMap((g) => g.options).find((o) => o.value === modus)?.label);
  let automatisch = $state('ebene');
  let bezug = $state('mitte');
  /** @type {Record<string, string>} */
  const punktName = { 'oben-links': 'oben links', oben: 'oben Mitte', 'oben-rechts': 'oben rechts', links: 'Mitte links', mitte: 'Mitte', rechts: 'Mitte rechts', 'unten-links': 'unten links', unten: 'unten Mitte', 'unten-rechts': 'unten rechts' };
  let lageX = $state(612);
  let lageY = $state(400);
  let breite = $state(1200);
  let hoehe = $state(630);
  let kette = $state(true);
  let drehen = $state(0);
  let rahmen = $state(true);

  // Export als Formular mit Prüfung
  let exportName = $state('offline-wissen-titelbild');
  let exportBreite = $state(1200);
  let exportFormat = $state('webp');
  let qualitaet = $state(82);
  let geprueft = $state(false);
  let gesendet = $state('');
  const exportFehler = $derived({
    name: !exportName.trim() ? 'Der Dateiname fehlt; ohne ihn wird nichts gesichert' : /[\\/:*?"<>|]/.test(exportName) ? 'Ohne / \\ : * ? " < > | im Namen' : '',
    breite: exportBreite < 16 ? 'Mindestens 16 px; kleinere Bilder lehnt die Sammlung ab' : '',
  });
  function exportieren() {
    geprueft = true;
    if (exportFehler.name || exportFehler.breite) {
      gesendet = '';
      return;
    }
    gesendet = `${exportName}.${exportFormat} · ${exportBreite} px · Qualität ${qualitaet} %`;
  }

  // Eingabefeld, Textbereich
  let ebenenname = $state('Buch');
  let umbenennen = $state('Herbstmarkt Plakat');
  /** @type {HTMLInputElement | undefined} */
  let umbenennenFeld = $state();
  let anweisung = $state('Die Lampe wärmer, der Schatten am Buch weicher');
  let notiz = $state('');

  // Auswahl mit Suche
  let schrift = $state('barlow');
  const schriften = [
    { value: 'barlow', label: 'Barlow', font: 'Barlow', group: 'Gebündelt', aside: '400 bis 700' },
    { value: 'chakra', label: 'Chakra Petch', font: 'Chakra Petch', group: 'Gebündelt', aside: '500, 600' },
    { value: 'system', label: 'Systemschrift', font: 'system-ui', group: 'Gebündelt', aside: 'Rückfall' },
    { value: 'serif', label: 'Serifenschrift', font: 'serif', group: 'Allgemein', aliases: ['Antiqua'] },
    { value: 'mono', label: 'Festbreite', font: 'ui-monospace', group: 'Allgemein', aliases: ['Monospace', 'Code'] },
    { value: 'eigene', label: 'Eigene Schrift laden', group: 'Allgemein', disabled: true, reason: 'Erst eine Schriftdatei in der Kellerwolke ablegen' },
  ];
  let filter = $state('gauss');
  const filterListe = [
    { value: 'gauss', label: 'Gaußscher Weichzeichner', group: 'Weichzeichnen', aliases: ['Blur', 'Unschärfe'] },
    { value: 'bewegung', label: 'Bewegungsunschärfe', group: 'Weichzeichnen' },
    { value: 'radial', label: 'Radialer Weichzeichner', group: 'Weichzeichnen' },
    { value: 'unscharf', label: 'Unscharf maskieren', group: 'Schärfen', aside: '⇧⌘U' },
    { value: 'selektiv', label: 'Selektiver Scharfzeichner', group: 'Schärfen' },
    { value: 'rauschen', label: 'Rauschen hinzufügen', group: 'Rauschen' },
    { value: 'tiefe', label: 'Tiefenschärfe', group: 'Leitstelle', disabled: true, reason: 'Nur mit Verbindung zur Leitstelle' },
  ];

  // Haken, Optionsfeld, Schalter
  let lineale = $state(true);
  let raster = $state(false);
  let einrasten = $state(true);
  let alleEbenen = $state(false);
  let teilweise = $state(true);
  let thema = $state('system');
  const themen = [
    { value: 'hell', label: 'Hell' },
    { value: 'dunkel', label: 'Dunkel' },
    { value: 'system', label: 'System', hint: 'folgt der Einstellung des Rechners' },
  ];
  let ablage = $state('kellerwolke');
  const ablagen = [
    { value: 'kellerwolke', label: 'Kellerwolke' },
    { value: 'rechner', label: 'Nur dieser Rechner' },
    { value: 'beides', label: 'Beides', disabled: true, reason: 'Nicht im Profil Redaktion' },
  ];
  let sichern = $state(true);
  let erfahrung = $state(false);
  let vorschau = $state(true);

  // Schieber
  let deckkraft = $state(100);
  let helligkeit = $state(12);
  let farbton = $state(22);
  let pegel = $state(72);
  let gamma = $state(1);

  // Reglerzeile
  let licht = $state({ belichtung: 0, kontrast: 12, lichter: -20, tiefen: 34 });
  let farbe = $state({ f: 22, s: 95, h: 91 });
  let pinsel = $state({ winkel: 20, rundheit: 60, abstand: 25 });

  // Datei, Eingabegruppe, Suche, Datum
  /** @type {File[]} */
  let dateien = $state([]);
  let hex = $state('E8590C');
  let auftrag = $state('');
  let geschickt = $state('');
  let suche = $state('');
  const ebenen = ['Offline wissen', 'Pfeil', 'Weichzeichnen (Gauß)', 'Licht', 'Farbe', 'Buch', 'Hintergrund (Original)'];
  const treffer = $derived(ebenen.filter((e) => e.toLowerCase().includes(suche.toLowerCase())));
  let befehl = $state('');
  let termin = $state('2026-11-28');
  let frist = $state('2026-12-04');
  let kalender = $state('2026-11-28');
</script>

<Specimen id="atelier/field">
  <div class="flex flex-wrap items-start gap-10 pb-6">
    <Surface class={tafel}>
      <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l8">
        <Field label="Projektname" help="Steht im Dokumentreiter und in der Kellerwolke" error={nameFehler}>
          {#snippet aside()}<span class="font-at-zahl">{projektname.length} / 60</span>{/snippet}
          {#snippet children({ id, describedby, invalid })}
            <TextInput {id} {describedby} error={invalid} bind:value={projektname} maxlength={60} />
          {/snippet}
        </Field>
        <Field label="Untertitel" optional help="Nur für die Übersicht der Projekte">
          {#snippet children({ id, describedby })}<TextInput {id} {describedby} placeholder="frei lassen" />{/snippet}
        </Field>
        <Field label="Absicht" warning="Wechselt die Absicht, ändern sich die Vorschläge der Werkzeuge">
          {#snippet children({ id, describedby })}
            <Select {id} {describedby} value="redaktion" options={[{ value: 'redaktion', label: 'Artikelbild Redaktion' }, { value: 'grafik', label: 'Grafik' }, { value: 'foto', label: 'Foto' }]} />
          {/snippet}
        </Field>
      </div>
    </Surface>
    <div class="grid grid-cols-[minmax(0,1fr)] w-64 gap-at-l8">
      <Field label="Ordner" help="Ordner lassen sich nur in der Kellerwolke ändern">
        {#snippet children({ id, describedby })}<TextInput {id} {describedby} value="Atelier/Projekte" disabled reason="Nicht im Profil Redaktion" />{/snippet}
      </Field>
      <p class={caption}>Leer gemachter Name zeigt Fehler: Fläche getönt, Meldung darunter; gesperrt nennt den Grund bei Fokus.</p>
    </div>
  </div>
</Specimen>

<Specimen id="atelier/form-row">
  <div class="flex flex-wrap items-start gap-10">
    <Surface class={tafel}>
      <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l4">
        <FormRow label="Automatisch wählen">
          {#snippet children({ id })}<Select {id} bind:value={automatisch} options={[{ value: 'ebene', label: 'Ebene' }, { value: 'gruppe', label: 'Gruppe' }]} />{/snippet}
        </FormRow>
        <FormRow label="Mischmodus">
          {#snippet children({ id })}<Select {id} bind:value={modus} options={modi} />{/snippet}
        </FormRow>
        <FormRow label="Lage" group>
          {#snippet children()}
            <NumberField label="X:" bind:value={lageX} unit="px" min={-5000} max={5000} width="b62" />
            <NumberField label="Y:" bind:value={lageY} unit="px" min={-5000} max={5000} width="b62" />
          {/snippet}
        </FormRow>
        <FormRow label="Name" error="Diesen Namen trägt schon eine Ebene">
          {#snippet children({ id, describedby, invalid })}<TextInput {id} {describedby} error={invalid} size="sm" value="Licht" />{/snippet}
        </FormRow>
      </div>
    </Surface>
    <div class="w-44">
      <p class={[HEADLINE, 'mb-2']}>schmal: Beschriftung oben</p>
      <div class="@container grid gap-at-l4">
        <FormRow label="Mischmodus">
          {#snippet children({ id })}<Select {id} value="normal" options={modi} />{/snippet}
        </FormRow>
      </div>
    </div>
    <p class={['self-end', caption]}>Gewählt: Automatisch {automatisch === 'ebene' ? 'Ebene' : 'Gruppe'} · {modusName} · X <span class="font-at-zahl">{lageX}</span> Y <span class="font-at-zahl">{lageY}</span></p>
  </div>
</Specimen>

<Specimen id="atelier/form-table">
  <div class="flex flex-wrap items-start gap-10">
    <Surface class={tafel}>
      <Section title="Transformieren: Verschieben" icon="arrows-up-down-left-right">
        {#snippet aside()}<Icon name="microchip" />Im Browser{/snippet}
        <FormTable>
          <FormRow label="Bezugspunkt" group>{#snippet children()}<ReferencePoint bind:value={bezug} />{/snippet}</FormRow>
          <FormRow label="Größe" group>{#snippet children()}<Dimensions bind:width={breite} bind:height={hoehe} bind:linked={kette} unit="px" />{/snippet}</FormRow>
          <FormRow label="Drehen" group>{#snippet children()}<AngleField bind:value={drehen} showLabel={false} />{/snippet}</FormRow>
          <FormRow label="" group>{#snippet children()}<Checkbox label="Transformationsrahmen" bind:checked={rahmen} />{/snippet}</FormRow>
        </FormTable>
        <FormTable title="Ebene" line>
          <SliderRow label="Deckkraft" bind:value={deckkraft} unit="%" vorgabe={100} />
          <FormRow label="Mischmodus">{#snippet children({ id })}<Select {id} bind:value={modus} options={modi} />{/snippet}</FormRow>
        </FormTable>
      </Section>
    </Surface>
    <Surface recipe="dialog" class="w-[calc(30rem*var(--at-faktor))] max-w-full">
      <p class="flex h-at-dialogkopf items-center bg-at-leiste px-at-l12 font-semibold">Exportieren</p>
      <div class="p-at-l12">
        <FormTable labelWidth="dialog" gap="dialog" onsubmit={exportieren}>
          <FormRow label="Dateiname" cols="dialog" error={geprueft ? exportFehler.name : ''}>
            {#snippet children({ id, describedby, invalid })}<TextInput {id} {describedby} error={invalid} size="sm" bind:value={exportName} />{/snippet}
          </FormRow>
          <FormRow label="Format" cols="dialog">
            {#snippet children({ id })}<Select {id} bind:value={exportFormat} options={[{ value: 'webp', label: 'WebP' }, { value: 'png', label: 'PNG' }, { value: 'jpg', label: 'JPEG' }]} />{/snippet}
          </FormRow>
          <FormRow label="Breite" cols="dialog" group error={geprueft ? exportFehler.breite : ''} help="Höhe folgt dem Seitenverhältnis">
            {#snippet children()}<NumberField label="Breite" showLabel={false} bind:value={exportBreite} unit="px" min={1} max={8000} width="b70" error={geprueft && exportFehler.breite ? exportFehler.breite : undefined} />{/snippet}
          </FormRow>
          <SliderRow label="Qualität" cols="dialog" bind:value={qualitaet} unit="%" min={1} max={100} vorgabe={82} disabled={exportFormat === 'png'} reason="PNG speichert ohne Verlust" />
          {#snippet footer()}
            <Button onclick={() => { exportName = ''; geprueft = false; gesendet = ''; }}>Leeren</Button>
            <Button variant="primary" type="submit" icon="download">Exportieren</Button>
          {/snippet}
        </FormTable>
        {#if gesendet}<FieldMessage tone="gut" text={`Gesichert: ${gesendet}`} class="mt-at-l8" />{/if}
      </div>
    </Surface>
  </div>
  <p class={['mt-3', caption]}>Gewählt: Bezugspunkt {punktName[bezug]} · Größe <span class="font-at-zahl">{breite} x {hoehe}</span> px, Kette {kette ? 'an' : 'aus'} · Drehen <span class="font-at-zahl">{drehen}</span>° · Rahmen {rahmen ? 'an' : 'aus'} · Deckkraft <span class="font-at-zahl">{deckkraft}</span> %</p>
</Specimen>

<Specimen id="atelier/text-input">
  <div class="space-y-5 pb-8">
    <div class="flex flex-wrap items-start gap-8">
      <span class={[col, 'w-48']}><TextInput label="Ebenenname" bind:value={ebenenname} /><span class={caption}>md · 22 px, Ecke 2 px</span></span>
      <span class={[col, 'w-48']}><TextInput label="Ebenenname klein" size="sm" bind:value={ebenenname} /><span class={caption}>sm · 20 px wie be-wert</span></span>
      <span class={[col, 'w-48']}><TextInput label="Leer" placeholder="Name der Ebene" /><span class={caption}>leer mit Platzhalter</span></span>
      <span class={[col, 'w-48']}><TextInput label="Fehler" value="Buch" error /><span class={caption}>Fehler: getönter Grund</span></span>
      <span class={[col, 'w-48']}><TextInput label="Nur lesen" value="1200 x 630 px" readonly numeric /><span class={caption}>nur lesen, Zahl</span></span>
      <span class={[col, 'w-48']}><TextInput label="Gesperrt" value="Hintergrund" disabled reason="Die Hintergrundebene ist gesperrt" /><span class="h-6"></span><span class={caption}>gesperrt mit Grund</span></span>
    </div>
    <div class="flex flex-wrap items-start gap-8">
      <span class={col}><TextInput label="Kürzel" width="b80" value="⇧⌘N" /><span class={caption}>b80 · Kürzel</span></span>
      <span class={col}><TextInput label="Name der Spur" width="b100" value="Sprecher 2" /><span class={caption}>b100 · Namenfeld</span></span>
      <span class={col}><TextInput label="Name der Datei" width="b240" value="offline-wissen-titelbild.webp" /><span class={caption}>b240</span></span>
      <span class={col}>
        <TextInput label="Anweisung an die Leitstelle" width="b320" placeholder="frei lassen: passend zur Umgebung" />
        <span class={caption}>b320 · Anweisung in der Optionsleiste · Ebene heißt: {ebenenname || 'nichts'}</span>
      </span>
    </div>
    <div class="flex flex-wrap items-center gap-at-l8">
      <TextInput label="Neuer Name" width="b200" bind:value={umbenennen} bind:ref={umbenennenFeld} />
      <Button size="sm" icon="i-cursor" onclick={() => (umbenennenFeld?.focus(), umbenennenFeld?.select())}>Umbenennen</Button>
      <span class={caption}>ref: der Knopf setzt den Fokus ins Feld und markiert den Namen</span>
    </div>
  </div>
</Specimen>

<Specimen id="atelier/textarea">
  <div class="flex flex-wrap items-start gap-10 pb-8">
    <span class={[col, 'w-72']}><Textarea label="Anweisung" variant="ki" bind:value={anweisung} maxlength={120} /><span class={caption}>ki · Zähler, knapp wird er warm</span></span>
    <span class={[col, 'w-72']}><Textarea label="Notiz" bind:value={notiz} placeholder="Notiz zum Projekt" rows={3} /><span class={caption}>standard · leer</span></span>
    <span class={[col, 'w-72']}><Textarea label="Fehler" value="" error placeholder="Pflichtfeld" /><span class={caption}>Fehler</span></span>
    <span class={[col, 'w-72']}><Textarea label="Gesperrt" value="Läuft gerade über die Leitstelle" disabled reason="Während des Laufs nicht änderbar" /><span class="h-6"></span><span class={caption}>gesperrt mit Grund</span></span>
  </div>
</Specimen>

<Specimen id="atelier/select">
  <div class="flex flex-wrap items-start gap-8 pb-8">
    <span class={[col, 'w-48']}><Select label="Mischmodus" bind:value={modus} options={modi} /><span class={caption}>sm · Gruppen · Gewählt: {modusName}</span></span>
    <span class={[col, 'w-48']}><Select label="Mischmodus groß" size="md" bind:value={modus} options={modi} /><span class={caption}>md · 22 px</span></span>
    <span class={[col, 'w-48']}><Select label="Kanal" value="rgb" error options={[{ value: 'rgb', label: 'RGB' }, { value: 'rot', label: 'Rot' }]} /><span class={caption}>Fehler</span></span>
    <span class={[col, 'w-48']}><Select label="Profil" value="profi" disabled reason="Profile wechseln in der Menüleiste" options={[{ value: 'profi', label: 'Profi' }, { value: 'redaktion', label: 'Redaktion' }]} /><span class="h-6"></span><span class={caption}>gesperrt mit Grund</span></span>
  </div>
</Specimen>

<Specimen id="atelier/combobox">
  <div class="flex flex-wrap items-start gap-8 pb-8">
    <span class={[col, 'w-48']}><Combobox label="Schrift" bind:value={schrift} options={schriften} width="b150" /><span class={caption}>Schriftwahl in eigener Schrift · Gewählt: {schriften.find((o) => o.value === schrift)?.label}</span></span>
    <span class={[col, 'w-60']}><Combobox label="Filter" bind:value={filter} options={filterListe} searchPlaceholder="Filter suchen" /><span class={caption}>Gruppen, Kürzel, gesperrt mit Grund · Gewählt: {filterListe.find((o) => o.value === filter)?.label}</span></span>
    <span class={[col, 'w-48']}><Combobox label="Leer" options={filterListe} placeholder="Filter wählen" /><span class={caption}>ohne Wahl</span></span>
    <span class={[col, 'w-48']}><Combobox label="Gesperrt" value="gauss" options={filterListe} disabled reason="Erst eine Pixelebene wählen" /><span class="h-6"></span><span class={caption}>gesperrt mit Grund</span></span>
  </div>
  <p class={caption}>Tippen filtert auch nach Beinamen ("Blur", "Code"); Pfeile, Enter, Esc; Klick daneben schließt.</p>
</Specimen>

<Specimen id="atelier/checkbox">
  <div class="flex flex-wrap items-start gap-10 pb-8">
    <span class={col}>
      <Checkbox label="Lineale" bind:checked={lineale} />
      <Checkbox label="Raster" bind:checked={raster} />
      <Checkbox label="Einrasten an Hilfslinien" bind:checked={einrasten} />
      <span class={caption}>Lineale {lineale ? 'an' : 'aus'} · Raster {raster ? 'an' : 'aus'} · Einrasten {einrasten ? 'an' : 'aus'}</span>
    </span>
    <span class={col}>
      <Checkbox label="Alle Ebenen" bind:checked={alleEbenen} bind:mixed={teilweise} />
      <span class={caption}>teilweise (mixed) · {teilweise ? 'teilweise' : alleEbenen ? 'alle' : 'keine'}</span>
    </span>
    <span class={col}><Checkbox label="Dither" checked disabled reason="Nur bei Verläufen" /><span class="h-6"></span><span class={caption}>gesperrt mit Grund</span></span>
    <span class={col}><span class="flex items-center gap-at-l6 text-at-text-2">Sichtbar <Checkbox label="Ebene Licht sichtbar" hideLabel checked /></span><span class={caption}>nur Kasten (Wort für Vorleser)</span></span>
  </div>
</Specimen>

<Specimen id="atelier/radio">
  <div class="flex flex-wrap items-start gap-10 pb-8">
    <span class={col}><span role="radiogroup" aria-label="Beispiel" class="flex gap-at-l12"><Radio label="Aus" /><Radio label="An" checked /></span><span class={caption}>Ruhe · gewählt</span></span>
    <span class={col}><span role="radiogroup" aria-label="Beispiel Zusatz" class="flex gap-at-l12"><Radio label="Wahrnehmung" hint="Mischen in OKLab" checked /></span><span class={caption}>mit Zusatzzeile</span></span>
    <span class={col}><span role="radiogroup" aria-label="Beispiel gesperrt"><Radio label="Beides" disabled reason="Nicht im Profil Redaktion" /></span><span class="h-6"></span><span class={caption}>gesperrt mit Grund</span></span>
  </div>
</Specimen>

<Specimen id="atelier/radio-group">
  <div class="flex flex-wrap items-start gap-10 pb-8">
    <span class={col}>
      <RadioGroup label="Darstellung" hideLabel={false} options={themen} bind:value={thema} />
      <span class={caption}>Gewählt: {themen.find((o) => o.value === thema)?.label}</span>
    </span>
    <span class={col}>
      <RadioGroup label="Ablage" orientation="horizontal" hideLabel={false} options={ablagen} bind:value={ablage} />
      <span class={caption}>nebeneinander, gesperrte übersprungen · Gewählt: {ablagen.find((o) => o.value === ablage)?.label}</span>
    </span>
  </div>
</Specimen>

<Specimen id="atelier/switch">
  <div class="flex flex-wrap items-start gap-10 pb-8">
    <span class={col}>
      <Switch label="Selbsttätig sichern" bind:checked={sichern} />
      <Switch label="Nutzung erfassen" bind:checked={erfahrung} state />
      <span class={caption}>Sichern {sichern ? 'an' : 'aus'} · Erfassen {erfahrung ? 'an' : 'aus'}</span>
    </span>
    <Surface class="w-at-tafel max-w-full px-at-l8 py-at-l6">
      <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l4">
        <Switch label="Vorschau in Echtzeit" labelSide="left" bind:checked={vorschau} class="w-full justify-between" />
        <Switch label="Vorschläge der Leitstelle" labelSide="left" disabled reason="Nur mit Verbindung zur Leitstelle" class="w-full justify-between" />
      </div>
    </Surface>
    <span class={col}><span class="flex gap-at-l12"><Switch label="Aus" /><Switch label="An" checked /></span><span class={caption}>Ruhe · an</span></span>
  </div>
</Specimen>

<Specimen id="atelier/slider">
  <div class="space-y-5 pb-8">
    <div class="flex flex-wrap items-start gap-10">
      <span class={[col, 'w-48']}><Slider label="Deckkraft" bind:value={deckkraft} unit="%" vorgabe={100} /><span class={caption}>ab links · <span class="font-at-zahl">{deckkraft}</span> %</span></span>
      <span class={[col, 'w-48']}><Slider label="Helligkeit" bind:value={helligkeit} min={-100} max={100} vorgabe={0} /><span class={caption}>ab der Nullmarke · <span class="font-at-zahl">{helligkeit > 0 ? '+' : ''}{helligkeit}</span></span></span>
      <span class={[col, 'w-48']}><Slider label="Farbton" bind:value={farbton} min={0} max={359} track="farbton" unit="°" /><span class={caption}>farbige Spur · <span class="font-at-zahl">{farbton}</span>°</span></span>
      <span class={[col, 'w-48']}><Slider label="Gamma" bind:value={gamma} min={0.1} max={9.99} step={0.01} handle="dreieck" /><span class={caption}>Dreieckgriff · <span class="font-at-zahl">{gamma.toLocaleString('de-DE')}</span></span></span>
    </div>
    <div class="flex flex-wrap items-end gap-10">
      <span class={col}><span class="flex items-end gap-at-l12"><Slider label="Pegel Spur 1" orientation="vertical" bind:value={pegel} unit="%" vorgabe={72} /><Slider label="Pegel Spur 2" orientation="vertical" value={40} /></span><span class={caption}>senkrecht (Mischpult) · <span class="font-at-zahl">{pegel}</span> %</span></span>
      <span class={[col, 'w-48']}>
        {#each [['saettigung', 'Sättigung'], ['waerme', 'Wärme'], ['toenung', 'Tönung'], ['helligkeit', 'Helligkeit']] as [spur, name] (spur)}<Slider label={name} value={50} track={spur} />{/each}
        <span class={caption}>Spuren Sättigung, Wärme, Tönung, Helligkeit</span>
      </span>
      <span class={[col, 'w-48']}><Slider label="Fluss" value={60} disabled reason="Nur für den Pinsel" /><span class="h-6"></span><span class={caption}>gesperrt mit Grund</span></span>
      <span class={[col, 'w-48']}><Slider label="Glättung" value={10} length="optionen" /><span class={caption}>optionen · 90 px</span></span>
    </div>
  </div>
</Specimen>

<Specimen id="atelier/slider-row">
  <div class="flex flex-wrap items-start gap-10">
    <Surface class={tafel}>
      <Section title="Einstellungsebene: Licht" icon="sun">
        <FormTable>
          <SliderRow label="Belichtung" bind:value={licht.belichtung} min={-100} max={100} vorgabe={0} />
          <SliderRow label="Kontrast" bind:value={licht.kontrast} min={-100} max={100} vorgabe={0} />
          <SliderRow label="Lichter" bind:value={licht.lichter} min={-100} max={100} vorgabe={0} />
          <SliderRow label="Tiefen" bind:value={licht.tiefen} min={-100} max={100} vorgabe={0} />
          <SliderRow label="Weißpunkt" value={0} min={-100} max={100} disabled reason="Erst eine Pixelebene wählen" />
        </FormTable>
      </Section>
    </Surface>
    <Surface class={tafel}>
      <Section title="Farbe" icon="palette">
        <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l4">
          <SliderRow cols="farbe" label="Farbton" shortLabel="F" bind:value={farbe.f} min={0} max={359} track="farbton" />
          <SliderRow cols="farbe" label="Sättigung" shortLabel="S" bind:value={farbe.s} track="saettigung" />
          <SliderRow cols="farbe" label="Helligkeit" shortLabel="H" bind:value={farbe.h} track="helligkeit" />
        </div>
      </Section>
      <Section title="Pinselform" icon="paintbrush" line>
        <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l4">
          <SliderRow cols="pinsel" label="Winkel" bind:value={pinsel.winkel} min={-180} max={180} unit="°" vorgabe={0} />
          <SliderRow cols="pinsel" label="Rundheit" bind:value={pinsel.rundheit} unit="%" vorgabe={100} />
          <SliderRow cols="pinsel" label="Abstand" bind:value={pinsel.abstand} min={1} max={1000} unit="%" vorgabe={25} />
        </div>
      </Section>
    </Surface>
    <div class="w-44">
      <p class={[HEADLINE, 'mb-2']}>schmal: Beschriftung oben</p>
      <div class="@container grid"><SliderRow label="Belichtung" value={0} min={-100} max={100} /></div>
    </div>
  </div>
  <p class={['mt-3', caption]}>Am Namen ziehen ändert den Wert, Doppelklick setzt die Vorgabe · Licht <span class="font-at-zahl">{licht.belichtung} / {licht.kontrast} / {licht.lichter} / {licht.tiefen}</span></p>
</Specimen>

<Specimen id="atelier/file-input">
  <div class="flex flex-wrap items-start gap-10 pb-8">
    <span class={[col, 'w-72']}>
      <FileInput bind:files={dateien} accept="image/png,image/jpeg,image/webp" acceptLabel="nur PNG, JPEG oder WebP" multiple />
      <span class={caption}>Knopf · {dateien.length} {dateien.length === 1 ? 'Datei' : 'Dateien'} gewählt</span>
    </span>
    <span class={[col, 'w-72']}><FileInput zone label="Bild wählen" hint="Bild hierher ziehen oder wählen" accept="image/*" acceptLabel="nur Bilder" bind:files={dateien} /><span class={caption}>Fläche zum Ablegen</span></span>
    <span class={[col, 'w-56']}><FileInput zone target="ziel" label="Bild wählen" /><span class={caption}>beim Ziehen: Ziel 25 %</span></span>
    <span class={[col, 'w-56']}><FileInput zone target="treffer" label="Bild wählen" /><span class={caption}>über dem Ziel: 45 %</span></span>
    <span class={[col, 'w-72']}><FileInput error="Speicherpreise.tiff: nur PNG, JPEG oder WebP" /><span class={caption}>Fehler mit Grund</span></span>
    <span class={[col, 'w-56']}><FileInput disabled reason="Ohne Verbindung zur Kellerwolke" /><span class="h-6"></span><span class={caption}>gesperrt mit Grund</span></span>
  </div>
</Specimen>

<Specimen id="atelier/input-group">
  <div class="flex flex-wrap items-start gap-10 pb-8">
    <span class={col}><InputGroup label="Hex" prefix="#" numeric bind:value={hex} maxlength={6} width="b120" /><span class={caption}>Zusatz vorn · #{hex}</span></span>
    <span class={col}><InputGroup label="Abstand" numeric value="12" suffix="px" width="b120" /><span class={caption}>Einheit hinten</span></span>
    <span class={[col, 'w-80']}>
      <InputGroup label="Anweisung an die Leitstelle" icon="wand-magic-sparkles" placeholder="frei lassen: passend zur Umgebung" bind:value={auftrag} onkeydown={(e) => e.key === 'Enter' && (geschickt = auftrag || 'passend zur Umgebung')}>
        {#snippet end()}<IconButton size="xs" label="Auftrag senden" icon="paper-plane" onclick={() => (geschickt = auftrag || 'passend zur Umgebung')} />{/snippet}
      </InputGroup>
      <span class={caption}>mit Knopf hinten · Zuletzt gesendet: {geschickt || 'nichts'}</span>
    </span>
    <span class={col}><InputGroup label="Hex Fehler" prefix="#" numeric value="E85" error width="b120" /><span class={caption}>Fehler</span></span>
    <span class={col}><InputGroup label="Gesperrt" numeric value="100" suffix="%" width="b120" disabled reason="Nur für Pixelebenen" /><span class="h-6"></span><span class={caption}>gesperrt mit Grund</span></span>
  </div>
</Specimen>

<Specimen id="atelier/dimensions">
  <div class="flex flex-wrap items-start gap-10 pb-8">
    <span class={col}><Dimensions bind:width={breite} bind:height={hoehe} bind:linked={kette} swap /><span class={caption}><span class="font-at-zahl">{breite} x {hoehe}</span> px · Kette {kette ? 'an: hält das Verhältnis' : 'aus'}</span></span>
    <span class={col}><Dimensions width={100} height={100} unit="%" linked={false} /><span class={caption}>in Prozent, Kette aus</span></span>
    <span class={col}><Dimensions width={1200} height={630} disabled reason="Die Hintergrundebene ist gesperrt" /><span class="h-6"></span><span class={caption}>gesperrt mit Grund</span></span>
  </div>
</Specimen>

<Specimen id="atelier/angle-field">
  <div class="flex flex-wrap items-start gap-10 pb-8">
    <span class={col}><AngleField bind:value={drehen} /><span class={caption}>Ziehen dreht, Umschalt rastet · <span class="font-at-zahl">{drehen}</span>°</span></span>
    <span class={col}><AngleField value={45} label="Winkel" /><span class={caption}>45°</span></span>
    <span class={col}><AngleField value={-90} label="Neigung" disabled reason="Nur für Formen" /><span class="h-6"></span><span class={caption}>gesperrt mit Grund</span></span>
  </div>
</Specimen>

<Specimen id="atelier/reference-point">
  <div class="flex flex-wrap items-start gap-10 pb-8">
    <span class={col}><ReferencePoint bind:value={bezug} /><span class={caption}>Gewählt: {punktName[bezug]}</span></span>
    <span class={col}><ReferencePoint value="oben-links" /><span class={caption}>oben links</span></span>
    <span class={col}><ReferencePoint value="mitte" disabled reason="Nur beim Transformieren" /><span class="h-6"></span><span class={caption}>gesperrt mit Grund</span></span>
  </div>
</Specimen>

<Specimen id="atelier/search-input">
  <div class="flex flex-wrap items-start gap-10 pb-8">
    <span class={[col, 'w-56']}>
      <SearchInput label="Ebenen suchen" placeholder="Ebenen suchen" bind:value={suche} count={treffer.length} shortcut="⌘F" />
      <span class={caption}>sm · Treffer: {treffer.join(', ') || 'keine'}</span>
    </span>
    <span class={[col, 'w-56']}><SearchInput size="md" label="Dateien suchen" placeholder="In Projekte suchen" /><span class={caption}>md · 22 px</span></span>
    <span class={[col, 'w-80']}><SearchInput size="lg" label="Befehl suchen" placeholder="Befehl suchen" bind:value={befehl} shortcut="⇧⌘P" /><span class={caption}>lg · 28 px Befehlssuche</span></span>
    <span class={[col, 'w-56']}><SearchInput label="Gesperrt" disabled reason="Die Sammlung lädt noch" /><span class="h-6"></span><span class={caption}>gesperrt mit Grund</span></span>
  </div>
</Specimen>

<Specimen id="atelier/date-input">
  <div class="flex flex-wrap items-start gap-10 pb-8">
    <span class={col}><DateInput label="Aufnahmedatum" bind:value={termin} /><span class={caption}>Gewählt: {deutsch(termin) || 'nichts'}</span></span>
    <span class={col}><DateInput label="Frist" bind:value={frist} min="2026-11-28" max="2026-12-31" size="sm" /><span class={caption}>sm · nur 28.11. bis 31.12.2026</span></span>
    <span class={col}><DateInput label="Leer" /><span class={caption}>leer</span></span>
    <span class={col}><DateInput label="Fehler" error="Den 31.02.2026 gibt es nicht" /><span class={caption}>Fehler mit Grund</span></span>
    <span class={col}><DateInput label="Gesperrt" value="2026-11-04" disabled reason="Aus den Bilddaten gelesen" /><span class="h-6"></span><span class={caption}>gesperrt mit Grund</span></span>
  </div>
</Specimen>

<Specimen id="atelier/calendar">
  <div class="flex flex-wrap items-start gap-10">
    <Surface recipe="menue" class="inline-block"><Calendar bind:value={kalender} /></Surface>
    <Surface recipe="menue" class="inline-block"><Calendar value="2026-12-04" min="2026-11-28" max="2026-12-20" label="Frist" /></Surface>
    <p class={['self-end', caption]}>Gewählt: {deutsch(kalender)} · rechts Grenzen 28.11. bis 20.12.</p>
  </div>
</Specimen>

<Specimen id="atelier/field-message">
  <div class="grid grid-cols-[minmax(0,1fr)] max-w-[34rem] gap-at-l6">
    <FieldMessage text="Nur Zahlen von 1 bis 8000; der Export braucht eine Breite" />
    <FieldMessage tone="warn" text="Große Bilder brauchen länger beim Weitergeben" />
    <FieldMessage tone="hinweis" text="Höhe folgt dem Seitenverhältnis" />
    <FieldMessage tone="gut" text="Name ist frei" />
    <Divider />
    <div class="w-56"><FieldMessage text="Ein langer Grund bricht sauber um, statt abgeschnitten zu werden: Die Ebene Buch ist mit drei Masken verknüpft." /></div>
  </div>
</Specimen>
