<script>
  // Muster der Gruppe Forms (Vorgabe B3 bis B8, B16, B23, B25, B28, C3 bis C10, C28, r44, h24, h25, h67, r07).
  // Wo ein Feld je Gerät anders aussieht, stehen die Fassungen Telefon, Tablet und Rechner nebeneinander.
  import {
    Form,
    Field,
    FieldMessage,
    Input,
    Textarea,
    PasswordInput,
    PasswordStrength,
    Select,
    OptionList,
    Checkbox,
    Switch,
    TriState,
    RadioGroup,
    Radio,
    ChoiceCard,
    Range,
    FileInput,
    PhotoAdd,
    InsetField,
    InputGroup,
    AmountField,
    OtpInput,
    DateInput,
    DatePanel,
    Calendar,
    Keypad,
    QuickDates,
    SearchInput,
    QuantityStepper,
    QuantityKind,
    CustomProperty,
    TonePicker,
    IconPicker,
    Button,
    ButtonGroup,
    Grid,
    EYEBROW,
    checkBarcode,
    checkAmount,
    checkLength,
    formatDate,
  } from '@designkatalog/kiste';
  import { DEVICES } from '@designkatalog/kiste/tokens';
  import Specimen from '../Specimen.svelte';

  const caption = 'text-ki-klein text-ki-tinte-leise';
  const token = 'font-ki-code text-ki-klein text-ki-tinte-leise';
  const panel = 'grid min-w-0 content-start gap-4 rounded-ki-2 border border-ki-papier-linie bg-ki-papier p-4';
  const today = new Date();

  // Werte
  const categories = [
    { value: 'milch', label: 'Milchprodukt', icon: 'cow', note: 'Lebensmittel, mit Haltbarkeit' },
    { value: 'lebensmittel', label: 'Lebensmittel', icon: 'utensils', note: 'mit Haltbarkeit, verbrauchbar' },
    { value: 'getraenk', label: 'Getränk', icon: 'bottle-water', note: 'Lebensmittel, mit Haltbarkeit' },
    { value: 'backzutat', label: 'Backzutat', icon: 'wheat-awn', note: 'Lebensmittel, lose nach Gewicht' },
    { value: 'haushalt', label: 'Haushaltsmittel', icon: 'spray-can-sparkles', note: 'verbrauchbar, mit Mindestbestand' },
    { value: 'medikament', label: 'Medikament', icon: 'pills', note: 'mit Haltbarkeit und Einnahmeplan' },
    { value: 'werkzeug', label: 'Werkzeug', icon: 'screwdriver-wrench', note: 'Einzelstück, verleihbar' },
    { value: 'buch', label: 'Buch', icon: 'book', note: 'Einzelstück', disabled: true },
  ];
  const places = [
    { value: 'kuehlschrank', label: 'Kühlschrank', icon: 'snowflake', note: 'Küche' },
    { value: 'vorrat', label: 'Vorratsschrank', icon: 'box-archive', note: 'Küche' },
    { value: 'spuele', label: 'Spülenschrank', icon: 'sink', note: 'Küche' },
    { value: 'keller', label: 'Kellerregal', icon: 'warehouse', note: 'Keller' },
  ];
  const units = [
    { value: 'tabs', label: 'Tabs' },
    { value: 'stueck', label: 'Stück' },
    { value: 'karton', label: 'Karton' },
    { value: 'ml', label: 'ml' },
    { value: 'g', label: 'g' },
    { value: 'kg', label: 'kg' },
  ];
  const labelOf = (list, v) => list.find((o) => o.value === v)?.label ?? 'nichts';

  // Feld und Eingaben
  let name = $state('Geschirrtabs');
  let description = $state('');
  let barcode = $state('201234500012');
  const barcodeCheck = $derived(checkBarcode(barcode));
  let serial = $state('SB-2024-118734');
  const serialCheck = $derived(checkLength(serial, 20));
  let amountText = $state('2,5');
  const amountCheck = $derived(checkAmount(amountText, 'Karton', true));

  // Auswahl
  let category = $state('haushalt');
  let place = $state();
  let multi = $state(['milch', 'lebensmittel']);
  let searched = $state('');
  let created = $state(/** @type {string[]} */ ([]));
  const categoriesWithNew = $derived([...categories, ...created.map((c) => ({ value: `neu-${c}`, label: c, icon: 'tag', note: 'neu angelegt' }))]);

  // Wahl
  let remind = $state(true);
  let sound = $state(false);
  let catalog = $state(true);
  let label = $state(false);
  let mixed = $state(true);
  let countable = $state('offen');
  let kind = $state('ding');
  const kinds = [
    { value: 'ding', label: 'Ein Ding', note: 'Etwas, das irgendwo liegt: Milch, Jacke, Bohrmaschine.' },
    { value: 'behaelter', label: 'Ein Behälter', note: 'Etwas, in dem anderes liegt: Schrank, Kiste, Regal.' },
  ];
  let createKind = $state('behaelter');
  const createKinds = [
    { value: 'raum', label: 'Raum', icon: 'door-open', note: 'Ein Zimmer oder Bereich der Wohnung.' },
    { value: 'behaelter', label: 'Behälter', icon: 'box-open', note: 'Etwas, in dem anderes liegt.' },
    { value: 'ding', label: 'Ding', icon: 'cube', note: 'Etwas, das irgendwo liegt.', disabled: true },
  ];
  let deleteWay = $state('ablage');
  const deleteWays = [
    { value: 'mit', label: 'Mit Inhalt löschen', note: '12 Einträge werden mitgelöscht.' },
    { value: 'ablage', label: 'Inhalt in die Ablage', note: 'Die 12 Einträge bleiben erhalten.' },
  ];

  // Regler, Dateien, Code
  let fill = $state(60);
  let remindDays = $state(7);
  let warm = $state(4);
  let files = $state([]);
  let addedPhotos = $state(0);
  let code = $state('');
  let codeDone = $state('');
  let password = $state('Kiste-Lager-2026');

  // Datum
  /** @type {Date | null} */
  let best = $state(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 7));
  /** @type {Date | null} */
  let picked = $state(null);
  /** @type {Date | null} */
  let calendarDay = $state(new Date(today.getFullYear(), today.getMonth(), today.getDate() - 2));
  /** @type {Date | null} */
  let quickDay = $state(null);
  /** @type {Date | null} */
  let panelDay = $state(null);
  let keys = $state('');

  // Suche, Mengen
  let search = $state('Milch');
  let lastSearch = $state('');
  let count = $state(2);
  let tabs = $state(30);
  let amount = $state('30');
  let unit = $state('tabs');
  let amountPhone = $state('2');
  let unitPhone = $state('karton');
  let qkind = $state('packung');
  let packName = $state('karton');
  let content = $state('30');
  let contentUnit = $state('tabs');
  let groupValue = $state('4,99');
  let prefix = $state('R2D5');

  // Eigenschaften, Erscheinungsbild
  let props = $state(/** @type {{ name: string, kind: string, value: string }[]} */ ([]));
  let tone = $state('messing');
  let icon = $state('snowflake');
  const icons = [
    { value: 'snowflake', label: 'Schneeflocke' },
    { value: 'box-archive', label: 'Archivkiste' },
    { value: 'cow', label: 'Kuh' },
    { value: 'spray-can-sparkles', label: 'Sprühdose' },
    { value: 'screwdriver-wrench', label: 'Werkzeug' },
    { value: 'book', label: 'Buch' },
    { value: 'shirt', label: 'Hemd' },
    { value: 'pills', label: 'Tabletten' },
    { value: 'bottle-water', label: 'Flasche' },
    { value: 'car', label: 'Auto' },
    { value: 'seedling', label: 'Pflanze' },
    { value: 'gift', label: 'Geschenk' },
  ];

  // Formular
  let formName = $state('Sahne');
  let formAmount = $state('2');
  let formUnit = $state('stueck');
  let formCat = $state('milch');
  let formNote = $state('');
  let submitted = $state('');
</script>

<!-- ---------- Formularaufbau ---------- -->
<Specimen id="kiste/form">
  <div class="grid gap-6">
    <div class={[panel, 'max-w-4xl']}>
        <span class={EYEBROW}>layout side (Rechner)</span>
        <Form layout="side" label="Neuer Eintrag" onsubmit={() => (submitted = `${formName}, ${formAmount} ${labelOf(units, formUnit)}`)}>
          <Field label="Name"><Input bind:value={formName} size="lg" /></Field>
          <Field label="Menge"><AmountField bind:amount={formAmount} bind:unit={formUnit} {units} /></Field>
          <Field label="Kategorie"><Select bind:value={formCat} options={categories} label="Kategorie" /></Field>
          <Field label="Beschreibung" help="Hilfe zur Beschreibung" hint="Wird bei der Suche mit durchsucht.">
            <Textarea bind:value={formNote} placeholder="Was man später wissen möchte" />
          </Field>
          {#snippet footer()}
            <ButtonGroup align="end">
              <Button variant="quiet">Abbrechen</Button>
              <Button>Speichern und nächstes</Button>
              <Button variant="primary" type="submit">Speichern</Button>
            </ButtonGroup>
          {/snippet}
        </Form>
        <p class={caption}>Gespeichert: {submitted || 'noch nichts'}</p>
    </div>
    <Grid cols={{ base: 1, '@4xl': 2 }} gap={6}>
        <div data-oberflaeche="handy" class={[panel, 'max-w-[24.5rem]']}>
          <span class={EYEBROW}>layout stacked (Telefon)</span>
          <Form layout="stacked" label="Anmelden">
            <Field label="Name"><Input value="Sahne" size="lg" /></Field>
            <Field label="Haltbar bis"><DateInput value={best} {today} label="Haltbar bis" /></Field>
            {#snippet footer()}
              <ButtonGroup layout="split">
                <Button>Speichern und nächstes</Button>
                <Button variant="primary">Speichern</Button>
              </ButtonGroup>
            {/snippet}
          </Form>
        </div>
        <div class={panel}>
          <span class={EYEBROW}>layout inline (Filterzeile)</span>
          <Form layout="inline" label="Filter">
            <Field label="Suche"><SearchInput value="Tabs" label="Im Lager suchen" /></Field>
            <Field label="Ort"><Select options={places} placeholder="Alle Orte" label="Ort" /></Field>
            <Field label="Ab"><DateInput {today} label="Ab" /></Field>
          </Form>
        </div>
    </Grid>
    <div class="grid max-w-md gap-2">
      <span class={EYEBROW}>side in einem schmalen Container (unter 520 px)</span>
      <div class={panel}>
        <Form layout="side" label="Schmal">
          <Field label="Name"><Input value="Geschirrtabs" /></Field>
          <Field label="Strichcode" error="Eine Ziffer fehlt: 13 Stellen werden gebraucht."><Input value="201234500012" inputmode="numeric" /></Field>
        </Form>
      </div>
    </div>
  </div>
</Specimen>

<!-- ---------- Feld ---------- -->
<Specimen id="kiste/field">
  <Grid cols={{ base: 1, '@4xl': 3 }} gap={4}>
    {#each DEVICES as device (device.id)}
      <div data-oberflaeche={device.surface} class={panel}>
        <span class={EYEBROW}>{device.name}</span>
        <Field label="Name"><Input bind:value={name} size="lg" /></Field>
        <Field label="Beschreibung" help="Hilfe zur Beschreibung" hint="Wird bei der Suche mit durchsucht.">
          <Textarea bind:value={description} placeholder="Was man später wissen möchte" />
        </Field>
        <Field label="Haltbar bis" meaning="Samstag, 10. Oktober 2026, in 7 Tagen"><Input value="10.10.2026" /></Field>
        <Field label="Strichcode" error={barcodeCheck?.ok === false ? barcodeCheck.error : undefined} meaning={barcodeCheck?.ok ? barcodeCheck.meaning : undefined}>
          <Input bind:value={barcode} inputmode="numeric" mono />
        </Field>
        <Field label="Etikett" disabled reason="Erst einen Drucker verbinden"><Input value="T9B5" mono /></Field>
      </div>
    {/each}
  </Grid>
</Specimen>

<Specimen id="kiste/field-message">
  <div class="grid gap-6">
    <div class="grid gap-2">
      <FieldMessage tone="hint" text="Wird bei der Suche mit durchsucht." />
      <FieldMessage tone="meaning" text="Samstag, 10. Oktober 2026, in 7 Tagen" />
      <FieldMessage tone="error" text="Eine Ziffer fehlt: 13 Stellen werden gebraucht." />
      <FieldMessage tone="count" text="14 von 20 Zeichen" />
    </div>
    <div class={[panel, 'max-w-3xl']}>
      <span class={EYEBROW}>Prüfungen, kein Feld ist Pflicht</span>
      <Form layout="side" label="Prüfungen">
        <Field label="Strichcode" meaning={barcodeCheck?.ok ? barcodeCheck.meaning : undefined} error={barcodeCheck?.ok === false ? barcodeCheck.error : undefined}>
          <Input bind:value={barcode} inputmode="numeric" mono />
        </Field>
        <Field label="Menge" meaning={amountCheck?.ok ? amountCheck.meaning : undefined} error={amountCheck?.ok === false ? amountCheck.error : undefined}>
          <InputGroup bind:value={amountText} after="Karton" align="end" inputmode="decimal" />
        </Field>
        <Field label="Seriennummer" meaning={serialCheck?.ok ? serialCheck.meaning : undefined} error={serialCheck?.ok === false ? serialCheck.error : undefined}>
          <Input bind:value={serial} mono />
        </Field>
        <Field label="Haltbar bis"><DateInput value={null} {today} label="Haltbar bis" /></Field>
      </Form>
      <p class={caption}>Strichcode 13 Stellen mit Prüfziffer (2012345000124 ist gültig), Zahl mit Komma je Einheit ganz oder geteilt, Länge höchstens 20, Datum nachsichtig: 101026 oder 32.13.2026.</p>
    </div>
  </div>
</Specimen>

<!-- ---------- Eingaben ---------- -->
<Specimen id="kiste/text-input">
  <div class="grid gap-6">
    <Grid cols={{ base: 1, '@4xl': 3 }} gap={4}>
      {#each DEVICES as device (device.id)}
        <div data-oberflaeche={device.surface} class={panel}>
          <span class={EYEBROW}>{device.name}</span>
          <Input placeholder="Platzhalter" aria-label="Leer" />
          <Input value="Geschirrtabs" aria-label="Wert" />
          <Input value="Geschirrtabs" size="lg" aria-label="Groß" />
          <Input value="30" align="end" narrow aria-label="Zahl" />
        </div>
      {/each}
    </Grid>
    <div class="grid max-w-xl gap-3">
      <div class="grid gap-1"><code class={token}>mono</code><Input value="SB-2024-118734" mono aria-label="Code" /></div>
      <div class="grid gap-1"><code class={token}>invalid</code><Input value="201234500012" invalid aria-label="Fehler" /></div>
      <div class="grid gap-1"><code class={token}>readonly</code><Input value="T9B5 (vergeben am 12.09.2026)" readonly aria-label="Nur lesen" /></div>
      <div class="grid gap-1"><code class={token}>plain (Klartext)</code><Input value="Wohnung, Küche, Spülenschrank" plain readonly aria-label="Klartext" /></div>
      <div class="grid gap-1"><code class={token}>disabled</code><Input value="Gesperrt" disabled aria-label="Gesperrt" /></div>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/password-input">
  <div class="grid max-w-md gap-4">
    <Field label="Kennwort"><PasswordInput bind:value={password} autocomplete="new-password" /></Field>
    <Field label="Kennwort gesperrt" disabled reason="Anmeldung über das Hausnetz"><PasswordInput value="geheim" /></Field>
  </div>
</Specimen>

<Specimen id="kiste/password-strength">
  <div class="grid gap-6">
    <div class="grid max-w-md gap-2">
      <Field label="Neues Kennwort"><PasswordInput bind:value={password} autocomplete="new-password" /></Field>
      <PasswordStrength value={password} />
    </div>
    <Grid cols={{ base: 1, '@3xl': 4 }} gap={4}>
      <div class={panel}><PasswordStrength value="hallo123" /></div>
      <div class={panel}><PasswordStrength value="Lager2026" /></div>
      <div class={panel}><PasswordStrength value="Kiste-Lager-26" /></div>
      <div class={panel}><PasswordStrength value="Regal-Keller-Spule-42" /></div>
    </Grid>
  </div>
</Specimen>

<Specimen id="kiste/textarea">
  <Grid cols={{ base: 1, '@4xl': 3 }} gap={4}>
    {#each DEVICES as device (device.id)}
      <div data-oberflaeche={device.surface} class={panel}>
        <span class={EYEBROW}>{device.name}</span>
        <Field label="Beschreibung" hint={device.surface === 'handy' ? 'Fest, 96 hoch' : 'Senkrecht ziehbar'}>
          <Textarea placeholder="Was man später wissen möchte" />
        </Field>
        <Field label="Lagerung" error="210 Zeichen sind 10 zu viel: höchstens 200."><Textarea value="Trocken und verschlossen lagern." /></Field>
        <Field label="Notiz" disabled reason="Nur im Bearbeiten"><Textarea value="Gesperrt" /></Field>
      </div>
    {/each}
  </Grid>
</Specimen>

<!-- ---------- Auswahl ---------- -->
<Specimen id="kiste/select">
  <div class="grid gap-6">
    <Grid cols={{ base: 1, '@4xl': 3 }} gap={4}>
      {#each DEVICES as device (device.id)}
        <div data-oberflaeche={device.surface} class={panel}>
          <span class={EYEBROW}>{device.name}</span>
          <Field label="Kategorie"><Select bind:value={category} options={categories} label="Kategorie" /></Field>
          <Field label="Ort"><Select bind:value={place} options={places} label="Ort" placeholder="Ort wählen" /></Field>
          <Field label="Kategorien" hint="Mehrere möglich">
            <Select bind:value={multi} options={categories} multiple label="Kategorien" hint="Mehrere möglich" applyLabel={(n) => (n === 1 ? '1 Kategorie übernehmen' : `${n} Kategorien übernehmen`)} />
          </Field>
          <Field label="Strichcode-Art" error="Erst eine Art wählen."><Select options={units} label="Art" placeholder="Art wählen" /></Field>
          <Field label="Packung"><Select options={units} label="Packung" disabled reason="Nur bei Mengenart Packung" placeholder="Karton" /></Field>
        </div>
      {/each}
    </Grid>
    <p class={caption}>Gewählt: {labelOf(categories, category)} · Ort: {labelOf(places, place)} · Kategorien: {multi.map((v) => labelOf(categories, v)).join(', ') || 'keine'}. Am Telefon öffnet die Auswahl ein Wahl-Blatt von unten, am Rechner und Tablet eine Liste am Feld.</p>
    <div class="grid gap-2">
      <span class={EYEBROW}>Offen: Liste (Rechner) und Wahl-Blatt (Telefon)</span>
      <Grid cols={{ base: 1, '@4xl': 2 }} gap={6}>
        <div data-oberflaeche="rechner" class={[panel, 'max-w-md']}>
          <Select value="haushalt" options={categories} label="Kategorie" open inline presentation="list" />
        </div>
        <div data-oberflaeche="handy" class={[panel, 'relative h-[46rem] max-w-[24.5rem] overflow-hidden']}>
          <Select value={['milch', 'lebensmittel']} options={categories} label="Kategorien" title="Kategorien" hint="Mehrere möglich" multiple search searchLabel="Kategorie suchen" oncreate={() => {}} createLabel="Neue Kategorie anlegen" open inline presentation="sheet" applyLabel={(n) => `${n} Kategorien übernehmen`} />
        </div>
      </Grid>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/combobox">
  <div class="grid gap-6">
    <Grid cols={{ base: 1, '@4xl': 2 }} gap={6}>
      <div data-oberflaeche="rechner" class={panel}>
        <span class={EYEBROW}>Rechner</span>
        <Field label="Kategorie">
          <Select bind:value={searched} options={categoriesWithNew} label="Kategorie" search searchLabel="Kategorie suchen" placeholder="Kategorie wählen" oncreate={(t) => t && (created = [...created, t])} createLabel="Neue Kategorie anlegen" />
        </Field>
        <div class="min-h-72">
          <Select value="milch" options={categories} label="Kategorie offen" search searchLabel="Kategorie suchen" oncreate={() => {}} createLabel="Neue Kategorie anlegen" open inline presentation="list" />
        </div>
      </div>
      <div data-oberflaeche="handy" class={[panel, 'max-w-[24.5rem]']}>
        <span class={EYEBROW}>Telefon</span>
        <Field label="Kategorie">
          <Select bind:value={searched} options={categoriesWithNew} label="Kategorie" title="Kategorie" search searchLabel="Kategorie suchen" placeholder="Kategorie wählen" oncreate={(t) => t && (created = [...created, t])} createLabel="Neue Kategorie anlegen" />
        </Field>
      </div>
    </Grid>
    <p class={caption}>Gewählt: {labelOf(categoriesWithNew, searched)} · Tippen filtert, Eingabe übernimmt, ein neuer Name wird mit "anlegen" zum Wert.</p>
  </div>
</Specimen>

<Specimen id="kiste/option-list">
  <Grid cols={{ base: 1, '@4xl': 2 }} gap={6}>
    <div data-oberflaeche="rechner" class="grid content-start gap-2">
      <span class={EYEBROW}>compact (Rechner)</span>
      <div class="max-w-sm rounded-ki-2 border border-ki-papier-linie bg-ki-papier p-1 shadow-ki-karte">
        <OptionList label="Kategorie" options={categories.slice(4)} selected={['haushalt']} active={1} />
      </div>
    </div>
    <div data-oberflaeche="handy" class="grid content-start gap-2">
      <span class={EYEBROW}>rows (Telefon, Wahl-Blatt)</span>
      <div class="max-w-[24.5rem] rounded-ki-2 border border-ki-papier-linie bg-ki-papier px-2">
        <OptionList label="Kategorien" look="rows" multiple options={categories.slice(0, 4)} selected={['milch', 'lebensmittel']} active={2} />
      </div>
    </div>
  </Grid>
</Specimen>

<!-- ---------- Kästchen, Schalter, Wahl ---------- -->
<Specimen id="kiste/checkbox">
  <Grid cols={{ base: 1, '@4xl': 3 }} gap={4}>
    {#each DEVICES as device (device.id)}
      <div data-oberflaeche={device.surface} class={[panel, 'gap-1']}>
        <span class={EYEBROW}>{device.name}</span>
        <Checkbox bind:checked={catalog} label="Als Produkt in den Katalog aufnehmen" note="Dann erkennt der Scanner die Packung wieder." />
        <Checkbox bind:checked={label} label="Etikett mit Code vergeben" />
        <Checkbox bind:indeterminate={mixed} label="Alle 12 Einträge" note={mixed ? 'Einige gewählt' : undefined} />
        <Checkbox checked disabled reason="Nur mit Strichcode" label="Packung wiedererkennen" />
        <span class="flex items-center gap-2 text-ki-klein text-ki-tinte-leise"><Checkbox bind:checked={label} label="Etikett vergeben" hideLabel />hideLabel (Zeile einer Tabelle)</span>
      </div>
    {/each}
  </Grid>
</Specimen>

<Specimen id="kiste/switch">
  <div class="grid gap-4">
    <Grid cols={{ base: 1, '@4xl': 3 }} gap={4}>
      {#each DEVICES as device (device.id)}
        <div data-oberflaeche={device.surface} class={[panel, 'gap-1']}>
          <span class={EYEBROW}>{device.name}</span>
          <Switch bind:checked={remind} label="An Haltbarkeit erinnern" note="7 Tage vor Ablauf" />
          <Switch bind:checked={sound} label="Ton beim Scannen" />
          <Switch checked disabled reason="Vom Haushalt vorgegeben" label="Verlauf aufzeichnen" />
        </div>
      {/each}
    </Grid>
    <p class={caption}>Erinnern: {remind ? 'an' : 'aus'} · Ton: {sound ? 'an' : 'aus'}. Der Schalter wirkt sofort, das Kästchen erst mit dem Speichern.</p>
  </div>
</Specimen>

<Specimen id="kiste/tristate">
  <div class="grid gap-3">
    <TriState bind:value={countable} label="Zählbar" inherited={{ on: true, from: 'Lebensmittel' }} />
    <TriState value="aus" label="Haltbarkeit" inherited={{ on: true, from: 'Milchprodukt' }} />
    <p class={caption}>Gewählt: {countable === 'offen' ? 'nicht gesetzt' : countable}</p>
  </div>
</Specimen>

<Specimen id="kiste/radio">
  <div class="grid gap-3">
    <div class="grid justify-items-start">
      <Radio name="muster-radio" value="a" checked label="Ganze Packung" note="Alle 30 Tabs auf einmal" />
      <Radio name="muster-radio" value="b" label="Inhalt" />
      <Radio name="muster-radio" value="c" label="Gesperrt" disabled />
    </div>
    <p class={caption}>Einzelne Optionsfelder; als Gruppe mit Pfeiltasten über RadioGroup.</p>
  </div>
</Specimen>

<Specimen id="kiste/radio-group">
  <Grid cols={{ base: 1, '@4xl': 2 }} gap={6}>
    <div class={panel}>
      <code class={token}>look="plain"</code>
      <RadioGroup label="Was ist das" bind:value={kind} options={kinds} />
      <RadioGroup label="Sortieren" orientation="horizontal" value="name" options={[{ value: 'name', label: 'Name' }, { value: 'menge', label: 'Menge' }, { value: 'datum', label: 'Datum' }]} />
      <p class={caption}>Gewählt: {labelOf(kinds, kind)}</p>
    </div>
    <div class={panel}>
      <code class={token}>look="cards"</code>
      <RadioGroup label="Löschen" look="cards" bind:value={deleteWay} options={deleteWays} />
      <p class={caption}>Gewählt: {labelOf(deleteWays, deleteWay)}</p>
    </div>
  </Grid>
</Specimen>

<Specimen id="kiste/choice-card">
  <div class="grid gap-6">
    <Grid cols={{ base: 1, '@4xl': 2 }} gap={6}>
      <div data-oberflaeche="handy" class={[panel, 'max-w-[24.5rem]']}>
        <span class={EYEBROW}>Telefon</span>
        <RadioGroup label="Was ist das" look="cards" bind:value={kind} options={kinds} />
      </div>
      <div data-oberflaeche="rechner" class={panel}>
        <span class={EYEBROW}>Rechner, drei nebeneinander</span>
        <RadioGroup label="Was legst du an" look="cards" columns={3} bind:value={createKind} options={createKinds} />
      </div>
    </Grid>
    <div class="flex max-w-md">
      <ChoiceCard name="einzeln" value="x" label="Einzelne Wahlkarte" note="Als Baustein in eigener Anordnung." />
    </div>
    <p class={caption}>Gewählt: {labelOf(kinds, kind)} · {labelOf(createKinds, createKind)} · Ding gesperrt.</p>
  </div>
</Specimen>

<!-- ---------- Regler, Dateien ---------- -->
<Specimen id="kiste/range">
  <Grid cols={{ base: 1, '@4xl': 3 }} gap={4}>
    {#each DEVICES as device (device.id)}
      <div data-oberflaeche={device.surface} class={panel}>
        <span class={EYEBROW}>{device.name}</span>
        <Field label="Füllstand"><Range bind:value={fill} unit="%" step={5} /></Field>
        <Field label="Erinnern vor Ablauf"><Range bind:value={remindDays} min={1} max={30} unit="Tage" /></Field>
        <Field label="Lagertemperatur"><Range bind:value={warm} min={-18} max={8} unit="°C" marks={[{ value: -18, label: 'Gefrier' }, { value: 4, label: 'Kühl' }, { value: 8, label: '' }]} /></Field>
        <Field label="Gesperrt" disabled reason="Nur mit Waage"><Range value={40} unit="g" /></Field>
      </div>
    {/each}
  </Grid>
  <div data-oberflaeche="rechner" class="mt-4 grid max-w-[28rem] gap-1 rounded-ki-2 bg-ki-tinte px-4 py-3 text-ki-auf-tinte">
    <span class="ki-etikett text-ki-auf-tinte">Auf Tinte (onInk): Lautstärke</span>
    <Range bind:value={fill} unit="%" step={5} onInk label="Lautstärke" />
  </div>
</Specimen>

<Specimen id="kiste/file-input">
  <div class="grid max-w-xl gap-4">
    <Field label="Beleg"><FileInput bind:files /></Field>
    <Field label="Anleitungen"><FileInput multiple accept=".pdf" /></Field>
    <Field label="Foto" hint="Öffnet am Telefon gleich die Kamera."><FileInput photo /></Field>
    <Field label="Datei" error="Die Datei ist größer als 20 MB."><FileInput /></Field>
    <Field label="Gesperrt" disabled reason="Speicher voll"><FileInput /></Field>
    <p class={caption}>Gewählt: {files.length ? files.map((f) => f.name).join(', ') : 'nichts'}</p>
  </div>
</Specimen>

<Specimen id="kiste/photo-add">
  <div class="grid gap-3">
    <div class="flex flex-wrap items-start gap-3">
      <PhotoAdd class="w-40" onadd={(f) => (addedPhotos += f.length)} />
      <PhotoAdd class="w-56" ratio="photo" label="Foto aufnehmen" onadd={(f) => (addedPhotos += f.length)} />
      <PhotoAdd class="w-40" disabled reason="Höchstens 12 Fotos" />
    </div>
    <p class={caption}>Hinzugefügt: {addedPhotos} Fotos · Form wie ein Bild der Bildwahl, quadratisch am Telefon, 4:3 am Rechner.</p>
  </div>
</Specimen>

<Specimen id="kiste/floating-label">
  <div class="grid max-w-md gap-4">
    <InsetField label="Name" value="Geschirrtabs" />
    <InsetField label="Seriennummer" placeholder="etwa SB-2024-118734" hint="Steht auf dem Typenschild." />
    <InsetField label="Strichcode" value="201234500012" error="Eine Ziffer fehlt: 13 Stellen werden gebraucht." />
    <InsetField label="Gesperrt" value="T9B5" disabled />
    <p class={caption}>Die Beschriftung schwebt nicht, sie steht fest oben im Rahmen.</p>
  </div>
</Specimen>

<Specimen id="kiste/input-group">
  <Grid cols={{ base: 1, '@4xl': 3 }} gap={4}>
    {#each DEVICES as device (device.id)}
      <div data-oberflaeche={device.surface} class={panel}>
        <span class={EYEBROW}>{device.name}</span>
        <Field label="Preis"><InputGroup bind:value={groupValue} after="€" align="end" inputmode="decimal" /></Field>
        <Field label="Etikett"><InputGroup bind:value={prefix} before="KISTE-" class="font-ki-code" /></Field>
        <Field label="Code">
          <InputGroup value="R2D5" before="#">
            {#snippet action()}<Button variant="quiet" size="sm">Prüfen</Button>{/snippet}
          </InputGroup>
        </Field>
        <Field label="Gewicht" error="Zahl mit Komma tippen, etwa 2,5."><InputGroup value="2.5" after="kg" align="end" /></Field>
      </div>
    {/each}
  </Grid>
</Specimen>

<Specimen id="kiste/amount-field">
  <div class="grid gap-4">
    <Grid cols={{ base: 1, '@4xl': 3 }} gap={4}>
      {#each DEVICES as device (device.id)}
        <div data-oberflaeche={device.surface} class={panel}>
          <span class={EYEBROW}>{device.name}</span>
          <Field label="Inhalt je Karton"><AmountField bind:amount bind:unit {units} /></Field>
          <Field label="Menge" error="Karton gibt es nur ganz: bitte 2 oder 3."><AmountField amount="2,5" unit="karton" {units} /></Field>
        </div>
      {/each}
    </Grid>
    <p class={caption}>Gewählt: {amount} {labelOf(units, unit)}</p>
  </div>
</Specimen>

<Specimen id="kiste/quantity-stepper">
  <div class="grid gap-4">
    <Grid cols={{ base: 1, '@4xl': 3 }} gap={4}>
      {#each DEVICES as device (device.id)}
        <div data-oberflaeche={device.surface} class={panel}>
          <span class={EYEBROW}>{device.name}</span>
          <QuantityStepper bind:value={count} min={1} max={9} unit="Karton" label="Kartons" />
          <QuantityStepper bind:value={tabs} min={0} max={90} step={5} unit="Tabs" label="Tabs" />
          <QuantityStepper value={3} disabled label="Gesperrt" />
        </div>
      {/each}
    </Grid>
    <p class={caption}>Kartons: {count} · Tabs: {tabs}. An den Grenzen ist der Knopf gesperrt und der Grund steht darunter.</p>
  </div>
</Specimen>

<Specimen id="kiste/quantity-kind">
  <div class={[panel, 'max-w-3xl']}>
    <Form layout="side" label="Menge und Einheit">
      <Field label="Mengenart" group>
        <QuantityKind bind:value={qkind} label="Mengenart" />
      </Field>
      {#if qkind === 'packung'}
        <Field label="Packung heißt"><Select bind:value={packName} options={[{ value: 'karton', label: 'Karton' }, { value: 'becher', label: 'Becher' }, { value: 'flasche', label: 'Flasche' }]} label="Packung heißt" /></Field>
        <Field label="Inhalt je Packung"><AmountField bind:amount={content} bind:unit={contentUnit} {units} /></Field>
      {:else if qkind === 'lose'}
        <Field label="Gemessen in"><Select value="g" options={units.slice(3)} label="Gemessen in" /></Field>
      {:else}
        <Field label="Mindestens" group><QuantityStepper value={1} min={0} unit="Stück" label="Mindestens" /></Field>
      {/if}
    </Form>
    <p class={caption}>Gewählt: {qkind === 'stueck' ? 'Stück' : qkind === 'packung' ? 'Packung' : 'Lose Menge'}</p>
  </div>
</Specimen>

<!-- ---------- Code und Datum ---------- -->
<Specimen id="kiste/otp-input">
  <Grid cols={{ base: 1, '@4xl': 2, '@7xl': 3 }} gap={4}>
    {#each DEVICES as device (device.id)}
      <div data-oberflaeche={device.surface} class={panel}>
        <span class={EYEBROW}>{device.name}</span>
        <Field label="Code aus der Nachricht" hint="Sechs Ziffern, gültig 10 Minuten" group><OtpInput bind:value={code} oncomplete={(c) => (codeDone = c)} /></Field>
        <Field label="Code" error="Der Code stimmt nicht. Noch 2 Versuche." group><OtpInput value="481516" /></Field>
        <Field label="Gesperrt" disabled reason="Zu viele Versuche, in 5 Minuten wieder" group><OtpInput value="12" /></Field>
      </div>
    {/each}
  </Grid>
  <p class="mt-3 text-ki-klein text-ki-tinte-leise">Eingegeben: {codeDone || 'noch nicht vollständig'} · Quadrate fest: Telefon 48, Rechner 44.</p>
</Specimen>

<Specimen id="kiste/date-input">
  <div class="grid gap-6">
    <Grid cols={{ base: 1, '@4xl': 3 }} gap={4}>
      {#each DEVICES as device (device.id)}
        <div data-oberflaeche={device.surface} class={panel}>
          <span class={EYEBROW}>{device.name}</span>
          <Field label="Haltbar bis"><DateInput bind:value={best} {today} label="Haltbar bis" quick /></Field>
          <Field label="Gekauft am"><DateInput bind:value={picked} {today} label="Gekauft am" /></Field>
          <Field label="Gesperrt" disabled reason="Kein Lebensmittel"><DateInput {today} label="Gesperrt" /></Field>
        </div>
      {/each}
    </Grid>
    <p class={caption}>Haltbar bis: {best ? formatDate(best) : 'kein Datum'} · Gekauft am: {picked ? formatDate(picked) : 'kein Datum'}</p>
    <Grid cols={{ base: 1, '@4xl': 2 }} gap={6}>
      <div data-oberflaeche="rechner" class="grid min-h-96 content-start gap-2">
        <span class={EYEBROW}>Kalender offen (Rechner)</span>
        <DateInput value={best} {today} label="Haltbar bis" open inline presentation="field" />
      </div>
      <div data-oberflaeche="handy" class={[panel, 'relative h-[46rem] max-w-[24.5rem] overflow-hidden']}>
        <span class={EYEBROW}>Datums-Blatt offen (Telefon)</span>
        <DateInput value={best} {today} label="Haltbar bis" open inline presentation="sheet" />
      </div>
    </Grid>
  </div>
</Specimen>

<Specimen id="kiste/date-panel">
  <div data-oberflaeche="handy" class="grid max-w-[24.5rem] gap-2 rounded-ki-2 border border-ki-papier-linie bg-ki-papier p-4">
    <DatePanel bind:value={panelDay} {today} label="Haltbar bis" />
    <p class={caption}>Gelesen: {panelDay ? formatDate(panelDay) : 'noch kein Datum'}</p>
  </div>
</Specimen>

<Specimen id="kiste/calendar">
  <div class="grid gap-3">
    <Grid cols={{ base: 1, '@4xl': 3 }} gap={4}>
      {#each DEVICES as device (device.id)}
        <div data-oberflaeche={device.surface} class={panel}>
          <span class={EYEBROW}>{device.name}</span>
          <div class="w-ki-kalender max-w-full rounded-ki-2 border border-ki-papier-linie bg-ki-papier p-3 shadow-ki-karte">
            <Calendar bind:value={calendarDay} {today} min={new Date(today.getFullYear(), today.getMonth(), today.getDate() - 5)} />
          </div>
        </div>
      {/each}
    </Grid>
    <p class={caption}>Gewählt: {calendarDay ? formatDate(calendarDay) : 'nichts'} · Tage vor fünf Tagen sind gesperrt, heute in Messingschrift mit Punkt.</p>
  </div>
</Specimen>

<Specimen id="kiste/keypad">
  <div data-oberflaeche="handy" class="grid max-w-[24.5rem] gap-3">
    <Input value={keys} readonly aria-label="Getippt" class="text-ki-titel-2" />
    <Keypad onkey={(k) => (keys = k === 'loeschen' ? keys.slice(0, -1) : (keys + k).slice(0, 10))} />
  </div>
</Specimen>

<Specimen id="kiste/quick-dates">
  <div class="grid gap-3">
    <QuickDates bind:value={quickDay} {today} />
    <QuickDates {today} spans={[{ label: 'morgen', amount: 1, unit: 'tag' }, { label: 'in 3 Tagen', amount: 3, unit: 'tag' }, { label: 'in 2 Wochen', amount: 2, unit: 'woche' }, { label: 'in 6 Monaten', amount: 6, unit: 'monat' }]} />
    <p class={caption}>Gesetzt: {quickDay ? formatDate(quickDay) : 'nichts'}</p>
  </div>
</Specimen>

<!-- ---------- Suche ---------- -->
<Specimen id="kiste/search-input">
  <div class="grid gap-3">
    <Grid cols={{ base: 1, '@4xl': 3 }} gap={4}>
      {#each DEVICES as device (device.id)}
        <div data-oberflaeche={device.surface} class={panel}>
          <span class={EYEBROW}>{device.name}</span>
          <SearchInput bind:value={search} label="Im Lager suchen" onsearch={(v) => (lastSearch = v)} />
          <SearchInput label="Im Lager suchen" />
          <SearchInput label="Suche gesperrt" disabled />
        </div>
      {/each}
    </Grid>
    <p class={caption}>Gesucht: {lastSearch || 'noch nichts'} · Esc leert, Eingabe sucht.</p>
  </div>
</Specimen>

<!-- ---------- Eigenschaft, Erscheinungsbild ---------- -->
<Specimen id="kiste/custom-property">
  <Grid cols={{ base: 1, '@4xl': 2 }} gap={6}>
    <div data-oberflaeche="handy" class={[panel, 'max-w-[24.5rem]']}>
      <span class={EYEBROW}>Eigenschaft hinzufügen (Telefon)</span>
      <CustomProperty {today} onadd={(p) => (props = [...props, p])} />
    </div>
    <div class={panel}>
      <span class={EYEBROW}>Rechner</span>
      <CustomProperty {today} onadd={(p) => (props = [...props, p])} />
      <p class={caption}>Angelegt: {props.length ? props.map((p) => `${p.name} = ${p.value || 'leer'}`).join(' · ') : 'noch keine'}</p>
    </div>
  </Grid>
</Specimen>

<Specimen id="kiste/tone-picker">
  <Grid cols={{ base: 1, '@4xl': 2 }} gap={6}>
    <div data-oberflaeche="handy" class={[panel, 'max-w-[24.5rem]']}>
      <span class={EYEBROW}>Telefon</span>
      <TonePicker bind:value={tone} />
    </div>
    <div data-oberflaeche="rechner" class={panel}>
      <span class={EYEBROW}>Rechner</span>
      <TonePicker bind:value={tone} />
    </div>
  </Grid>
</Specimen>

<Specimen id="kiste/icon-picker">
  <Grid cols={{ base: 1, '@4xl': 2 }} gap={6}>
    <div data-oberflaeche="handy" class={[panel, 'max-w-[24.5rem]']}>
      <span class={EYEBROW}>Telefon</span>
      <IconPicker bind:value={icon} {icons} />
    </div>
    <div data-oberflaeche="rechner" class={panel}>
      <span class={EYEBROW}>Rechner</span>
      <IconPicker bind:value={icon} {icons} />
    </div>
  </Grid>
</Specimen>
