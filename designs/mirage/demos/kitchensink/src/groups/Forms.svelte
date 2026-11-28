<script>
  import {
    Field,
    FieldMessage,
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
    FileInput,
    FloatingLabel,
    InputGroup,
    OtpInput,
    DateInput,
    SearchInput,
    FormCard,
    FormGrid,
    FormSection,
    FormSummary,
    Button,
  } from '@designkatalog/mirage';
  import Specimen from '../Specimen.svelte';

  const areas = [
    { value: 'design', label: 'Gestaltung' },
    { value: 'dev', label: 'Entwicklung', hint: 'Team A' },
    { value: 'ops', label: 'Betrieb' },
    { value: 'sales', label: 'Vertrieb' },
    { value: 'admin', label: 'Verwaltung' },
    { value: 'support', label: 'Kundendienst' },
    { value: 'archive', label: 'Archiv', disabled: true },
  ];

  const note = 'text-xs text-gray-500 dark:text-zinc-400';

  // Datumsgrenzen in Ortszeit (heute bis in 30 Tagen)
  const isoLocal = (/** @type {Date} */ d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const today = new Date();
  const minDay = isoLocal(today);
  const maxDay = isoLocal(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 30));

  // Eingabefeld
  let name = $state('');
  let checking = $state(false);
  // Kennwort
  let password = $state('');
  let strengthDemo = $state('Sommer2026');
  // Textbereich
  let message = $state('');
  // Auswahl
  let area = $state('');
  let version = $state('v2');
  let comboValue = $state('');
  // Haken, Optionen, Schalter
  let terms = $state(false);
  let news = $state(true);
  let partial = $state(true);
  let plan = $state('basic');
  let delivery = $state('standard');
  let contact = $state('mail');
  let notify = $state(true);
  let dark = $state(false);
  // Regler
  let volume = $state(40);
  let budget = $state(1200);
  // Dateien
  /** @type {File[]} */
  let files = $state([]);
  // Weitere
  let floatMail = $state('');
  let site = $state('');
  let copied = $state(false);
  let code = $state('');
  let codeState = $state('');
  let date = $state('');
  let query = $state('');
  let searching = $state(false);

  function copyLink() {
    copied = true;
    setTimeout(() => (copied = false), 1600);
  }

  /** @param {string} value */
  function checkCode(value) {
    codeState = value === '123456' ? 'ok' : 'bad';
  }

  /** @param {string} value */
  function runSearch(value) {
    if (!value) return;
    searching = true;
    setTimeout(() => (searching = false), 1200);
  }

  // Formular mit Prüfung
  let form = $state({ first: '', last: '', email: '', topic: '', text: '', consent: false });
  let submitted = $state(false);
  let sent = $state(false);
  let sending = $state(false);
  const errors = $derived.by(() => {
    /** @type {{ id: string, field: string, message: string }[]} */
    const list = [];
    if (!form.first.trim()) list.push({ id: 'demo-first', field: 'first', message: 'Bitte einen Vornamen eintragen' });
    if (!form.last.trim()) list.push({ id: 'demo-last', field: 'last', message: 'Bitte einen Nachnamen eintragen' });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) list.push({ id: 'demo-email', field: 'email', message: 'Bitte eine gültige E-Mail-Adresse eintragen' });
    if (!form.topic) list.push({ id: 'demo-topic', field: 'topic', message: 'Bitte ein Thema wählen' });
    if (form.text.trim().length < 10) list.push({ id: 'demo-text', field: 'text', message: 'Die Nachricht braucht mindestens 10 Zeichen' });
    if (!form.consent) list.push({ id: 'demo-consent', field: 'consent', message: 'Bitte der Verarbeitung zustimmen' });
    return list;
  });
  /** @param {string} field */
  const errorOf = (field) => (submitted ? errors.find((e) => e.field === field)?.message : undefined);

  function submitForm() {
    submitted = true;
    sent = false;
    if (errors.length) return;
    sending = true;
    setTimeout(() => {
      sending = false;
      sent = true;
    }, 1200);
  }

  function resetForm() {
    form = { first: '', last: '', email: '', topic: '', text: '', consent: false };
    submitted = false;
    sent = false;
  }
</script>

<Specimen id="mirage/field">
  <div class="grid grid-cols-1 max-w-3xl gap-6 sm:grid-cols-2">
    <Field label="Name" description="So erscheint der Name im Konto.">
      {#snippet children(f)}<Input {...f} placeholder="Vor- und Nachname" />{/snippet}
    </Field>
    <Field label="E-Mail" required error="Bitte eine gültige E-Mail-Adresse eintragen">
      {#snippet children(f)}<Input {...f} type="email" value="name@beispiel" />{/snippet}
    </Field>
    <Field label="Benutzername" success="Der Name ist frei">
      {#snippet children(f)}<Input {...f} value="nordlicht" />{/snippet}
    </Field>
    <Field label="Kundennummer" description="Wird automatisch vergeben." disabled>
      {#snippet children(f)}<Input {...f} value="K-20418" />{/snippet}
    </Field>
  </div>
</Specimen>

<Specimen id="mirage/field-message">
  <div class="space-y-2">
    <FieldMessage tone="error">Bitte ein Datum in der Zukunft wählen</FieldMessage>
    <FieldMessage tone="success">Die Angaben sind gespeichert</FieldMessage>
    <FieldMessage tone="warning">Die Sitzung läuft in fünf Minuten ab</FieldMessage>
    <FieldMessage tone="hint">Höchstens 200 Zeichen</FieldMessage>
  </div>
</Specimen>

<Specimen id="mirage/text-input">
  <div class="grid grid-cols-1 max-w-3xl gap-4 sm:grid-cols-2">
    <Input bind:value={name} placeholder="Ruhe, Fokus mit Tab" aria-label="Name" />
    <Input icon="envelope" placeholder="Mit Symbol" aria-label="E-Mail" />
    <Input value="Falsche Eingabe" invalid aria-label="Fehler" />
    <Input value="Passt" valid aria-label="Erfolg" />
    <Input value="Wird geprüft" loading={checking} aria-label="Lädt" onfocus={() => (checking = true)} onblur={() => (checking = false)} />
    <Input value="Gesperrt" disabled aria-label="Gesperrt" />
  </div>
  <p class="mt-4 {note}">Das fünfte Feld zeigt den Ladekreis, solange es den Fokus hat.</p>
</Specimen>

<Specimen id="mirage/text-input-pill">
  <div class="grid grid-cols-1 max-w-3xl gap-4 sm:grid-cols-2">
    <Input variant="pill" type="email" placeholder="E-Mail-Adresse" aria-label="E-Mail-Adresse" />
    <Input variant="pill" icon="envelope" placeholder="Mit Symbol" aria-label="E-Mail mit Symbol" />
    <Input variant="pill" value="name@" invalid aria-label="Fehler" />
    <Input variant="pill" value="name@beispiel.de" valid aria-label="Erfolg" />
    <Input variant="pill" value="Gesperrt" disabled aria-label="Gesperrt" />
  </div>
</Specimen>

<Specimen id="mirage/password-input">
  <div class="grid grid-cols-1 max-w-3xl gap-6 sm:grid-cols-2">
    <Field label="Kennwort">
      {#snippet children(f)}<PasswordInput {...f} bind:value={password} placeholder="Kennwort eingeben" />{/snippet}
    </Field>
    <Field label="Neues Kennwort" description="Mit Stärkeanzeige und Regeln.">
      {#snippet children(f)}<PasswordInput {...f} bind:value={strengthDemo} strength rules autocomplete="new-password" />{/snippet}
    </Field>
    <Field label="Kennwort" error="Das Kennwort stimmt nicht">
      {#snippet children(f)}<PasswordInput {...f} value="geheim" />{/snippet}
    </Field>
    <Field label="Kennwort" disabled>
      {#snippet children(f)}<PasswordInput {...f} value="geheim" />{/snippet}
    </Field>
  </div>
</Specimen>

<Specimen id="mirage/password-strength">
  <div class="grid grid-cols-1 max-w-3xl gap-6 sm:grid-cols-2">
    {#each ['', 'abc', 'abcdefgh', 'Abcdefgh1', 'Abcdefgh1!', 'Abcdefgh1!xyz'] as sample (sample)}
      <div>
        <p class="mb-2 font-mono text-xs text-gray-500 dark:text-zinc-400">{sample || '(leer)'}</p>
        <PasswordStrength value={sample} />
      </div>
    {/each}
  </div>
</Specimen>

<Specimen id="mirage/textarea">
  <div class="grid grid-cols-1 max-w-3xl gap-6 sm:grid-cols-2">
    <Field label="Nachricht">
      {#snippet children(f)}<Textarea {...f} bind:value={message} maxlength={200} counter rows={3} placeholder="Worum geht es?" />{/snippet}
    </Field>
    <Field label="Anmerkung" error="Bitte mindestens 10 Zeichen schreiben">
      {#snippet children(f)}<Textarea {...f} value="Zu kurz" rows={3} />{/snippet}
    </Field>
    <Field label="Beschreibung" success="Gespeichert">
      {#snippet children(f)}<Textarea {...f} value="Ein kurzer Hinweistext, der passt." rows={3} />{/snippet}
    </Field>
    <Field label="Verlauf" disabled>
      {#snippet children(f)}<Textarea {...f} value="Nur lesbar" rows={3} resize={false} />{/snippet}
    </Field>
  </div>
</Specimen>

<Specimen id="mirage/select">
  <div class="grid grid-cols-1 max-w-3xl gap-6 sm:grid-cols-2">
    <Field label="Bereich">
      {#snippet children(f)}<Select {...f} bind:value={area} options={areas} placeholder="Bitte wählen" />{/snippet}
    </Field>
    <Field label="Bereich" error="Bitte einen Bereich wählen">
      {#snippet children(f)}<Select {...f} value="" options={areas} placeholder="Bitte wählen" />{/snippet}
    </Field>
    <Field label="Bereich" success="Passt">
      {#snippet children(f)}<Select {...f} value="ops" options={areas} />{/snippet}
    </Field>
    <Field label="Bereich" disabled>
      {#snippet children(f)}<Select {...f} value="sales" options={areas} />{/snippet}
    </Field>
  </div>
</Specimen>

<Specimen id="mirage/select-inline">
  <div class="flex flex-wrap items-center gap-8 text-gray-900 dark:text-white">
    <Select
      variant="inline"
      icon="code-branch"
      bind:value={version}
      aria-label="Version"
      options={[
        { value: 'v3', label: 'Version 3 (Vorschau)' },
        { value: 'v2', label: 'Version 2' },
        { value: 'v1', label: 'Version 1' },
      ]}
    />
    <Select variant="inline" icon="language" value="de" aria-label="Sprache" options={[{ value: 'de', label: 'Deutsch' }, { value: 'en', label: 'Englisch' }]} />
    <Select variant="inline" icon="lock" value="a" disabled aria-label="Gesperrt" options={[{ value: 'a', label: 'Gesperrt' }]} />
  </div>
</Specimen>

<Specimen id="mirage/combobox">
  <div class="grid grid-cols-1 max-w-3xl gap-6 sm:grid-cols-2">
    <Field label="Abteilung" description="Tippen filtert, Pfeile wählen.">
      {#snippet children(f)}<Combobox {...f} bind:value={comboValue} options={areas} />{/snippet}
    </Field>
    <Field label="Abteilung" error="Bitte eine Abteilung wählen">
      {#snippet children(f)}<Combobox {...f} options={areas} />{/snippet}
    </Field>
    <Field label="Abteilung" success="Gewählt">
      {#snippet children(f)}<Combobox {...f} value="design" options={areas} />{/snippet}
    </Field>
    <Field label="Abteilung">
      {#snippet children(f)}<Combobox {...f} options={areas} loading placeholder="Lädt Einträge" />{/snippet}
    </Field>
    <Field label="Abteilung" disabled>
      {#snippet children(f)}<Combobox {...f} value="ops" options={areas} />{/snippet}
    </Field>
  </div>
  <p class="mt-4 {note}">Gewählt: {comboValue || 'nichts'}</p>
</Specimen>

<Specimen id="mirage/checkbox">
  <div class="grid grid-cols-1 max-w-3xl gap-5 sm:grid-cols-2">
    <Checkbox bind:checked={terms} label="Angemeldet bleiben" />
    <Checkbox bind:checked={news} label="Neuigkeiten erhalten" description="Höchstens eine Nachricht im Monat." />
    <Checkbox bind:indeterminate={partial} label="Alle Einträge (teilweise gewählt)" />
    <Checkbox invalid label="Bedingungen gelesen" description="Bitte bestätigen." />
    <Checkbox disabled label="Gesperrt" />
    <Checkbox disabled checked label="Gesperrt und gewählt" />
  </div>
</Specimen>

<Specimen id="mirage/radio">
  <div class="flex flex-col gap-4">
    <Radio bind:group={delivery} value="standard" name="demo-delivery" label="Standard" description="Drei bis fünf Werktage." />
    <Radio bind:group={delivery} value="express" name="demo-delivery" label="Schnell" description="Am nächsten Werktag." />
    <Radio bind:group={delivery} value="pickup" name="demo-delivery" label="Abholung" disabled />
    <p class={note}>Gewählt: {({ standard: 'Standard', express: 'Schnell', pickup: 'Abholung' })[delivery]}</p>
  </div>
</Specimen>

<Specimen id="mirage/radio-group">
  <div class="grid grid-cols-1 max-w-3xl gap-8 sm:grid-cols-2">
    <RadioGroup
      legend="Kontaktweg"
      bind:value={contact}
      options={[
        { value: 'mail', label: 'E-Mail' },
        { value: 'phone', label: 'Telefon' },
        { value: 'post', label: 'Brief', disabled: true },
      ]}
    />
    <RadioGroup
      legend="Häufigkeit"
      orientation="horizontal"
      error="Bitte eine Häufigkeit wählen"
      options={[
        { value: 'day', label: 'Täglich' },
        { value: 'week', label: 'Wöchentlich' },
        { value: 'month', label: 'Monatlich' },
      ]}
    />
  </div>
</Specimen>

<Specimen id="mirage/radio-cards">
  <RadioGroup
    variant="cards"
    orientation="horizontal"
    legend="Paket"
    description="Ein Wechsel ist jederzeit möglich."
    bind:value={plan}
    options={[
      { value: 'basic', label: 'Einstieg', description: 'Für den Anfang mit allen Grundfunktionen.' },
      { value: 'team', label: 'Team', description: 'Mehrere Personen arbeiten gemeinsam.' },
      { value: 'large', label: 'Groß', description: 'Für viele Bereiche, später verfügbar.', disabled: true },
    ]}
  />
</Specimen>

<Specimen id="mirage/switch">
  <div class="grid grid-cols-1 max-w-3xl gap-5 sm:grid-cols-2">
    <Switch bind:checked={notify} label="Benachrichtigungen" description="Bei neuen Nachrichten." />
    <Switch bind:checked={dark} label="Kleiner Schalter" size="sm" />
    <Switch checked label="Beschriftung links" labelPosition="start" />
    <Switch disabled label="Gesperrt" />
    <Switch disabled checked label="Gesperrt und an" />
  </div>
</Specimen>

<Specimen id="mirage/range">
  <div class="grid grid-cols-1 max-w-3xl gap-8 sm:grid-cols-2">
    <Range label="Lautstärke" bind:value={volume} unit="%" />
    <Range label="Rahmen" bind:value={budget} min={0} max={5000} step={100} format={(v) => `${v.toLocaleString('de-DE')} Punkte`} />
    <Range label="Ohne Wertanzeige" value={70} showValue={false} />
    <Range label="Gesperrt" value={30} disabled />
  </div>
</Specimen>

<Specimen id="mirage/file-input">
  <div class="grid grid-cols-1 max-w-3xl gap-6 sm:grid-cols-2">
    <Field label="Anhänge">
      {#snippet children(f)}<FileInput id={f.id} describedby={f.describedby} bind:files multiple accept=".pdf,image/*" maxSize={5 * 1024 * 1024} hint="PDF oder Bild, höchstens 5 MB" />{/snippet}
    </Field>
    <div class="space-y-6">
      <FileInput loading hint="Wird verarbeitet" />
      <FileInput disabled hint="Gesperrt" />
    </div>
  </div>
</Specimen>

<Specimen id="mirage/floating-label">
  <div class="grid grid-cols-1 max-w-3xl gap-4 sm:grid-cols-2">
    <FloatingLabel label="E-Mail-Adresse" type="email" bind:value={floatMail} />
    <FloatingLabel label="Ort" value="Hafenviertel" />
    <FloatingLabel label="Postleitzahl" value="12" invalid />
    <FloatingLabel label="Telefon" value="0123 456789" valid />
    <FloatingLabel label="Gesperrt" value="Nur lesbar" disabled />
  </div>
</Specimen>

<Specimen id="mirage/input-group">
  <div class="grid grid-cols-1 max-w-3xl gap-6 sm:grid-cols-2">
    <Field label="Adresse">
      {#snippet children(f)}<InputGroup {...f} prefix="https://" bind:value={site} placeholder="beispiel.de" />{/snippet}
    </Field>
    <Field label="Gewicht">
      {#snippet children(f)}<InputGroup {...f} suffix="kg" type="number" inputmode="decimal" value="12" />{/snippet}
    </Field>
    <Field label="Einladungslink" success={copied ? 'Kopiert' : undefined}>
      {#snippet children(f)}
        <InputGroup {...f} value="beispiel.de/e/7f3a" readonly actionLabel={copied ? 'Kopiert' : 'Kopieren'} actionIcon={copied ? 'check' : 'copy'} onaction={copyLink} />
      {/snippet}
    </Field>
    <Field label="Gutschein" error="Der Code ist abgelaufen">
      {#snippet children(f)}<InputGroup {...f} value="FRÜHLING" actionLabel="Einlösen" />{/snippet}
    </Field>
    <Field label="Prüfen">
      {#snippet children(f)}<InputGroup {...f} value="Wird geprüft" actionLabel="Prüfen" actionLoading />{/snippet}
    </Field>
    <Field label="Gesperrt" disabled>
      {#snippet children(f)}<InputGroup {...f} prefix="@" value="name" />{/snippet}
    </Field>
  </div>
</Specimen>

<Specimen id="mirage/otp-input">
  <div class="space-y-6">
    <div>
      <OtpInput bind:value={code} oncomplete={checkCode} invalid={codeState === 'bad'} valid={codeState === 'ok'} describedby="demo-otp-msg" />
      <div id="demo-otp-msg" class="mt-3">
        {#if codeState === 'bad'}
          <FieldMessage tone="error">Der Code stimmt nicht</FieldMessage>
        {:else if codeState === 'ok'}
          <FieldMessage tone="success">Bestätigt</FieldMessage>
        {:else}
          <FieldMessage tone="hint">Zum Ausprobieren 123456 eintragen</FieldMessage>
        {/if}
      </div>
    </div>
    <OtpInput length={4} value="12" label="Kurzer Code" />
    <OtpInput value="482913" disabled label="Gesperrter Code" />
  </div>
</Specimen>

<Specimen id="mirage/date-input">
  <div class="grid grid-cols-1 max-w-3xl gap-6 sm:grid-cols-2">
    <Field label="Termin" description="Tippen oder im Kalender wählen.">
      {#snippet children(f)}<DateInput {...f} bind:value={date} />{/snippet}
    </Field>
    <Field label="Lieferdatum" description="Nur die nächsten 30 Tage.">
      {#snippet children(f)}
        <DateInput {...f} min={minDay} max={maxDay} />
      {/snippet}
    </Field>
    <Field label="Geburtsdatum" error="Bitte ein Datum eintragen">
      {#snippet children(f)}<DateInput {...f} />{/snippet}
    </Field>
    <Field label="Stichtag" disabled>
      {#snippet children(f)}<DateInput {...f} value="2026-12-31" />{/snippet}
    </Field>
  </div>
  <p class="mt-4 {note}">Wert: {date || 'leer'}</p>
</Specimen>

<Specimen id="mirage/search-input">
  <div class="grid grid-cols-1 max-w-3xl gap-4 sm:grid-cols-2">
    <SearchInput bind:value={query} shortcut="k" placeholder="Suchen" loading={searching} onsearch={runSearch} />
    <SearchInput value="Gestaltung" label="Suche mit Text" />
    <SearchInput value="Laden" loading label="Suche lädt" />
    <SearchInput disabled label="Gesperrte Suche" />
  </div>
  <p class="mt-4 {note}">Strg K springt ins erste Feld, Enter sucht, Escape leert.</p>
</Specimen>

<Specimen id="mirage/form-card">
  <FormCard title="Kontakt" description="Alle Felder mit Stern sind Pflicht." onsubmit={submitForm}>
    {#if submitted && errors.length}
      <FormSummary title="Bitte prüfen" errors={errors.map(({ id, message }) => ({ id, message }))} />
    {:else if sent}
      <FormSummary tone="success" title="Nachricht gesendet">Die Antwort kommt in der Regel innerhalb eines Tages.</FormSummary>
    {/if}
    <FormGrid>
      <Field label="Vorname" required id="demo-first" error={errorOf('first')}>
        {#snippet children(f)}<Input {...f} bind:value={form.first} autocomplete="given-name" />{/snippet}
      </Field>
      <Field label="Nachname" required id="demo-last" error={errorOf('last')}>
        {#snippet children(f)}<Input {...f} bind:value={form.last} autocomplete="family-name" />{/snippet}
      </Field>
      <Field label="E-Mail" required id="demo-email" error={errorOf('email')} class="sm:col-span-2">
        {#snippet children(f)}<Input {...f} type="email" icon="envelope" bind:value={form.email} autocomplete="email" />{/snippet}
      </Field>
    </FormGrid>
    <Field label="Thema" required id="demo-topic" error={errorOf('topic')}>
      {#snippet children(f)}<Combobox {...f} bind:value={form.topic} options={areas} />{/snippet}
    </Field>
    <Field label="Nachricht" required id="demo-text" error={errorOf('text')}>
      {#snippet children(f)}<Textarea {...f} bind:value={form.text} maxlength={500} counter />{/snippet}
    </Field>
    <div>
      <Checkbox id="demo-consent" bind:checked={form.consent} invalid={!!errorOf('consent')} label="Ich stimme der Verarbeitung meiner Angaben zu." />
      {#if errorOf('consent')}<FieldMessage class="mt-3">{errorOf('consent')}</FieldMessage>{/if}
    </div>
    {#snippet actions()}
      <Button variant="secondary" onclick={resetForm}>Zurücksetzen</Button>
      <Button type="submit" loading={sending}>Senden</Button>
    {/snippet}
  </FormCard>
</Specimen>

<Specimen id="mirage/form-grid">
  <FormGrid cols={3}>
    <Field label="Straße" class="sm:col-span-2 lg:col-span-2">
      {#snippet children(f)}<Input {...f} autocomplete="address-line1" />{/snippet}
    </Field>
    <Field label="Hausnummer">
      {#snippet children(f)}<Input {...f} />{/snippet}
    </Field>
    <Field label="Postleitzahl">
      {#snippet children(f)}<Input {...f} inputmode="numeric" autocomplete="postal-code" />{/snippet}
    </Field>
    <Field label="Ort" class="sm:col-span-1 lg:col-span-2">
      {#snippet children(f)}<Input {...f} autocomplete="address-level2" />{/snippet}
    </Field>
  </FormGrid>
</Specimen>

<Specimen id="mirage/form-section">
  <div class="max-w-2xl space-y-8">
    <FormSection title="Konto" description="Angaben zur Anmeldung.">
      <Field label="E-Mail">
        {#snippet children(f)}<Input {...f} type="email" />{/snippet}
      </Field>
      <Field label="Kennwort">
        {#snippet children(f)}<PasswordInput {...f} autocomplete="new-password" />{/snippet}
      </Field>
    </FormSection>
    <FormSection title="Benachrichtigungen" description="Wann eine Nachricht kommt.">
      <Switch checked label="Bei neuen Aufgaben" />
      <Switch label="Wöchentliche Zusammenfassung" />
    </FormSection>
  </div>
</Specimen>

<Specimen id="mirage/form-summary-error">
  <div class="max-w-xl">
    <FormSummary
      focus={false}
      title="Zwei Angaben fehlen"
      errors={[
        { id: 'el-mirage-field', message: 'Bitte einen Namen eintragen' },
        { id: 'el-mirage-date-input', message: 'Bitte ein Datum wählen' },
      ]}
    />
  </div>
</Specimen>

<Specimen id="mirage/form-summary-success">
  <div class="max-w-xl">
    <FormSummary focus={false} tone="success" title="Gespeichert">Die Änderungen gelten ab sofort.</FormSummary>
  </div>
</Specimen>
