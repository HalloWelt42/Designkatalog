<script>
  // Muster der Gruppe Formulare: je Kennung ein Specimen-Block mit allen Zuständen. Beispielinhalte wie in den
  // Entwürfen (Felder, Spalten, Dienste), keine echten Personen und keine fremden Marken.
  import {
    Field,
    SettingRow,
    Input,
    PasswordInput,
    PasswordStrength,
    Textarea,
    Select,
    Combobox,
    Checkbox,
    Radio,
    RadioGroup,
    Switch,
    Range,
    RangeHistogram,
    FileInput,
    FloatingLabel,
    InputGroup,
    SpanInput,
    SearchInput,
    FieldMessage,
    FormError,
    OtpInput,
    DateInput,
    FormRow,
    FormCard,
    Button,
    IconButton,
    Segmented,
    Badge,
    StatusDot,
    Counter,
    Surface,
    Kbd,
    formatDe,
    fromIso,
  } from '@designkatalog/strukturblick';
  import Specimen from '../Specimen.svelte';

  const note = 'font-sb-mono text-sb-marke whitespace-nowrap text-sb-text-3';
  const said = 'm-0 text-sb-marke text-sb-text-2';

  // Feld mit Beschriftung
  let count = $state('500');
  let seed = $state('4711');
  let fileName = $state('kunden-testdaten');
  let encoding = $state('UTF-16');

  // Einstellungszeile
  let aiOn = $state(true);
  let previewLength = $state('mittel');
  const previewOptions = [
    { value: 'kurz', label: 'Kurz' },
    { value: 'mittel', label: 'Mittel' },
    { value: 'lang', label: 'Lang' },
  ];

  // Eingabefeld
  let path = $state('bestellungen[0].kunde.plz');

  // Kennwort
  let login = $state('');
  let fresh = $state('Rote Kanne am Fluss 7');

  // Textbereich
  let question = $state('Welche Bestellungen haben mehr als drei Positionen und noch keine Rechnung?');
  let pasted = $state('{\n  "nr": "B-24017",\n  "datum": "2026-11-08"\n}');

  // Auswahl
  let generator = $state('plz');
  const generators = [
    { value: 'nummer', label: 'Laufende Nummer mit Muster', description: 'K-#####, eindeutig' },
    { value: 'name', label: 'Vor- und Nachname', description: 'deutsche Namen' },
    { value: 'plz', label: 'Postleitzahl (Text, 5 Stellen)', description: 'führende Null bleibt' },
    { value: 'ort', label: 'Ort zur Postleitzahl' },
    { value: 'datum', label: 'Datum', badge: 'neu' },
    { value: 'betrag', label: 'Betrag deutsch', disabled: true, description: 'Nur bei Zahlenspalten' },
  ];
  let format = $state('json');
  const formats = [
    { value: 'json', label: 'JSON' },
    { value: 'yaml', label: 'YAML' },
    { value: 'csv', label: 'CSV' },
    { value: 'xml', label: 'XML' },
  ];
  let selectOpen = $state(true);

  // Auswahl mit Suche
  const columns = [
    { value: 'kundennr', label: 'kundennr', description: 'Text, eindeutig', icon: 'key' },
    { value: 'name', label: 'name', description: 'Text', icon: 'font' },
    { value: 'plz', label: 'plz', description: 'Text, 5 Ziffern', icon: 'font' },
    { value: 'ort', label: 'ort', description: 'Text, 50 Werte', icon: 'font' },
    { value: 'email', label: 'email', description: 'Text, sieht aus wie E-Mail', icon: 'at' },
    { value: 'telefon', label: 'telefon', description: 'Text, sieht aus wie Telefon', icon: 'phone' },
    { value: 'angelegt', label: 'angelegt', description: 'Datum', icon: 'calendar' },
    { value: 'umsatz', label: 'umsatz', description: 'Zahl, Betrag', icon: 'hashtag' },
  ];
  let column = $state('ort');
  let columnOpen = $state(true);
  const columnLabel = $derived(columns.find((c) => c.value === column)?.label ?? 'nichts');

  // Haken
  let rows = $state([true, false, true]);
  const allRows = $derived(rows.every(Boolean));
  const someRows = $derived(rows.some(Boolean) && !allRows);
  let saveRecipe = $state(true);
  let terms = $state(false);

  // Optionsgruppe
  let readAs = $state('auto');
  const readOptions = [
    { value: 'auto', label: 'Automatisch erkennen', description: 'aus Endung und Inhalt' },
    { value: 'text', label: 'Alles als Text' },
    { value: 'zahl', label: 'Zahlen als Zahl' },
    { value: 'xml', label: 'Als XML', disabled: true, description: 'Nur bei XML-Dateien' },
  ];
  let delimiter = $state('semikolon');
  const delimiters = [
    { value: 'semikolon', label: 'Semikolon' },
    { value: 'komma', label: 'Komma' },
    { value: 'tab', label: 'Tabulator' },
  ];

  // Wahlgruppe, Karten, Verfahren, Aufgaben
  let lines = $state('position');
  const lineOptions = [
    { value: 'position', label: 'Eine Zeile je Position', description: '342 Zeilen; nr, datum und kunde wiederholen sich' },
    { value: 'spalten', label: 'Spalten je Position', description: '128 Zeilen; positionen.0.artikel bis positionen.5.preis, meist leer' },
    { value: 'text', label: 'Liste als JSON-Text in einer Zelle', description: '128 Zeilen; vollständig, aber nicht mehr rechenbar' },
  ];
  let model = $state('gross');
  const models = [
    { value: 'gross', label: 'Großes Sprachmodell', description: 'Allgemein, gründlichste Antworten', meta: 'geladen' },
    { value: 'code', label: 'Code-Modell', description: 'Abfragen und Code, schneller', meta: 'bereit, lädt in etwa 20 s' },
    { value: 'klein', label: 'Kleines Sprachmodell', description: 'Kurze Erklärungen, sehr schnell', meta: 'belegt' },
  ];
  const modelTone = /** @type {Record<string, 'good' | 'idle' | 'warn'>} */ ({ gross: 'good', code: 'idle', klein: 'warn' });
  let method = $state('kern');
  const methods = [
    { value: 'kern', label: 'Gleicher Kern', badge: '3 Gruppen', badgeTone: 'accent', description: 'Groß und klein, Leerzeichen und Satzzeichen zählen nicht. Sicher, findet aber keine Abkürzungen.' },
    { value: 'paare', label: 'Buchstabenpaare', badge: '4 Gruppen', description: 'Vergleicht benachbarte Buchstaben. Findet auch vertauschte und fehlende Buchstaben.' },
    { value: 'abstand', label: 'Tippfehler-Abstand', badge: '5 Gruppen', description: 'Zählt die Änderungen von einem Wert zum anderen, bis 2 gilt als ähnlich.' },
  ];
  let task = $state('erklaeren');
  const tasks = [
    { value: 'erklaeren', label: 'Erklären', icon: 'circle-question', description: 'Was steht hier, was bedeutet es' },
    { value: 'abfrage', label: 'Abfrage schreiben', icon: 'terminal', description: 'Aus einer Frage wird jq oder SQL' },
    { value: 'testdaten', label: 'Testdaten', icon: 'dice', description: 'Spezifikation vorschlagen' },
    { value: 'schema', label: 'Schema ableiten', icon: 'diagram-project', description: 'Typen aus den Werten' },
  ];
  const label = (/** @type {{ value: string, label: string }[]} */ list, /** @type {string} */ v) => list.find((o) => o.value === v)?.label;

  // Schalter
  let stepOn = $state(true);
  let autoSave = $state(false);

  // Regler
  let preview = $state(120);
  let timeout = $state(10);
  let low = $state(500);
  let high = $state(3000);

  // Dateiauswahl
  /** @type {File[]} */
  let chosen = $state([new File(['kundennr;name;plz\n'], 'kunden.csv', { type: 'text/csv' })]);

  // Eingabegruppe und Spanne
  let filter = $state('Leip');
  let limit = $state('10');
  let rename = $state('kunden-2026.csv');
  let renamed = $state('');
  let spanFrom = $state('500,00');
  let spanTo = $state('3.000,00');

  // Suchfeld
  let search = $state('');
  let searchFilled = $state('Leipzig');

  // Einmalcode
  let code = $state('4711');
  let codeDone = $state('');

  // Datum
  let since = $state('2026-11-08');
  let sinceProblem = $state('');
  let until = $state('2026-11-30');
  let calendarOpen = $state(true);

  // Formularkarte
  let user = $state('');
  let secret = $state('');
  let stay = $state(true);
  let tried = $state(false);
  const userError = $derived(tried && !user ? 'Benutzername fehlt.' : '');
  const secretError = $derived(tried && !secret ? 'Kennwort fehlt.' : '');
  let signedIn = $state(false);
</script>

<Specimen id="strukturblick/field">
  <div class="space-y-5">
    <FormRow align="start">
      <Field label="Anzahl" width="narrow" help="1 bis 100.000">
        {#snippet children(c)}<Input {...c} bind:value={count} mono inputmode="numeric" />{/snippet}
      </Field>
      <Field label="Startwert" width="narrow" required>
        {#snippet children(c)}<Input {...c} bind:value={seed} mono icon="dice" />{/snippet}
      </Field>
      <Field label="Name" width="wide" optional success="frei, kein Dokument heißt so">
        {#snippet children(c)}<Input {...c} bind:value={fileName} mono />{/snippet}
      </Field>
    </FormRow>
    <FormRow align="start">
      <Field label="Kodierung" width="wide" error="Nur UTF-8 lässt sich ablegen. Die Datei bleibt unverändert.">
        {#snippet children(c)}<Input {...c} bind:value={encoding} mono />{/snippet}
      </Field>
      <Field label="Wurzelname" width="wide" help="Kommt aus der Vorlage">
        {#snippet children(c)}<Input {...c} value="Bestellung" mono disabled />{/snippet}
      </Field>
    </FormRow>
    <p class={said}>Beschriftung über dem Feld, darunter Hilfe, Fehler oder gültig; Pflicht mit Stern, optional leise.</p>
  </div>
</Specimen>

<Specimen id="strukturblick/setting-row">
  <Surface class="max-w-3xl p-4">
    <SettingRow name="KI-Funktionen anbieten" help="Jedes KI-Ergebnis erscheint zuerst als Vorschau. Ohne KI bleibt alles andere gleich.">
      {#snippet meta()}<Badge tone="second" icon="server" font="sans">gilt für alle Geräte</Badge>{/snippet}
      <Switch label="KI-Funktionen anbieten" bind:checked={aiOn} />
    </SettingRow>
    <SettingRow name="Leitstelle" help="Rechnet im Heimnetz, die Daten verlassen das Haus nicht.">
      <span class="inline-flex items-center gap-2 text-sb-klein whitespace-nowrap text-sb-text-2"><StatusDot tone="good" />bereit, 3 Angebote</span>
      <Button icon="rotate">Neu abrufen</Button>
    </SettingRow>
    <SettingRow name="Vorschaulänge" help="Wie viel eines Werts im Baum sichtbar bleibt, bevor er gekürzt wird.">
      <Segmented label="Vorschaulänge" bind:value={previewLength} options={previewOptions} />
    </SettingRow>
  </Surface>
  <p class={['mt-3', said]}>Gewählt: KI {aiOn ? 'an' : 'aus'}, Vorschau {label(previewOptions, previewLength)}</p>
</Specimen>

<Specimen id="strukturblick/text-input">
  <div class="grid grid-cols-3 gap-x-6 gap-y-4">
    {#each [['Ruhe, Platzhalter', {}], ['Mit Symbol', { icon: 'route' }], ['Gesperrt', { disabled: true }]] as [name, extra] (name)}
      <div class="flex flex-col gap-1">
        <span class={note}>{name}</span>
        <Input label={name} placeholder="Pfad eingeben" {...extra} />
      </div>
    {/each}
    <div class="flex flex-col gap-1">
      <span class={note}>Mono, gefüllt</span>
      <Input label="Pfad" bind:value={path} mono icon="route" />
    </div>
    <div class="flex flex-col gap-1">
      <span class={note}>Fehler</span>
      <Input label="Pfad mit Fehler" value="bestellungen[x]" mono invalid />
    </div>
    <div class="flex flex-col gap-1">
      <span class={note}>Gültig</span>
      <Input label="Gültiger Pfad" value=".bestellungen[0]" mono valid />
    </div>
    <div class="flex flex-col gap-1">
      <span class={note}>Nur lesen</span>
      <Input label="Adresse" value="/einstellungen/ki" mono readonly icon="link" />
    </div>
    <div class="flex flex-col gap-1">
      <span class={note}>Knapp, Zeilenhöhe</span>
      <Input label="Eigener Wert" size="sm" mono icon="pen" placeholder="Eigenen Zielwert eingeben" />
    </div>
    <div class="flex flex-col gap-1">
      <span class={note}>Telefon, 46 px</span>
      <Input label="Wert" size="lg" value="Leipzig" />
    </div>
    <div class="col-span-3 flex flex-col gap-1">
      <span class={note}>Befehlspalette, Knopfhöhe plus 10 px</span>
      <Input label="Befehl, Dokument, Ansicht oder Rezept suchen" size="xl" icon="magnifying-glass" value="tab" />
    </div>
  </div>
</Specimen>

<Specimen id="strukturblick/password-input">
  <div class="grid grid-cols-2 gap-6">
    <Field label="Kennwort" help="Bei der Anmeldung ohne Stärke">
      {#snippet children(c)}<PasswordInput {...c} bind:value={login} placeholder="Kennwort" />{/snippet}
    </Field>
    <Field label="Neues Kennwort">
      {#snippet children(c)}<PasswordInput {...c} bind:value={fresh} autocomplete="new-password" strength />{/snippet}
    </Field>
  </div>
</Specimen>

<Specimen id="strukturblick/textarea">
  <div class="grid grid-cols-2 gap-6">
    <Field label="Frage" help="Wird mit dem gewählten Pfad gesendet">
      {#snippet children(c)}<Textarea {...c} bind:value={question} size="lg" maxlength={400} />{/snippet}
    </Field>
    <Field label="Daten einfügen">
      {#snippet children(c)}<Textarea {...c} bind:value={pasted} mono rows={4} />{/snippet}
    </Field>
    <Field label="Anmerkung" error="Höchstens 200 Zeichen, es sind 214.">
      {#snippet children(c)}<Textarea {...c} value="Diese Anmerkung ist zu lang geraten." />{/snippet}
    </Field>
    <Field label="Gesperrt">
      {#snippet children(c)}<Textarea {...c} value="Während der Prüfung gesperrt." disabled />{/snippet}
    </Field>
  </div>
</Specimen>

<Specimen id="strukturblick/select">
  <div class="grid min-h-96 grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-6">
    <div class="flex flex-col gap-4">
      <div class="flex flex-wrap items-center gap-3">
        <span class={note}>Wahl, offen</span>
        <Select label="Erzeuger" options={generators} bind:value={generator} bind:open={selectOpen} />
      </div>
    </div>
    <div class="flex flex-col gap-4">
      <div class="flex flex-wrap items-center gap-3">
        <span class={note}>Als Knopf</span>
        <Select look="button" label="Format" icon="file-code" options={formats} bind:value={format} />
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <span class={note}>Leer</span>
        <Select label="Erzeuger" options={generators} value="" />
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <span class={note}>Fehler</span>
        <Select label="Erzeuger" options={generators} value="" invalid placeholder="Erzeuger fehlt" />
        <Select look="button" label="Format" options={formats} value="csv" invalid />
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <span class={note}>Gesperrt</span>
        <Select label="Erzeuger" options={generators} value="name" disabled />
        <Select look="button" label="Format" options={formats} value="yaml" disabled />
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <span class={note}>Telefon, size lg (44 px)</span>
        <Select label="Erzeuger" options={generators} bind:value={generator} size="lg" />
        <Select look="button" label="Format" icon="file-code" options={formats} bind:value={format} size="lg" />
      </div>
      <p class={said}>Gewählt: {label(generators, generator)}, Format {label(formats, format)}</p>
    </div>
  </div>
</Specimen>

<Specimen id="strukturblick/combobox">
  <div class="grid min-h-[28rem] grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-6">
    <Field label="Spalte">
      {#snippet children(c)}<Combobox {...c} label="Spalte" options={columns} bind:value={column} bind:open={columnOpen} mono />{/snippet}
    </Field>
    <div class="flex flex-col gap-4">
      <Field label="Schlüsselspalte" error="Diese Spalte gibt es im Dokument nicht.">
        {#snippet children(c)}<Combobox {...c} label="Schlüsselspalte" options={columns} value="" mono />{/snippet}
      </Field>
      <Field label="Gesperrt">
        {#snippet children(c)}<Combobox {...c} label="Gesperrt" options={columns} value="plz" mono disabled />{/snippet}
      </Field>
      <p class={said}>Gewählt: {columnLabel}</p>
    </div>
  </div>
</Specimen>

<Specimen id="strukturblick/checkbox">
  <div class="flex flex-wrap items-start gap-x-12 gap-y-5">
    <div class="flex flex-col gap-2">
      <span class={note}>Zustände</span>
      <Checkbox>aus</Checkbox>
      <Checkbox checked>an</Checkbox>
      <Checkbox mixed>teils</Checkbox>
      <Checkbox invalid>Fehler</Checkbox>
      <Checkbox disabled>gesperrt aus</Checkbox>
      <Checkbox checked disabled>gesperrt an</Checkbox>
      <span class="inline-flex items-center gap-2"><Checkbox label="ohne Text, nur Beschriftung für Vorleser" checked /><span class={note}>ohne Text</span></span>
    </div>
    <div class="flex flex-col gap-2">
      <span class={note}>Mit Text, Kopfhaken teils</span>
      <Checkbox checked={allRows} mixed={someRows} onchange={(v) => (rows = rows.map(() => v))}>Alle Zeilen</Checkbox>
      {#each ['kunden.csv', 'kunden-alt.csv', 'bestellungen.json'] as name, i (name)}
        <span class="pl-7"><Checkbox bind:checked={rows[i]}>{name}</Checkbox></span>
      {/each}
    </div>
    <div class="flex flex-col gap-2">
      <span class={note}>Beschriftet</span>
      <Checkbox bind:checked={saveRecipe}>Auch als Rezeptschritt speichern</Checkbox>
      <Checkbox bind:checked={terms} invalid={!terms}>Ich habe die Folgen gelesen</Checkbox>
      <Checkbox disabled>Listen über Schlüssel abgleichen</Checkbox>
    </div>
  </div>
  <p class={['mt-4', said]}>Gewählt: {rows.filter(Boolean).length} von 3 Zeilen, Rezeptschritt {saveRecipe ? 'an' : 'aus'}</p>
</Specimen>

<Specimen id="strukturblick/radio">
  <div class="flex flex-wrap items-center gap-x-8 gap-y-3">
    {#each [['aus', {}], ['gewählt', { checked: true }], ['Fehler', { invalid: true }], ['ohne Vorzeigen', { hover: false }]] as [name, extra] (name)}
      <span class="inline-flex items-center gap-2 text-sb-klein"><Radio {...extra} />{name}</span>
    {/each}
  </div>
  <p class={['mt-3', said]}>Nur die Marke; die Wahl trifft die Gruppe oder die Zeile, etwa der Zielwert einer Gruppe.</p>
</Specimen>

<Specimen id="strukturblick/radio-group">
  <div class="flex flex-wrap items-start gap-x-12 gap-y-5">
    <Field label="Lesen als" group>
      {#snippet children(c)}<RadioGroup label="Lesen als" options={readOptions} bind:value={readAs} describedby={c.describedby} />{/snippet}
    </Field>
    <Field label="Trennzeichen" group>
      {#snippet children(c)}<RadioGroup label="Trennzeichen" options={delimiters} bind:value={delimiter} orientation="horizontal" />{/snippet}
    </Field>
    <Field label="Ziel" group error="Bitte ein Ziel wählen.">
      {#snippet children(c)}<RadioGroup label="Ziel" options={delimiters} value="" invalid describedby={c.describedby} />{/snippet}
    </Field>
  </div>
  <p class={['mt-4', said]}>Gewählt: {label(readOptions, readAs)}, {label(delimiters, delimiter)}</p>
</Specimen>

<Specimen id="strukturblick/choice-list">
  <div class="max-w-xl">
    <RadioGroup look="list" label="Positionen" options={lineOptions} bind:value={lines} />
    <p class={['mt-3', said]}>Gewählt: {label(lineOptions, lines)}</p>
  </div>
</Specimen>

<Specimen id="strukturblick/choice-cards">
  <div class="max-w-3xl">
    <RadioGroup look="cards" label="Sprachmodell" options={models} bind:value={model}>
      {#snippet aside(option)}<StatusDot tone={modelTone[option.value]} />{option.meta}{/snippet}
    </RadioGroup>
    <p class={['mt-3', said]}>Gewählt: {label(models, model)}</p>
  </div>
</Specimen>

<Specimen id="strukturblick/choice-method">
  <div class="space-y-5">
    <RadioGroup look="method" label="Verfahren" options={methods} bind:value={method} />
    <div class="max-w-md space-y-2">
      <span class={note}>Feld unter 680 px: eine Spalte</span>
      <RadioGroup look="method" label="Verfahren schmal" options={methods} bind:value={method} />
    </div>
    <p class={said}>Gewählt: {label(methods, method)}</p>
  </div>
</Specimen>

<Specimen id="strukturblick/choice-task">
  <div class="max-w-4xl">
    <RadioGroup look="task" label="Aufgabe" options={tasks} bind:value={task} />
    <p class={['mt-3', said]}>Gewählt: {label(tasks, task)}</p>
  </div>
</Specimen>

<Specimen id="strukturblick/switch">
  <div class="flex flex-wrap items-center gap-x-10 gap-y-4">
    <Switch label="aus" />
    <Switch label="an" checked />
    <Switch label="gesperrt aus" disabled />
    <Switch label="gesperrt an" checked disabled />
    <Switch bind:checked={stepOn}>Schritt aktiv</Switch>
    <Switch bind:checked={autoSave} textSide="start">Arbeitsstand sichern</Switch>
  </div>
  <p class={['mt-4', said]}>Gewählt: Schritt {stepOn ? 'an' : 'aus'}, Sichern {autoSave ? 'an' : 'aus'}</p>
</Specimen>

<Specimen id="strukturblick/range">
  <div class="grid max-w-3xl grid-cols-1 gap-5">
    <Field label="Vorschaulänge">
      {#snippet children(c)}<Range {...c} label="Vorschaulänge" bind:value={preview} min={0} max={200} step={10} format={(v) => `${v} Zeichen`} axis />{/snippet}
    </Field>
    <Field label="Zeitgrenze für Abfragen">
      {#snippet children(c)}<Range {...c} label="Zeitgrenze" bind:value={timeout} min={1} max={60} format={(v) => `${v} s`} />{/snippet}
    </Field>
    <Field label="Gesperrt">
      {#snippet children(c)}<Range {...c} label="Gesperrt" value={40} disabled format={(v) => `${v} %`} />{/snippet}
    </Field>
  </div>
</Specimen>

<Specimen id="strukturblick/range-histogram">
  <Surface class="max-w-md p-3">
    <p class="mt-0 mb-2 sb-etikett">umsatz</p>
    <RangeHistogram
      label="Umsatz in Schritten von 500"
      counts={[85, 100, 92, 70, 64, 52, 40, 31, 24, 16, 12, 8, 14]}
      min={0}
      max={6500}
      bind:low
      bind:high
      maxLabel="6.000 und mehr"
    />
  </Surface>
  <p class={['mt-3', said]}>Gewählt: {low.toLocaleString('de-DE', { minimumFractionDigits: 2 })} bis {high.toLocaleString('de-DE', { minimumFractionDigits: 2 })}</p>
</Specimen>

<Specimen id="strukturblick/file-input">
  <div class="grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-6">
    <div class="flex flex-col gap-4">
      <FileInput bind:files={chosen} multiple accept=".json,.csv,.yaml,.xml" maxSize={5 * 1024 * 1024} text="oder wählen; JSON, CSV, YAML und XML bis 5 MB." />
      <FileInput disabled title="Ablage nicht erreichbar" text="Dateien lassen sich gerade nicht ablegen." />
    </div>
    <FileInput look="stack" title="Datei hierher ziehen" text="oder wählen; sie bleibt in diesem Browser." />
  </div>
</Specimen>

<Specimen id="strukturblick/floating-label">
  <div class="grid grid-cols-3 gap-6">
    <FloatingLabel label="Ablage" value="pi5b" mono />
    <FloatingLabel label="Ordner" placeholder="Kundenimport" />
    <FloatingLabel label="Benutzer" value="?" invalid />
    <FloatingLabel label="Gültig" value="admin" valid />
    <FloatingLabel label="Gesperrt" value="nur lesen" disabled />
  </div>
</Specimen>

<Specimen id="strukturblick/input-group">
  <div class="grid grid-cols-2 gap-x-6 gap-y-4">
    <div class="flex flex-col gap-1">
      <span class={note}>Filter mit Name und Leeren</span>
      <InputGroup label="Filter ort" fieldName="ort" icon="filter" mono clearable bind:value={filter} />
    </div>
    <div class="flex flex-col gap-1">
      <span class={note}>Mit Einheit</span>
      <InputGroup label="Zeitgrenze" fieldName="Zeitgrenze" unit="s" mono bind:value={limit} inputClass="text-right" />
    </div>
    <div class="flex flex-col gap-1">
      <span class={note}>Umbenennen mit Knöpfen</span>
      <InputGroup label="Neuer Name" icon="file-csv" mono size="sm" bind:value={rename}>
        {#snippet end()}
          <IconButton size="sm" variant="primary" icon="check" label="Bestätigen" onclick={() => (renamed = rename)} />
          <IconButton size="sm" variant="quiet" icon="xmark" label="Abbrechen" onclick={() => (rename = 'kunden-2026.csv')} />
        {/snippet}
      </InputGroup>
    </div>
    <div class="flex flex-col gap-1">
      <span class={note}>Schmal, Name weicht</span>
      <InputGroup label="Filter plz" fieldName="plz" icon="filter" mono clearable value="041" class="w-56" />
    </div>
    <div class="flex flex-col gap-1">
      <span class={note}>Fehler</span>
      <InputGroup label="Grenze" fieldName="Höchstens" unit="MB" mono value="-3" invalid />
    </div>
    <div class="flex flex-col gap-1">
      <span class={note}>Gesperrt</span>
      <InputGroup label="Filter name" fieldName="name" icon="filter" mono value="Brandt" clearable disabled />
    </div>
  </div>
  <p class={['mt-4', said]}>{renamed ? `Umbenannt in ${renamed}` : 'Noch nicht umbenannt'}</p>
</Specimen>

<Specimen id="strukturblick/span-input">
  <div class="grid max-w-3xl grid-cols-2 gap-6">
    <Field label="umsatz" group>
      {#snippet children(c)}<SpanInput label="umsatz" bind:from={spanFrom} bind:to={spanTo} describedby={c.describedby} />{/snippet}
    </Field>
    <Field label="angelegt" group error="Das Ende liegt vor dem Anfang.">
      {#snippet children(c)}<SpanInput label="angelegt" from="2026-10" to="2025-01" inputmode="numeric" invalid describedby={c.describedby} />{/snippet}
    </Field>
  </div>
</Specimen>

<Specimen id="strukturblick/search-input">
  <div class="flex flex-wrap items-center gap-6">
    <SearchInput label="Im Editor suchen" placeholder="Im Editor suchen" bind:value={search} class="w-[260px]">
      {#snippet end()}<Kbd keys={['⌘', 'F']} label="Befehl F" />{/snippet}
    </SearchInput>
    <SearchInput label="In der Ablage suchen" placeholder="In der Ablage suchen" bind:value={searchFilled} class="w-[280px]">
      {#snippet end()}<Counter value="3 Treffer" />{/snippet}
    </SearchInput>
    <SearchInput label="Werte suchen" placeholder="Werte suchen" size="lg" value="Dresden" class="w-72" />
    <SearchInput label="Gesperrt" placeholder="Suche gesperrt" disabled class="w-[190px]" />
  </div>
</Specimen>

<Specimen id="strukturblick/field-message">
  <div class="flex flex-col gap-3">
    <FieldMessage tone="error">Kein gültiger Pfad: nach "[" fehlt eine Zahl.</FieldMessage>
    <FieldMessage tone="warn">Die Spalte enthält 3 leere Werte; sie werden zu null.</FieldMessage>
    <FieldMessage tone="success">gültig</FieldMessage>
    <FieldMessage tone="help">Schreibweise wie in jq, etwa .bestellungen[0].kunde</FieldMessage>
  </div>
</Specimen>

<Specimen id="strukturblick/form-error">
  <div class="max-w-xl space-y-4">
    <div class="grid grid-cols-2 gap-4">
      <Input id="fe-quelle" label="Quelle" placeholder="Quelle" mono invalid />
      <Input id="fe-ziel" label="Ziel" placeholder="Ziel" mono invalid />
    </div>
    <FormError
      title="Konvertieren ging nicht."
      issues={[
        { id: 'fe-quelle', label: 'Quelle fehlt' },
        { id: 'fe-ziel', label: 'Ziel fehlt' },
      ]}
    >
      Das Dokument bleibt unverändert.
    </FormError>
  </div>
</Specimen>

<Specimen id="strukturblick/otp-input">
  <div class="flex flex-wrap items-start gap-x-12 gap-y-5">
    <Field label="Bestätigungscode" group help="Sechs Ziffern aus der Nachricht">
      {#snippet children(c)}<OtpInput bind:value={code} describedby={c.describedby} oncomplete={(v) => (codeDone = v)} />{/snippet}
    </Field>
    <Field label="Code abgelehnt" group error="Der Code passt nicht. Noch 2 Versuche.">
      {#snippet children(c)}<OtpInput value="123456" invalid describedby={c.describedby} />{/snippet}
    </Field>
    <Field label="Gesperrt" group>
      {#snippet children(c)}<OtpInput value="" disabled length={4} />{/snippet}
    </Field>
  </div>
  <p class={['mt-4', said]}>{codeDone ? `Vollständig: ${codeDone}` : `Eingegeben: ${code.length} von 6 Ziffern`}</p>
</Specimen>

<Specimen id="strukturblick/password-strength">
  <div class="grid max-w-3xl grid-cols-2 gap-x-8 gap-y-4">
    {#each [0, 1, 2, 3, 4] as level (level)}
      <PasswordStrength {level} hint={['Noch nichts eingegeben.', 'Zu kurz und zu einfach.', 'Länger wäre besser.', 'Gut für den Alltag.', 'Lang und gemischt.'][level]} />
    {/each}
  </div>
</Specimen>

<Specimen id="strukturblick/date-input">
  <div class="grid min-h-[22rem] grid-cols-3 gap-6">
    <Field label="angelegt ab" error={sinceProblem} help="TT.MM.JJJJ, bis heute">
      {#snippet children(c)}
        <DateInput {...c} label="angelegt ab" bind:value={since} bind:problem={sinceProblem} bind:open={calendarOpen} today="2026-11-28" max="2026-11-28" />
      {/snippet}
    </Field>
    <Field label="Frist" help="leer, Kalender über die Taste">
      {#snippet children(c)}<DateInput {...c} label="Frist" value="" today="2026-11-28" />{/snippet}
    </Field>
    <div class="flex flex-col gap-4">
      <Field label="Abgabe" error="Die Abgabe liegt nach dem Ende der Frist.">
        {#snippet children(c)}<DateInput {...c} label="Abgabe" bind:value={until} invalid today="2026-11-28" />{/snippet}
      </Field>
      <Field label="Gesperrt">
        {#snippet children(c)}<DateInput {...c} label="Gesperrt" value="2026-01-01" disabled today="2026-11-28" />{/snippet}
      </Field>
      <p class={said}>Gewählt: {since ? formatDe(/** @type {Date} */ (fromIso(since))) : 'kein Datum'}</p>
    </div>
  </div>
</Specimen>

<Specimen id="strukturblick/form-row">
  <Surface class="p-4">
    <FormRow>
      <Field label="Anzahl" width="narrow">
        {#snippet children(c)}<Input {...c} value="500" mono inputmode="numeric" />{/snippet}
      </Field>
      <Field label="Startwert" width="narrow">
        {#snippet children(c)}<Input {...c} value="4711" mono icon="dice" />{/snippet}
      </Field>
      <Field label="Zielformat" group>
        {#snippet children()}<Segmented label="Zielformat" value="csv" options={formats} />{/snippet}
      </Field>
      <Field label="Name" width="wide">
        {#snippet children(c)}<Input {...c} value="kunden-testdaten" mono />{/snippet}
      </Field>
      <Button variant="primary" icon="dice">Erzeugen</Button>
    </FormRow>
  </Surface>
</Specimen>

<Specimen id="strukturblick/form-card">
  <div class="flex flex-wrap items-start gap-8">
    <FormCard
      title="Ablage auf pi5b"
      icon="server"
      lead="Anmelden, um Dokumente abzulegen und zu öffnen."
      onsubmit={() => {
        tried = true;
        signedIn = !!user && !!secret;
      }}
    >
      <Field label="Benutzername" error={userError}>
        {#snippet children(c)}<Input {...c} bind:value={user} autocomplete="username" />{/snippet}
      </Field>
      <Field label="Kennwort" error={secretError}>
        {#snippet children(c)}<PasswordInput {...c} bind:value={secret} />{/snippet}
      </Field>
      <Checkbox bind:checked={stay}>Auf diesem Gerät angemeldet bleiben</Checkbox>
      {#snippet error()}
        {#if tried && (!user || !secret)}
          <FormError title="Anmeldung nicht möglich.">Benutzername und Kennwort ausfüllen.</FormError>
        {/if}
      {/snippet}
      {#snippet actions()}
        <Button type="submit" variant="primary" icon="right-to-bracket" block>Anmelden</Button>
      {/snippet}
    </FormCard>
    <p class={['max-w-xs', said]}>
      {signedIn ? 'Angemeldet.' : 'Anmelden ohne Angaben zeigt die Fehler an den Feldern und die Fehlerzeile.'}
    </p>
  </div>
</Specimen>
