<script>
  // Muster der Gruppe forms: je Kennung ein Block mit allen Varianten und Zuständen, bedienbar.
  import {
    Field,
    FormTable,
    FormRow,
    Input,
    ListInput,
    PasswordInput,
    Textarea,
    Select,
    Combobox,
    Checkbox,
    CheckLabel,
    Radio,
    RadioGroup,
    Switch,
    Range,
    FileInput,
    FloatingLabel,
    InputGroup,
    PartField,
    Replacement,
    FieldMessage,
    OtpInput,
    PasswordStrength,
    DateInput,
    Calendar,
    SearchInput,
    ExtensionTile,
    ExtensionTiles,
    FilterFields,
    TemplatePicker,
    Instruction,
    Rule,
    STAERKEN,
    Button,
    Chip,
    Panel,
    Raster,
    Alert,
    Understood,
    ARTEN,
    LABEL,
    formatDe,
    fromIso,
  } from '@designkatalog/dateiregie';
  import Specimen from '../Specimen.svelte';

  const caption = 'text-dr-marke text-dr-text-3';
  const reason = 'text-dr-marke text-dr-text-2';
  const cols3 = 'grid gap-x-6 gap-y-5 grid-cols-3';
  const cols2 = 'grid gap-x-6 gap-y-5 grid-cols-2';

  // Beispieldaten wie in der Vorlage: Endungen eines Ordners, häufigste zuerst
  const endings = [
    { ending: 'epub', count: 7 },
    { ending: 'txt', count: 4 },
    { ending: 'jpg', count: 3 },
    { ending: 'pdf', count: 3 },
    { ending: 'xtx', count: 3 },
    { ending: 'docx', count: 1 },
    { ending: 'json', count: 1 },
    { ending: 'key', count: 1 },
    { ending: 'm4a', count: 1 },
    { ending: 'mov', count: 1 },
    { ending: 'mp3', count: 1 },
    { ending: 'png', count: 1 },
    { ending: 'xlsx', count: 1 },
    { ending: 'zip', count: 1 },
  ];

  const profiles = [
    { value: 'allgemein', label: 'Allgemein' },
    { value: 'buecher', label: 'Bücher' },
    { value: 'fotos', label: 'Fotos' },
  ];
  const templates = [
    {
      group: 'Profil Allgemein',
      options: [
        { value: 'ebooks', label: 'E-Books ohne Entwürfe' },
        { value: 'fotos-datum', label: 'Fotos nach Datum' },
      ],
    },
    { group: 'Zuletzt an die Leitstelle', options: [{ value: 'anweisung-1', label: 'alle E-Books, außer Entwürfe' }] },
  ];
  const allTemplates = templates.flatMap((g) => g.options);

  // field
  let fieldName = $state('Atlas der Welt');
  let fieldFolder = $state('');

  // form-table
  let address = $state('https://leitstelle.beispiel.lan');
  let note = $state('');

  // text-input
  let textValue = $state('Buch-{nr}');
  let numberValue = $state(3);

  // list-input
  let parts = $state(['anna', '2026']);

  // password-input
  let password = $state('Ablage-2026');
  let passwordVisible = $state(true);

  // textarea
  let longText = $state('alle E-Books, außer Entwürfe');

  // select
  let ending = $state('klein');
  let sortBy = $state('name-auf');
  let pickedTemplate = $state('');
  const endingOptions = [
    { value: 'behalten', label: 'behalten' },
    { value: 'klein', label: 'klein schreiben' },
    { value: 'gross', label: 'groß schreiben' },
    { value: 'aendern', label: 'ändern zu' },
  ];
  const sortOptions = [
    { value: 'name-auf', label: 'Sortieren: Name aufsteigend' },
    { value: 'name-ab', label: 'Sortieren: Name absteigend' },
    { value: 'groesse-ab', label: 'Sortieren: Größe absteigend' },
    { value: 'datum-ab', label: 'Sortieren: Geändert absteigend' },
  ];

  // combobox
  const folders = [
    { value: 'ablage', label: 'Ablage', icon: 'folder', count: 30 },
    { value: 'belege', label: 'Belege 2026', icon: 'folder', count: 12 },
    { value: 'buecher', label: 'Bücher', icon: 'folder', count: 48 },
    { value: 'fotos', label: 'Fotos', icon: 'folder', count: 214 },
    { value: 'gemischt', label: 'Gemischt', icon: 'folder', count: 9 },
    { value: 'gesperrt', label: 'Gesperrt', icon: 'folder', count: 0, disabled: true },
  ];
  let folder = $state('buecher');
  let folderOpen = $state(true);
  let folder2 = $state('');

  // checkbox
  let check1 = $state(false);
  let check2 = $state(true);
  let checkHalf = $state(true);
  let onlySelection = $state(false);
  let pattern = $state(true);

  // radio
  let radioSingle = $state('wie');
  let conflict = $state('auslassen');
  const conflictOptions = [
    { value: 'auslassen', label: 'Datei auslassen', help: 'Der alte Name bleibt, die Datei steht unter Ausgelassen.' },
    { value: 'nummer', label: 'Nummer anhängen', help: 'Aus Buch-002.epub wird Buch-002 (2).epub.' },
    { value: 'ersetzen', label: 'Vorhandene ersetzen', help: 'Nur möglich, wenn die andere Datei mit umbenannt wird.', disabled: true },
  ];
  let scheme = $state('system');
  const schemeOptions = [
    { value: 'system', label: 'System' },
    { value: 'hell', label: 'Hell' },
    { value: 'dunkel', label: 'Dunkel' },
  ];

  // switch
  let keepLoaded = $state(true);
  let hidden = $state(false);

  // range
  let fontSize = $state(100);
  let seconds = $state(300);

  // file-input
  let files = $state([
    { name: 'Atlas der Welt.epub', size: 2516582 },
    { name: 'Aufnahme Probe.m4a', size: 9751756 },
    { name: 'Belege-Übersicht.xlsx', size: 48230 },
  ]);
  let filesEmpty = $state([]);

  // floating-label
  let floatValue = $state('Ablage');

  // input-group
  const ADDRESS = 'https://leitstelle.beispiel.lan';
  let savedAddress = $state(ADDRESS);
  let groupAddress = $state(ADDRESS);
  let groupSeconds = $state(300);
  let groupEnding = $state('aendern');
  let groupNewEnding = $state('txt');

  // part-field
  let from = $state(1);
  let step = $state(1);
  let digits = $state(3);

  // replacement
  let repl = $state([
    { suchen: 'IMG_', ersetzen: '', muster: false },
    { suchen: '(\\d{4})-(\\d{2})', ersetzen: '$2.$1', muster: true },
  ]);

  // field-message
  let badName = $state('Buch/{nr}');
  let badEnding = $state('t x t');

  // otp-input
  let otpEmpty = $state('');
  let otpPartial = $state('384');
  let otpDone = $state('384920');
  let otpWrong = $state('111111');
  let otpLast = $state('');

  // password-strength
  let newPassword = $state('Regal');

  // date-input
  let dateValue = $state('2026-11-12');
  let dateEmpty = $state('');
  let dateOpen = $state(true);
  let dateOpenValue = $state('2026-11-28');

  // calendar
  let calendarValue = $state('2026-11-12');

  // search-input
  let search = $state('');
  let searchFilled = $state('atlas');

  // extension-tile
  let tilePressed = $state(true);

  // extension-tiles
  let tilesSelected = $state(['epub']);
  let tilesOpenSelected = $state(['epub', 'pdf']);
  let tilesOpen = $state(true);

  // filter-fields
  let filter = $state({ endungen: ['epub'], enthaelt: [], ohne: ['entwurf'], beginnt: '' });
  let filterProfile = $state('allgemein');
  let lastFilter = $state('');

  // template-picker
  let pickerProfile = $state('allgemein');
  let applied = $state('');

  // instruction
  let instruction = $state('alle E-Books, außer Entwürfe');
  let instructionEmpty = $state('');
  let running = $state(false);
  let understoodText = $state('Felder gesetzt.');

  // rule
  let rule = $state({
    vorlage: 'Buch-{nr}',
    ersetzungen: [{ suchen: 'IMG_', ersetzen: '', muster: false }],
    ab: 1,
    schritt: 1,
    stellen: 3,
    reihenfolge: 'name',
    schreibweise: 'wie',
    endung: 'klein',
    neueEndung: '',
  });
  let ruleBad = $state({
    vorlage: 'Buch/{nr}',
    ersetzungen: [],
    ab: 1,
    schritt: 1,
    stellen: 3,
    reihenfolge: 'name',
    schreibweise: 'wie',
    endung: 'klein',
    neueEndung: '',
  });
  let ruleRest = $state({
    vorlage: '{name}',
    ersetzungen: [],
    ab: 1,
    schritt: 1,
    stellen: 3,
    reihenfolge: 'datum',
    schreibweise: 'klein',
    endung: 'behalten',
    neueEndung: '',
  });

  const labelOf = (/** @type {{ value: string, label: string }[]} */ list, /** @type {string} */ v) => list.find((o) => o.value === v)?.label ?? '-';
</script>

<Specimen id="dateiregie/field">
  <div class={cols3}>
    <Field label="Name" help="Der neue Name ohne Endung.">
      {#snippet children({ id, describedby, invalid })}<Input {id} {describedby} {invalid} bind:value={fieldName} />{/snippet}
    </Field>
    <Field label="Ordner" required error="Ohne Ordner gibt es nichts umzubenennen." help="Pfad des Stammordners.">
      {#snippet children({ id, describedby, invalid })}<Input {id} {describedby} {invalid} code bind:value={fieldFolder} placeholder="/Users/beispiel/Ablage" />{/snippet}
    </Field>
    <Field label="Notiz" optional help="Steht nur im Verlauf.">
      {#snippet children({ id, describedby })}<Textarea {id} {describedby} rows={2} placeholder="etwa: Fotos vom Umzug" />{/snippet}
    </Field>
    <Field label="Modell" help="Kommt aus dem Katalog der Leitstelle.">
      {#snippet children({ id, describedby })}<Select {id} {describedby} options={[{ value: 'm', label: 'Sprachmodell klein' }]} value="m" disabled />{/snippet}
    </Field>
  </div>
  <p class="{reason} mt-4">Gesperrt: das Modell wählt man erst, wenn die Leitstelle bereit ist.</p>
</Specimen>

<Specimen id="dateiregie/form-row">
  <div class={cols2}>
    <Panel title="Leitstelle" icon="tower-broadcast">
      <FormTable>
        <FormRow label="Adresse" help="Enter übernimmt.">
          {#snippet children({ id, describedby })}<Input {id} {describedby} code bind:value={address} />{/snippet}
        </FormRow>
        <FormRow label="Endungen" labelAs="span" top>
          {#snippet children()}<ExtensionTiles endings={endings.slice(0, 5)} selected={['epub']} />{/snippet}
        </FormRow>
        <FormRow label="Notiz" top help="Mehrzeilig: die Bezeichnung steht oben bündig.">
          {#snippet children({ id, describedby })}<Textarea {id} {describedby} rows={3} bind:value={note} placeholder="frei" />{/snippet}
        </FormRow>
        <FormRow label="Modell" error="Kein Modell geladen.">
          {#snippet children({ id, describedby, invalid })}<Select {id} {describedby} {invalid} options={[{ value: '', label: 'Kein Modell' }]} />{/snippet}
        </FormRow>
        <FormRow full>
          {#snippet children()}<Alert led="warn">Die Leitstelle antwortet, aber das Modell fehlt.</Alert>{/snippet}
        </FormRow>
      </FormTable>
    </Panel>
    <div class="grid content-start gap-2 text-dr-klein text-dr-text-2">
      <p><span class={LABEL}>labelAs="label"</span> Bezeichnung als label for, Klick setzt den Fokus ins Feld.</p>
      <p><span class={LABEL}>labelAs="span"</span> Bezeichnung einer Gruppe aus Kacheln oder Knöpfen.</p>
      <p><span class={LABEL}>top</span> oben bündig, 8 px Abstand, für mehrzeilige Felder und Kacheln.</p>
      <p><span class={LABEL}>help, error</span> Hilfe und Meldung in der Feldspalte, das Feld verweist darauf.</p>
      <p><span class={LABEL}>full</span> über beide Spalten, für Hinweise und Sammelfehler.</p>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/form-table">
  <div class="flex flex-wrap items-start gap-6">
    <div class="grid w-[34rem] gap-2">
      <p class={caption}>Breite Tafel: Bezeichnung links in 108 px</p>
      <Panel title="Darstellung" icon="palette">
        <FormTable>
          <FormRow label="Farbschema" labelAs="span">
            {#snippet children()}<RadioGroup label="Farbschema" orientation="horizontal" bind:value={scheme} options={schemeOptions} />{/snippet}
          </FormRow>
          <FormRow label="Schriftgröße">
            {#snippet children()}<Range label="Schriftgröße" bind:value={fontSize} min={75} max={200} step={10} unit="%" />{/snippet}
          </FormRow>
          <FormRow label="Name enthält">
            {#snippet children({ id })}<ListInput {id} bind:values={parts} placeholder="anna, 2026" />{/snippet}
          </FormRow>
        </FormTable>
      </Panel>
    </div>
    <div class="grid w-72 gap-2">
      <p class={caption}>Schmale Tafel unter 20rem: Bezeichnung über dem Feld</p>
      <Panel title="Darstellung" icon="palette">
        <FormTable>
          <FormRow label="Farbschema" labelAs="span">
            {#snippet children()}<RadioGroup label="Farbschema schmal" orientation="horizontal" bind:value={scheme} options={schemeOptions} />{/snippet}
          </FormRow>
          <FormRow label="Schriftgröße">
            {#snippet children()}<Range label="Schriftgröße schmal" bind:value={fontSize} min={75} max={200} step={10} unit="%" />{/snippet}
          </FormRow>
          <FormRow label="Name enthält">
            {#snippet children({ id })}<ListInput {id} bind:values={parts} placeholder="anna, 2026" />{/snippet}
          </FormRow>
        </FormTable>
      </Panel>
    </div>
  </div>
  <p class="{reason} mt-3">Gewählt: Farbschema {labelOf(schemeOptions, scheme)}, Schriftgröße {fontSize} %.</p>
</Specimen>

<Specimen id="dateiregie/text-input">
  <div class="grid gap-5">
    <div class={cols3}>
      {#each [['sm', 'klein, 28 px'], ['md', 'Standard, 36 px'], ['lg', 'groß, 44 px']] as [size, text] (size)}
        <label class="grid gap-1">
          <span class={caption}>size="{size}" · {text}</span>
          <Input size={/** @type {'sm' | 'md' | 'lg'} */ (size)} bind:value={textValue} code />
        </label>
      {/each}
    </div>
    <div class={cols3}>
      <label class="grid gap-1"><span class={caption}>leer mit Platzhalter</span><Input placeholder="IMG_" /></label>
      <label class="grid gap-1"><span class={caption}>Zahl ohne Pfeilchen</span><Input type="number" bind:value={numberValue} min={1} max={12} /></label>
      <label class="grid gap-1"><span class={caption}>Fehler</span><Input value="Buch/{'{nr}'}" invalid code /></label>
      <label class="grid gap-1"><span class={caption}>Warnung</span><Input value="t x t" warning code /></label>
      <label class="grid gap-1"><span class={caption}>gesperrt</span><Input value="Buch-{'{nr}'}" disabled code /></label>
      <label class="grid gap-1"><span class={caption}>nur lesen</span><Input value="/Users/beispiel/Ablage" readonly code /></label>
      <label class="grid gap-1"><span class={caption}>block=false, eigene Breite</span><Input block={false} class="w-24" placeholder="etwa txt" /></label>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/list-input">
  <div class={cols2}>
    <label class="grid gap-1">
      <span class={LABEL}>Name enthält</span>
      <ListInput bind:values={parts} placeholder="anna, 2026" help="Jeder Teil muss im Namen vorkommen; mehrere Teile mit Komma trennen." />
    </label>
    <div class="grid content-start gap-2">
      <span class={LABEL}>Bereinigte Liste</span>
      <span class="flex flex-wrap gap-2">
        {#each parts as part (part)}<Chip field="Name enthält" label={part} onremove={() => (parts = parts.filter((p) => p !== part))} />{:else}<span class={reason}>keine Teile</span>{/each}
      </span>
      <span class="flex flex-wrap gap-2">
        <Button size="sm" icon="robot" onclick={() => (parts = ['rechnung', '2026'])}>Von außen setzen</Button>
        <Button size="sm" icon="eraser" onclick={() => (parts = [])}>Leeren</Button>
      </span>
    </div>
    <label class="grid gap-1"><span class={caption}>gesperrt</span><ListInput values={['kopie', 'entwurf']} disabled /></label>
    <label class="grid gap-1"><span class={caption}>Fehler</span><ListInput values={['a']} invalid /></label>
  </div>
</Specimen>

<Specimen id="dateiregie/password-input">
  <div class={cols3}>
    <label class="grid gap-1"><span class={caption}>sichtbar, Knopf gedrückt</span><PasswordInput bind:value={password} bind:visible={passwordVisible} /></label>
    <label class="grid gap-1"><span class={caption}>verborgen</span><PasswordInput value="Ablage-2026" /></label>
    <label class="grid gap-1"><span class={caption}>Fehler</span><PasswordInput value="falsch" invalid /></label>
    <label class="grid gap-1"><span class={caption}>leer</span><PasswordInput placeholder="Kennwort" /></label>
    <label class="grid gap-1"><span class={caption}>gesperrt</span><PasswordInput value="Ablage-2026" disabled /></label>
  </div>
</Specimen>

<Specimen id="dateiregie/textarea">
  <div class={cols2}>
    <label class="grid gap-1"><span class={caption}>mit Text, ziehbar</span><Textarea bind:value={longText} rows={3} /></label>
    <label class="grid gap-1"><span class={caption}>leer mit Platzhalter</span><Textarea rows={3} placeholder="Zum Beispiel: alle E-Books mit Anna im Namen, außer Entwürfe" /></label>
    <label class="grid gap-1"><span class={caption}>Fehler</span><Textarea rows={2} value="?" invalid /></label>
    <label class="grid gap-1"><span class={caption}>Warnung</span><Textarea rows={2} value="sehr lange Anweisung ohne Ordner" warning /></label>
    <label class="grid gap-1"><span class={caption}>gesperrt</span><Textarea rows={2} value="fortlaufend nummerieren wie Buch-001.epub" disabled /></label>
    <label class="grid gap-1"><span class={caption}>Code</span><Textarea rows={2} code value={'(\\d{4})-(\\d{2}) -> $2.$1'} /></label>
  </div>
</Specimen>

<Specimen id="dateiregie/select">
  <div class={cols3}>
    <label class="grid gap-1"><span class={caption}>Standard</span><Select bind:value={ending} options={endingOptions} /></label>
    <label class="grid gap-1"><span class={caption}>Gruppen mit Platzhalter</span><Select bind:value={pickedTemplate} placeholder="Vorlagen" options={templates} /></label>
    <label class="grid gap-1"><span class={caption}>klein, 28 px</span><Select size="sm" bind:value={sortBy} options={sortOptions} /></label>
    <label class="grid gap-1"><span class={caption}>lang: endet mit Auslassung</span><Select options={sortOptions} value="datum-ab" class="max-w-40" /></label>
    <label class="grid gap-1"><span class={caption}>Fehler</span><Select options={[{ value: '', label: 'Kein Modell' }]} invalid /></label>
    <label class="grid gap-1"><span class={caption}>gesperrt</span><Select options={endingOptions} value="behalten" disabled /></label>
  </div>
  <p class="{reason} mt-4">
    Gewählt: Endung {labelOf(endingOptions, ending)}, {labelOf(sortOptions, sortBy)}, Vorlage {pickedTemplate ? labelOf(allTemplates, pickedTemplate) : 'keine'}.
  </p>
</Specimen>

<Specimen id="dateiregie/combobox">
  <div class="{cols3} min-h-[22rem] content-start">
    <label class="grid content-start gap-1">
      <span class={caption}>offen, Treffer schweben darunter</span>
      <Combobox label="Ordner" options={folders} bind:value={folder} bind:open={folderOpen} />
    </label>
    <label class="grid content-start gap-1">
      <span class={caption}>leer</span>
      <Combobox label="Ordner leer" options={folders} bind:value={folder2} placeholder="Ordner suchen" />
    </label>
    <div class="grid content-start gap-4">
      <label class="grid gap-1"><span class={caption}>Fehler</span><Combobox label="Ordner Fehler" options={folders} value="" invalid /></label>
      <label class="grid gap-1"><span class={caption}>gesperrt</span><Combobox label="Ordner gesperrt" options={folders} value="fotos" disabled /></label>
    </div>
  </div>
  <p class={reason}>Gewählt: {labelOf(folders, folder)}{folder2 ? ', ' + labelOf(folders, folder2) : ''}. Gesperrt ist "Gesperrt", weil der Ordner nicht lesbar ist.</p>
</Specimen>

<Specimen id="dateiregie/checkbox">
  <div class="flex flex-wrap items-center gap-8">
    <span class="grid justify-items-center gap-1"><Checkbox label="Aus" bind:checked={check1} /><span class={caption}>aus</span></span>
    <span class="grid justify-items-center gap-1"><Checkbox label="An" bind:checked={check2} /><span class={caption}>an</span></span>
    <span class="grid justify-items-center gap-1"><Checkbox label="Teilweise" bind:indeterminate={checkHalf} /><span class={caption}>teilweise</span></span>
    <span class="grid justify-items-center gap-1"><Checkbox label="Gesperrt aus" disabled /><span class={caption}>gesperrt aus</span></span>
    <span class="grid justify-items-center gap-1"><Checkbox label="Gesperrt an" checked disabled /><span class={caption}>gesperrt an</span></span>
    <span class="grid justify-items-center gap-1"><Checkbox label="Teilweise gesperrt" indeterminate disabled /><span class={caption}>teilweise gesperrt</span></span>
    <span class="grid justify-items-center gap-1 rounded-dr-r2 border border-dr-rand bg-dr-flaeche px-2 py-1">
      <Checkbox label="Auswählen: Atlas der Welt.epub" touch checked />
      <span class={caption}>touch: Zelle 44 x 44 bei grobem Zeiger</span>
    </span>
  </div>
  <p class="{reason} mt-3">Gewählt: erster {check1 ? 'an' : 'aus'}, zweiter {check2 ? 'an' : 'aus'}, dritter {checkHalf ? 'teilweise' : 'an oder aus'}.</p>
</Specimen>

<Specimen id="dateiregie/check-label">
  <div class="flex flex-wrap items-start gap-x-8 gap-y-4">
    <CheckLabel bind:checked={onlySelection}>Nur Auswahl</CheckLabel>
    <CheckLabel bind:checked={pattern} help="Regulärer Ausdruck, Gruppen als $1.">Muster</CheckLabel>
    <CheckLabel indeterminate>Alle gezeigten Dateien</CheckLabel>
    <CheckLabel disabled>Gesperrt</CheckLabel>
    <CheckLabel checked disabled>Gesperrt an</CheckLabel>
  </div>
  <p class="{reason} mt-3">Gewählt: Nur Auswahl {onlySelection ? 'an' : 'aus'}, Muster {pattern ? 'an' : 'aus'}. Gesperrt: erst einen Ordner wählen.</p>
</Specimen>

<Specimen id="dateiregie/radio">
  <div class="flex flex-wrap items-start gap-x-8 gap-y-4">
    <Radio name="schreibweise-muster" value="wie" bind:group={radioSingle}>wie sie ist</Radio>
    <Radio name="schreibweise-muster" value="klein" bind:group={radioSingle}>klein</Radio>
    <Radio name="schreibweise-muster" value="gross" bind:group={radioSingle} help="Alles in Großbuchstaben.">GROSS</Radio>
    <Radio name="schreibweise-muster" value="aus" disabled>gesperrt</Radio>
    <span class="flex items-center gap-2"><Radio name="nackt" value="a" group="a" label="Ohne Beschriftung, gewählt" /><Radio name="nackt" value="b" group="a" label="Ohne Beschriftung" /><span class={caption}>ohne Wort</span></span>
  </div>
  <p class="{reason} mt-3">Gewählt: {({ wie: 'wie sie ist', klein: 'klein', gross: 'GROSS' })[radioSingle]}</p>
</Specimen>

<Specimen id="dateiregie/radio-group">
  <div class={cols3}>
    <RadioGroup label="Bei Konflikt" showLabel bind:value={conflict} options={conflictOptions} />
    <div class="grid content-start gap-4">
      <RadioGroup label="Farbschema" showLabel orientation="horizontal" bind:value={scheme} options={schemeOptions} />
      <RadioGroup label="Farbschema gesperrt" showLabel orientation="horizontal" value="hell" options={schemeOptions} disabled />
    </div>
    <p class={reason}>
      Gewählt: {labelOf(conflictOptions, conflict)}, Farbschema {labelOf(schemeOptions, scheme)}. "Vorhandene ersetzen" ist gesperrt, weil die andere Datei nicht mit umbenannt wird.
    </p>
  </div>
</Specimen>

<Specimen id="dateiregie/switch">
  <div class="flex flex-wrap items-start gap-x-8 gap-y-4">
    <Switch bind:checked={keepLoaded}>Modell geladen halten</Switch>
    <Switch bind:checked={hidden} help="Unsichtbare Dateien und Verweise.">Versteckte zeigen</Switch>
    <Switch checked>An</Switch>
    <Switch disabled>Gesperrt aus</Switch>
    <Switch checked disabled>Gesperrt an</Switch>
    <span class="flex items-center gap-2"><Switch label="Ohne Wort" checked /><span class={caption}>ohne Wort</span></span>
  </div>
  <p class="{reason} mt-3">Gewählt: geladen halten {keepLoaded ? 'an' : 'aus'}, Versteckte {hidden ? 'an' : 'aus'}. Gesperrt: die Leitstelle ist nicht bereit.</p>
</Specimen>

<Specimen id="dateiregie/range">
  <div class={cols3}>
    <div class="grid gap-1"><span class={LABEL}>Schriftgröße</span><Range label="Schriftgröße" bind:value={fontSize} min={75} max={200} step={10} unit="%" /></div>
    <div class="grid gap-1"><span class={LABEL}>Geladen halten, mit Grenzen</span><Range label="Geladen halten" bind:value={seconds} min={0} max={3600} step={60} unit="s" showBounds /></div>
    <div class="grid gap-1"><span class={LABEL}>gesperrt</span><Range label="Gesperrt" value={40} disabled unit="%" /></div>
    <div class="grid w-[15rem] gap-1"><span class={LABEL}>schmal mit Grenzen: getrennt, sonst untereinander</span><Range label="Geladen halten schmal" bind:value={seconds} min={0} max={3600} step={60} unit="s" showBounds /></div>
  </div>
</Specimen>

<Specimen id="dateiregie/file-input">
  <div class={cols2}>
    <div class="grid content-start gap-2"><span class={caption}>leer</span><FileInput bind:files={filesEmpty} /></div>
    <div class="grid content-start gap-2"><span class={caption}>mit gewählten Dateien</span><FileInput bind:files title="Weitere Dateien hierher ziehen" /></div>
    <div class="grid content-start gap-2"><span class={caption}>beim Ziehen</span><FileInput over title="Ordner hierher ziehen" buttonLabel="Ordner wählen" multiple={false} /></div>
    <div class="grid content-start gap-2"><span class={caption}>Fehler</span><FileInput error="Der Ordner ist nicht lesbar: keine Berechtigung." /></div>
    <div class="grid content-start gap-2"><span class={caption}>gesperrt</span><FileInput disabled /><p class={reason}>Gesperrt: erst die laufende Arbeit abwarten.</p></div>
  </div>
</Specimen>

<Specimen id="dateiregie/floating-label">
  <div class={cols3}>
    <FloatingLabel label="Stammordner" bind:value={floatValue} />
    <FloatingLabel label="Beginnt mit" placeholder="IMG_" />
    <FloatingLabel label="Neue Endung" value="t x t" invalid code />
    <FloatingLabel label="Stellen" value="3" numeric />
    <FloatingLabel label="Gesperrt" value="Ablage" disabled />
  </div>
</Specimen>

<Specimen id="dateiregie/input-group">
  <div class={cols2}>
    <div class="grid content-start gap-1">
      <span class={LABEL}>Feld mit Knopf</span>
      <InputGroup label="Adresse">
        <Input bind:value={groupAddress} code aria-label="Adresse der Leitstelle" />
        {#snippet end()}<Button disabled={groupAddress === savedAddress} onclick={() => (savedAddress = groupAddress)}>Übernehmen</Button>{/snippet}
      </InputGroup>
      {#if groupAddress === savedAddress}<p class={reason}>Übernehmen ist gesperrt, solange sich nichts geändert hat.</p>{/if}
    </div>
    <div class="grid content-start gap-1">
      <span class={LABEL}>Feld mit Einheit</span>
      <InputGroup unit="Sekunden nach jeder Anfrage">
        <Input type="number" bind:value={groupSeconds} min={0} max={3600} aria-label="Geladen halten" />
      </InputGroup>
    </div>
    <div class="grid content-start gap-1">
      <span class={LABEL}>Auswahl davor</span>
      <InputGroup>
        {#snippet start()}<Select bind:value={groupEnding} options={endingOptions} block={false} class="w-40" aria-label="Endung" />{/snippet}
        <Input bind:value={groupNewEnding} code disabled={groupEnding !== 'aendern'} placeholder="etwa txt" aria-label="Neue Endung" />
      </InputGroup>
    </div>
    <div class="grid w-64 content-start gap-1">
      <span class={LABEL}>schmal: der Knopf rückt in die nächste Zeile</span>
      <InputGroup>
        <Input value="https://leitstelle.beispiel.lan" code aria-label="Adresse schmal" />
        {#snippet end()}<Button>Übernehmen</Button>{/snippet}
      </InputGroup>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/part-field">
  <div class="grid max-w-[34rem] gap-4">
    <Raster teile={3}>
      <PartField label="ab" bind:value={from} min={0} />
      <PartField label="Schritt" bind:value={step} min={1} />
      <PartField label="Stellen" bind:value={digits} min={1} max={12} />
    </Raster>
    <Raster teile={3}>
      <PartField label="ab" value={1} disabled />
      <PartField label="Schritt" value={0} invalid />
      <PartField label="Stellen" value={13} invalid />
    </Raster>
    <p class={reason}>Erste Nummer {String(from).padStart(Number(digits) || 1, '0')}, dann jede {step}. Zeile 2: gesperrt, Schritt 0 und Stellen 13 sind Fehler (1 bis 12).</p>
  </div>
</Specimen>

<Specimen id="dateiregie/replacement">
  <div class="flex flex-wrap items-start gap-6">
    <div class="grid w-[34rem] gap-2">
      {#each repl as r, i (i)}
        <Replacement bind:search={r.suchen} bind:replace={r.ersetzen} bind:pattern={r.muster} onremove={() => (repl = repl.filter((_, k) => k !== i))} />
      {/each}
      <Button size="sm" icon="plus" class="justify-self-start" onclick={() => (repl = [...repl, { suchen: '', ersetzen: '', muster: false }])}>Ersetzung</Button>
      <Replacement search="entwurf" disabled onremove={() => {}} />
      <p class={reason}>Letzte Zeile gesperrt: das Modell benennt je Datei, die Regel ruht.</p>
    </div>
    <div class="grid w-72 gap-2">
      <span class={caption}>schmal: Muster und Entfernen rücken nach unten</span>
      <Replacement search="IMG_" onremove={() => {}} />
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/field-message">
  <div class={cols3}>
    <Field label="Neuer Name" error={badName.includes('/') ? 'Der neue Name darf keinen Schrägstrich enthalten.' : undefined}>
      {#snippet children({ id, describedby, invalid })}<Input {id} {describedby} {invalid} code bind:value={badName} />{/snippet}
    </Field>
    <div class="grid content-start gap-1">
      <span class={LABEL}>Warnung</span>
      <Input bind:value={badEnding} code aria-label="Neue Endung" warning={badEnding.includes(' ')} />
      {#if badEnding.includes(' ')}<FieldMessage tone="warn">Leerzeichen in der Endung werden entfernt.</FieldMessage>{/if}
    </div>
    <div class="grid content-start gap-2">
      <span class={LABEL}>Sammelfehler und gültig</span>
      <Alert tone="fehler">Kein Dateiname erfüllt alle Bedingungen zugleich. Endung .epub und "rechnung" kommen nie zusammen vor.</Alert>
      <Understood>Felder gesetzt.</Understood>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/otp-input">
  <div class="flex flex-wrap items-start gap-x-10 gap-y-5">
    <div class="grid gap-1"><span class={caption}>leer</span><OtpInput bind:value={otpEmpty} oncomplete={(c) => (otpLast = c)} /></div>
    <div class="grid gap-1"><span class={caption}>teilweise</span><OtpInput bind:value={otpPartial} /></div>
    <div class="grid gap-1"><span class={caption}>fertig</span><OtpInput bind:value={otpDone} /></div>
    <div class="grid gap-1">
      <span class={caption}>Fehler</span>
      <OtpInput bind:value={otpWrong} invalid describedby="otp-fehler" />
      <FieldMessage id="otp-fehler">Der Code stimmt nicht. Noch zwei Versuche.</FieldMessage>
    </div>
    <div class="grid gap-1"><span class={caption}>gesperrt</span><OtpInput value="384920" disabled /></div>
  </div>
  <p class="{reason} mt-3">Sechs feste Quadrate je 44 px. {otpLast ? 'Zuletzt eingegeben: ' + otpLast : 'Im ersten Feld tippen oder einen Code einfügen.'}</p>
</Specimen>

<Specimen id="dateiregie/password-strength">
  <div class={cols2}>
    <div class="grid content-start gap-2">
      <span class={LABEL}>Neues Kennwort</span>
      <PasswordInput bind:value={newPassword} visible autocomplete="new-password" />
      <PasswordStrength password={newPassword} showRules />
    </div>
    <div class="grid content-start gap-3">
      {#each STAERKEN as s (s.stufe)}
        <PasswordStrength level={s.stufe} />
      {/each}
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/date-input">
  <div class="{cols3} min-h-[22rem] content-start">
    <div class="grid content-start gap-4">
      <label class="grid gap-1"><span class={caption}>mit Wert</span><DateInput label="Geändert ab" bind:value={dateValue} today="2026-11-28" /></label>
      <label class="grid gap-1"><span class={caption}>leer</span><DateInput label="Geändert bis" bind:value={dateEmpty} today="2026-11-28" /></label>
    </div>
    <label class="grid content-start gap-1">
      <span class={caption}>offen, Kalender schwebt darunter</span>
      <DateInput label="Stichtag" bind:value={dateOpenValue} bind:open={dateOpen} today="2026-11-28" max="2026-12-31" />
    </label>
    <div class="grid content-start gap-4">
      <label class="grid gap-1"><span class={caption}>Fehler</span><DateInput label="Datum Fehler" value="" invalid /></label>
      <label class="grid gap-1"><span class={caption}>gesperrt</span><DateInput label="Datum gesperrt" value="2026-11-12" disabled /></label>
    </div>
  </div>
  <p class={reason}>Gewählt: {fromIso(dateValue) ? formatDe(/** @type {Date} */ (fromIso(dateValue))) : 'kein Datum'}, Stichtag {fromIso(dateOpenValue) ? formatDe(/** @type {Date} */ (fromIso(dateOpenValue))) : 'kein Datum'}.</p>
</Specimen>

<Specimen id="dateiregie/calendar">
  <div class="flex flex-wrap items-start gap-8">
    <div class="grid gap-1"><span class={caption}>gewählt 12.11., heute 28.11.</span><Calendar bind:value={calendarValue} today="2026-11-28" /></div>
    <div class="grid gap-1"><span class={caption}>Grenzen: nur bis heute</span><Calendar value="2026-11-20" today="2026-11-28" min="2026-11-03" max="2026-11-28" /></div>
    <p class="{reason} max-w-64">Gewählt: {fromIso(calendarValue) ? formatDe(/** @type {Date} */ (fromIso(calendarValue))) : 'kein Datum'}. Tage außerhalb der Grenzen sind gesperrt.</p>
  </div>
</Specimen>

<Specimen id="dateiregie/search-input">
  <div class={cols2}>
    <label class="grid gap-1"><span class={caption}>leer</span><SearchInput bind:value={search} placeholder="Dateien suchen" /></label>
    <label class="grid gap-1"><span class={caption}>mit Text und Treffern</span><SearchInput bind:value={searchFilled} count={2} placeholder="Dateien suchen" /></label>
    <label class="grid gap-1"><span class={caption}>klein, 28 px</span><SearchInput size="sm" value="beleg" placeholder="Ordner suchen" /></label>
    <label class="grid gap-1"><span class={caption}>gesperrt</span><SearchInput value="atlas" disabled /></label>
    <label class="grid gap-1"><span class={caption}>groß, 44 px (Telefon), mit Text und Treffern</span><SearchInput size="lg" value="urlaub" count={12} placeholder="Dateien suchen" /></label>
  </div>
</Specimen>

<Specimen id="dateiregie/extension-tile">
  <div class="grid gap-4">
    <div class="grid grid-cols-5 gap-1.5">
      {#each ARTEN as art (art.art)}
        <ExtensionTile ending={art.endungen[0] ?? 'dat'} art={art.art} count={3} />
      {/each}
      {#each ARTEN as art (art.art)}
        <ExtensionTile ending={art.endungen[0] ?? 'dat'} art={art.art} count={3} pressed />
      {/each}
    </div>
    <div class="grid grid-cols-5 gap-1.5">
      <ExtensionTile ending="epub" count={7} pressed={tilePressed} onclick={() => (tilePressed = !tilePressed)} />
      <ExtensionTile ending="txt" count={0} missing pressed />
      <ExtensionTile ending="verlagsfassung" count={12} />
      <ExtensionTile ending="pdf" count={3} disabled />
      <ExtensionTile ending="epub" count={7} pressed disabled />
    </div>
    <p class={reason}>
      Reihe 1 und 2: alle Arten ungewählt und gewählt. Reihe 3: bedienbar ({tilePressed ? 'gewählt' : 'nicht gewählt'}), fehlt im Ordner, lange Endung gekürzt, gesperrt. Gesperrt: während des Umbenennens.
    </p>
  </div>
</Specimen>

<Specimen id="dateiregie/extension-tiles">
  <div class={cols2}>
    <div class="grid content-start gap-2">
      <span class={caption}>zugeklappt: zwei Zeilen, letzte Kachel "+n"</span>
      <ExtensionTiles {endings} bind:selected={tilesSelected} />
      <p class={reason}>Gewählt: {tilesSelected.length ? tilesSelected.map((e) => '.' + e).join(', ') : 'keine Endung'}</p>
    </div>
    <div class="grid content-start gap-2">
      <span class={caption}>offen: alle Endungen, letzte Kachel "Weniger"</span>
      <ExtensionTiles {endings} bind:selected={tilesOpenSelected} bind:open={tilesOpen} />
    </div>
    <div class="grid content-start gap-2">
      <span class={caption}>gewählte Endung, die im Ordner fehlt</span>
      <ExtensionTiles endings={endings.slice(0, 4)} selected={['epub', 'mobi']} />
    </div>
    <div class="grid content-start gap-2">
      <span class={caption}>leer und gesperrt</span>
      <ExtensionTiles endings={[]} />
      <ExtensionTiles endings={endings.slice(0, 3)} selected={['epub']} disabled />
      <p class={reason}>Gesperrt: die Leitstelle setzt gerade die Felder.</p>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/filter-fields">
  <div class="grid grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-3">
    <Panel title="Filter" icon="filter">
      {#snippet head()}
        <TemplatePicker {profiles} bind:profile={filterProfile} {templates} onapply={(v) => (applied = labelOf(allTemplates, v))} />
      {/snippet}
      <FilterFields {endings} bind:value={filter} onchange={(f) => (lastFilter = [f.endungen.length ? f.endungen.map((e) => '.' + e).join(', ') : 'alle Endungen', f.enthaelt.length ? 'mit ' + f.enthaelt.join(', ') : '', f.ohne.length ? 'ohne ' + f.ohne.join(', ') : '', f.beginnt ? 'beginnt mit ' + f.beginnt : ''].filter(Boolean).join(', '))}>
        {#snippet notice()}
          <div class="grid gap-2">
            <Alert icon="robot">
              Je Datei prüft das Modell: <strong>keine Entwürfe</strong>. 12 von 40 geprüft, 9 passen.
              {#snippet action()}<Button size="sm">Verwerfen</Button>{/snippet}
            </Alert>
          </div>
        {/snippet}
      </FilterFields>
    </Panel>
    <Panel title="Filter, gesperrt und ohne Treffer" icon="filter">
      <FilterFields endings={endings.slice(0, 4)} value={{ endungen: ['pdf'], enthaelt: ['rechnung'], ohne: [], beginnt: '' }} disabled>
        {#snippet notice()}
          <Alert tone="fehler">Kein Dateiname erfüllt alle Bedingungen zugleich. Endung .pdf und "rechnung" kommen nie zusammen vor.</Alert>
        {/snippet}
      </FilterFields>
      <p class={reason}>Gesperrt: die Leitstelle setzt gerade die Felder.</p>
    </Panel>
  </div>
  <p class="{reason} mt-3">Gemeldeter Filter: {lastFilter || 'noch keine Änderung'}{applied ? '. Eingesetzte Vorlage: ' + applied : ''}.</p>
</Specimen>

<Specimen id="dateiregie/template-picker">
  <div class="flex flex-wrap items-start gap-6">
    <div class="grid w-[40rem] gap-2">
      <span class={caption}>breite Tafel: Profil, Vorlagen und Lesezeichen in einer Reihe</span>
      <Panel title="Regel" icon="pen-ruler">
        {#snippet head()}
          <TemplatePicker {profiles} bind:profile={pickerProfile} {templates} onapply={(v) => (applied = labelOf(allTemplates, v))} />
        {/snippet}
        <p class={reason}>Profil {labelOf(profiles, pickerProfile)}{applied ? ', eingesetzt: ' + applied : ''}.</p>
      </Panel>
    </div>
    <div class="grid w-80 gap-2">
      <span class={caption}>Tafel unter 24rem: Profil in eigener Zeile</span>
      <Panel title="Filter" icon="filter">
        {#snippet head()}
          <TemplatePicker {profiles} bind:profile={pickerProfile} {templates} />
        {/snippet}
        <p class={reason}>Profil {labelOf(profiles, pickerProfile)}.</p>
      </Panel>
    </div>
    <div class="grid w-[40rem] gap-2">
      <span class={caption}>gesperrt: nichts gesetzt, noch keine Vorlagen</span>
      <Panel title="Filter" icon="filter">
        {#snippet head()}
          <TemplatePicker {profiles} templates={[]} canSave={false} />
        {/snippet}
        <p class={reason}>Lesezeichen und Vorlagen sind gesperrt, der Grund steht unter der Wahl.</p>
      </Panel>
    </div>
  </div>
</Specimen>

<Specimen id="dateiregie/instruction">
  <div class="grid grid-cols-2 gap-3">
    <Panel title="Anweisung an die Leitstelle" icon="wand-magic-sparkles">
      <Instruction
        bind:value={instruction}
        {running}
        onsubmit={() => {
          running = true;
          understoodText = '';
          setTimeout(() => {
            running = false;
            understoodText = 'Felder gesetzt. Je Datei prüft das Modell: keine Entwürfe.';
          }, 1600);
        }}
        oncancel={() => (running = false)}
      >
        {#snippet understood()}{#if understoodText}<Understood>{understoodText}</Understood>{/if}{/snippet}
      </Instruction>
    </Panel>
    <Panel title="Anweisung, ohne Text" icon="wand-magic-sparkles">
      <Instruction bind:value={instructionEmpty} />
    </Panel>
    <Panel title="Anweisung, Leitstelle nicht bereit" icon="wand-magic-sparkles">
      <Instruction value="alle Fotos nach Datum" ready={false} notReadyReason="Die Leitstelle ist nicht bereit: kein Modell geladen." />
    </Panel>
    <Panel title="Anweisung, läuft" icon="wand-magic-sparkles">
      <Instruction value="fortlaufend nummerieren wie Buch-001.epub" running />
    </Panel>
  </div>
</Specimen>

<Specimen id="dateiregie/rule">
  <div class="grid grid-cols-2 gap-3">
    <Panel title="Regel" icon="pen-ruler">
      {#snippet head()}<TemplatePicker {profiles} {templates} />{/snippet}
      <Rule bind:value={rule} />
    </Panel>
    <div class="grid content-start gap-3">
      <Panel title="Regel mit Fehler" icon="pen-ruler">
        <Rule bind:value={ruleBad} invalid>
          {#snippet error()}<Alert tone="fehler">Die Regel lässt sich so nicht anwenden: der neue Name darf keinen Schrägstrich enthalten.</Alert>{/snippet}
        </Rule>
      </Panel>
      <Panel title="Regel ruht" icon="pen-ruler">
        <Rule bind:value={ruleRest} resting>
          {#snippet notice()}
            <Alert icon="robot">
              Die Namen schlägt das Modell je Datei vor (12); die Regel ruht.
              {#snippet action()}<Button size="sm">Zur Regel</Button>{/snippet}
            </Alert>
          {/snippet}
        </Rule>
      </Panel>
    </div>
  </div>
  <p class="{reason} mt-3">
    Neuer Name <span class="dr-code">{rule.vorlage}</span>, Reihenfolge {({ name: 'Name', datum: 'Datum', groesse: 'Größe' })[rule.reihenfolge]}, Schreibweise
    {({ wie: 'wie sie ist', klein: 'klein', gross: 'GROSS', woerter: 'Wortanfänge' })[rule.schreibweise]}, Endung {labelOf(endingOptions, rule.endung)}.
  </p>
</Specimen>
