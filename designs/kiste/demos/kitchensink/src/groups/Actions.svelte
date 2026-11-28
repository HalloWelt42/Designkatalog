<script>
  import { Button, IconButton, CloseButton, ButtonGroup, ToggleButton, Segmented, HoldButton, DisabledReason, Link, HelpDot, SelectionBar, Surface, Chip, Grid, EYEBROW, LABEL } from '@designkatalog/kiste';
  import { DEVICES } from '@designkatalog/kiste/tokens';
  import Specimen from '../Specimen.svelte';

  const row = 'flex flex-wrap items-center gap-3';
  const caption = 'text-ki-klein text-ki-tinte-leise';
  const token = 'font-ki-code text-ki-klein text-ki-tinte-leise';

  // Umschalter
  let editing = $state(true);
  let ai = $state(true);
  let reminder = $state(false);
  let pillFood = $state(true);
  let pillDanger = $state(false);

  // Wahlreihe
  let action = $state('verbrauchen');
  const actions = [
    { value: 'verbrauchen', label: 'Verbrauchen' },
    { value: 'einkaufen', label: 'Einkaufen' },
    { value: 'zaehlen', label: 'Zählen' },
  ];
  let view = $state('karten');
  const views = [
    { value: 'karten', label: 'Karten', icon: 'table-cells-large' },
    { value: 'liste', label: 'Liste', icon: 'list' },
    { value: 'kompakt', label: 'Kompakt', icon: 'bars' },
  ];
  let mode = $state('tippen');
  const modes = [
    { value: 'tippen', label: 'Tippen', icon: 'keyboard' },
    { value: 'kalender', label: 'Kalender', icon: 'calendar-days' },
    { value: 'scannen', label: 'Scannen', icon: 'qrcode', disabled: true, title: 'Gesperrt: keine Kamera erlaubt' },
    { value: 'foto', label: 'Foto', icon: 'camera' },
  ];
  let category = $state('alle');
  const categories = [
    { value: 'alle', label: 'Alle', count: 50 },
    { value: 'buecher', label: 'Bücher', count: 30 },
    { value: 'magazine', label: 'Magazine', count: 20 },
    { value: 'karten', label: 'Landkarten', count: 0, disabled: true },
  ];

  // Pillenwahl
  let propertyKind = $state('text');
  const propertyKinds = [
    { value: 'text', label: 'Text' },
    { value: 'zahl', label: 'Zahl' },
    { value: 'ganz', label: 'Ganze Zahl' },
    { value: 'janein', label: 'ja oder nein' },
    { value: 'datum', label: 'Datum' },
  ];

  // Verweis und Hilfepunkt
  let helpOpen = $state('');

  // Halten
  let deleted = $state(0);

  // Auswahlleiste und Tasten auf Tinte
  const picks = ['Haferflocken', 'Linsen rot', 'Reis', 'Kichererbsen'];
  let picked = $state(['Haferflocken', 'Reis']);
  let moved = $state(0);
  let inkShuffle = $state(true);
  let inkRepeat = $state(false);
  let inkFav = $state(false);

  let closed = $state(0);
  let removed = $state(false);
  let lastTool = $state('');
</script>

<Specimen id="kiste/button">
  <div class="space-y-4">
    <div class={row}>
      <Button icon="up-down-left-right">Bewegen</Button>
      <Button icon="camera">Foto aufnehmen</Button>
      <Button icon="clock-rotate-left" count={14}>Verlauf</Button>
      <Button iconRight="chevron-right">Weiter</Button>
      <Button href="#el-kiste-button" icon="book-open">Als Verweis</Button>
    </div>
    <div class={row}>
      <Button icon="rotate" loading loadingLabel="wird gespeichert">Speichern</Button>
      <Button icon="arrows-rotate" disabled reason="Erst nach dem Zählen möglich">Neu zählen</Button>
      <Button href="#el-kiste-button" icon="book-open" disabled>Verweis gesperrt</Button>
    </div>
    <p class={caption}>Gesperrt reagiert nicht auf Hover und Drücken und nennt den Grund sichtbar daneben.</p>
    <div class="grid gap-1">
      <code class={token}>onInk (auf Tintenflächen: Meldung, Auswahlleiste)</code>
      <div class="flex flex-wrap items-center gap-3 rounded-ki-2 bg-ki-tinte py-1 pr-1 pl-4 text-ki-auf-tinte shadow-ki-tief">
        <span class="text-ki-klein">1 Tab verbraucht, 89 übrig</span>
        <Button onInk size="sm">Rückgängig</Button>
        <Button onInk size="sm" icon="up-down-left-right">Bewegen</Button>
        <Button onInk size="sm" disabled reason="Nichts gewählt">Aufheben</Button>
      </div>
    </div>
    <div class="grid gap-1">
      <code class={token}>onInk="flaeche" und pressed auf Tinte (Auswahlleiste, Abspielleiste)</code>
      <div class="flex flex-wrap items-center gap-2 rounded-ki-2 bg-ki-tinte p-2 text-ki-auf-tinte">
        <Button onInk="flaeche" size="sm" icon="up-down-left-right">Bewegen</Button>
        <Button onInk="flaeche" size="sm" icon="shuffle" pressed={inkShuffle} onclick={() => (inkShuffle = !inkShuffle)}>Zufall</Button>
        <Button onInk="flaeche" size="sm" icon="trash" disabled>Entsorgen</Button>
      </div>
      <p class={caption}>Zufall: {inkShuffle ? 'an (Papierfläche)' : 'aus'}</p>
    </div>
    <div class="grid gap-1">
      <code class={token}>stacked (Mengenknöpfe: am Telefon Symbol über dem Wort, 64 hoch)</code>
      <Grid cols={{ base: 1, '@4xl': 3 }} gap={4}>
        {#each DEVICES as device (device.id)}
          <div data-oberflaeche={device.surface} class="grid content-start gap-3 rounded-ki-2 border border-ki-papier-linie bg-ki-papier p-4">
            <p class={EYEBROW}>{device.name}</p>
            <div class={device.surface === 'handy' ? 'grid auto-cols-[minmax(0,1fr)] grid-flow-col gap-2' : 'flex flex-wrap gap-2'}>
              <Button stacked variant="primary" icon="minus" block={device.surface === 'handy'}>1 Tab</Button>
              <Button stacked icon="minus" block={device.surface === 'handy'}>1 Karton</Button>
              <Button stacked icon="plus" block={device.surface === 'handy'}>1 Karton</Button>
            </div>
          </div>
        {/each}
      </Grid>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/button-primary">
  <div class="space-y-4">
    <div class={row}>
      <Button variant="primary" icon="plus">Hinzufügen</Button>
      <Button variant="primary">200 ml verbrauchen</Button>
      <Button variant="primary" icon="check" count={2}>Kategorien übernehmen</Button>
      <Button variant="primary" loading loadingLabel="wird gespeichert">Speichern</Button>
      <Button variant="primary" disabled reason="Name fehlt noch">Speichern</Button>
    </div>
    <div class="ki-dunkel ki-karo flex flex-wrap items-center gap-3 rounded-ki-2 border border-ki-papier-linie p-4">
      <span class={EYEBROW}>Dunkel</span>
      <Button variant="primary" icon="plus">Hinzufügen</Button>
      <Button variant="primary" disabled>Speichern</Button>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/button-brass">
  <div class={row}>
    <Button variant="brass" icon="qrcode">Code zuweisen</Button>
    <Button variant="brass" icon="print">Etikett drucken</Button>
    <Button variant="brass" icon="qrcode" disabled reason="Kein Drucker verbunden">Etikett drucken</Button>
  </div>
</Specimen>

<Specimen id="kiste/button-quiet">
  <div class={row}>
    <Button variant="quiet">Abbrechen</Button>
    <Button variant="quiet" icon="rotate-left">Zurücknehmen</Button>
    <Button variant="quiet" iconRight="chevron-right">Alle ansehen</Button>
    <Button variant="quiet" disabled>Abbrechen</Button>
  </div>
</Specimen>

<Specimen id="kiste/button-danger">
  <div class="space-y-3">
    <div class={row}>
      <Button variant="danger" icon="trash-can">Löschen</Button>
      <Button variant="danger" icon="dumpster">Entsorgen</Button>
      <Button variant="danger" icon="trash-can" disabled reason="Behälter ist nicht leer">Löschen</Button>
    </div>
    <p class={caption}>Rand neutral, Gefahr nur über Fläche und Schrift; im Fokus volle Ochsenblutfläche. Endgültiges braucht den Halten-Knopf.</p>
  </div>
</Specimen>

<Specimen id="kiste/button-sizes">
  <div class="space-y-6">
    <Grid cols={{ base: 1, '@4xl': 3 }} gap={4}>
      {#each DEVICES as device (device.id)}
        <div data-oberflaeche={device.surface} class="grid content-start gap-3 rounded-ki-2 border border-ki-papier-linie bg-ki-papier p-4">
          <p class={EYEBROW}>{device.name}</p>
          <div class="flex flex-wrap items-center gap-2">
            <Button size="sm">Klein</Button>
            <Button>Grund</Button>
            <Button size="lg" variant="primary">Haupt</Button>
          </div>
          <Button variant="primary" size="lg" block icon="plus">Eintrag anlegen</Button>
          <ButtonGroup layout="split">
            <Button>Abbrechen</Button>
            <Button variant="primary">Speichern</Button>
          </ButtonGroup>
        </div>
      {/each}
    </Grid>
    <p class={caption}>Telefon klein 44, Grund 48, Haupt 56 mit 18 px 600; Tablet 44, 44, 48; Rechner 28, 34, 34. Volle Breite nur mit block.</p>
  </div>
</Specimen>

<Specimen id="kiste/icon-button">
  <div class="space-y-4">
    <div class={row}>
      <IconButton label="Mehr Aktionen" icon="ellipsis-vertical" />
      <IconButton label="Bearbeiten" icon="pen" pressed={editing} onclick={() => (editing = !editing)} />
      <IconButton label={ai ? 'Vorschläge der KI ausschalten' : 'Vorschläge der KI einschalten'} icon="brain" brass pressed={ai} onclick={() => (ai = !ai)} />
      <IconButton label="Hilfe zu dieser Ansicht" icon="circle-info" help />
      <IconButton label="Hilfe zu dieser Ansicht" icon="circle-info" variant="bare" help />
      <IconButton label="Neuen Eintrag anlegen" icon="plus" pressed />
      <IconButton label="Seitenleiste einklappen" icon="angles-left" variant="bare" />
      <IconButton label="Klein" icon="ellipsis-vertical" size="sm" />
      <IconButton label="Sucht" icon="magnifying-glass" loading />
      <IconButton label="Foto aufnehmen" icon="camera" disabled reason="Keine Kamera erlaubt" />
    </div>
    <p class={caption}>Bearbeiten: {editing ? 'an' : 'aus'} · KI schlägt vor: {ai ? 'an' : 'aus'}</p>
    <div class="grid gap-1">
      <code class={token}>onInk (still), onInk="flaeche", pressed auf Tinte</code>
      <div class="flex flex-wrap items-center gap-2 rounded-ki-2 bg-ki-tinte p-2 text-ki-auf-tinte">
        <IconButton onInk label="Zurück" icon="backward-step" />
        <IconButton onInk="flaeche" label="Weiter" icon="forward-step" />
        <IconButton onInk label={inkRepeat ? 'Wiederholen aus' : 'Wiederholen an'} icon="repeat" pressed={inkRepeat} onclick={() => (inkRepeat = !inkRepeat)} />
        <IconButton onInk="flaeche" label="Lautstärke" icon="volume-high" pressed />
        <IconButton onInk label="Liste" icon="list-ol" disabled />
      </div>
      <p class={caption}>Wiederholen: {inkRepeat ? 'an' : 'aus'}</p>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/close-button">
  <div class="space-y-4">
    <div class={row}>
      <Surface recipe="schwebend" class="flex w-72 items-center justify-between gap-2 py-2 pr-2 pl-4">
        <span class="ki-titelschrift text-ki-titel-2">Bewegen</span>
        <CloseButton label="Fenster schließen" onclick={() => closed++} />
      </Surface>
      <div class="flex items-center gap-3 rounded-ki-2 bg-ki-tinte py-1 pr-1 pl-4 text-ki-auf-tinte shadow-ki-tief">
        <span class="text-ki-klein">1 Tab verbraucht, 89 übrig</span>
        <CloseButton onInk size="sm" label="Meldung schließen" onclick={() => closed++} />
      </div>
      {#if !removed}
        <Chip label="Haushaltsmittel" onremove={() => (removed = true)} />
      {:else}
        <button type="button" class="text-ki-klein font-semibold text-ki-messing-schrift underline" onclick={() => (removed = false)}>Kategorie wieder setzen</button>
      {/if}
      <CloseButton disabled label="Schließen gesperrt" />
    </div>
    <p class={caption}>Geschlossen: {closed} mal · Größen md (Fenster), sm (Meldung), xs (Pille mit Tippfläche 44)</p>
  </div>
</Specimen>

<Specimen id="kiste/button-group">
  <div class="space-y-5">
    <div class="grid gap-1">
      <code class={token}>align="end" (Fensterfuß)</code>
      <ButtonGroup align="end" class="rounded-ki-2 border border-ki-papier-linie bg-ki-papier p-3">
        <Button variant="quiet">Abbrechen</Button>
        <Button icon="qrcode">Code zuweisen</Button>
        <Button variant="primary">Speichern</Button>
      </ButtonGroup>
    </div>
    <div class="grid max-w-sm gap-1">
      <code class={token}>layout="split" (Fuß am Handy)</code>
      <ButtonGroup layout="split">
        <Button>Abbrechen</Button>
        <Button variant="primary">200 ml verbrauchen</Button>
      </ButtonGroup>
    </div>
    <div class="grid gap-1">
      <code class={token}>arrows (Werkzeugleiste, Pfeiltasten)</code>
      <ButtonGroup arrows label="Mengenknöpfe">
        <Button size="sm" variant="primary" onclick={() => (lastTool = '1 Tab')}>− 1 Tab</Button>
        <Button size="sm" onclick={() => (lastTool = '1 Karton')}>− 1 Karton</Button>
        <Button size="sm" icon="plus" onclick={() => (lastTool = '+1 Karton')}>1 Karton</Button>
      </ButtonGroup>
      <span class={caption}>Zuletzt: {lastTool || 'nichts'}</span>
    </div>
    <div class="grid max-w-xs gap-1">
      <code class={token}>layout="column"</code>
      <ButtonGroup layout="column">
        <Button>1 Stück</Button>
        <Button icon="plus">1 Stück</Button>
      </ButtonGroup>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/toggle-button">
  <div class="space-y-4">
    <div class={row}>
      <ToggleButton bind:pressed={reminder} icon="bell">Erinnern</ToggleButton>
      <ToggleButton pressed icon="star">Gemerkt</ToggleButton>
      <ToggleButton size="sm" icon="eye">Leere zeigen</ToggleButton>
      <ToggleButton disabled reason="Nur für Lebensmittel" icon="hourglass-half">Haltbarkeit</ToggleButton>
    </div>
    <div class={row}>
      <ToggleButton shape="pill" bind:pressed={pillFood} count={12}>Lebensmittel</ToggleButton>
      <ToggleButton shape="pill" bind:pressed={pillDanger} count={2}>Gefahrstoff</ToggleButton>
      <ToggleButton shape="pill" count={0} disabled>Medikament</ToggleButton>
    </div>
    <p class={caption}>Erinnern: {reminder ? 'an' : 'aus'} · Filter: {[pillFood && 'Lebensmittel', pillDanger && 'Gefahrstoff'].filter(Boolean).join(', ') || 'keiner'}</p>
    <div class="flex flex-wrap items-center gap-2 rounded-ki-2 bg-ki-tinte p-2 text-ki-auf-tinte">
      <ToggleButton onInk="flaeche" size="sm" icon="heart" bind:pressed={inkFav}>Gemerkt</ToggleButton>
      <ToggleButton onInk size="sm" icon="shuffle" bind:pressed={inkShuffle}>Zufall</ToggleButton>
    </div>
    <p class={caption}>Auf Tinte: Gemerkt {inkFav ? 'an' : 'aus'}, Zufall {inkShuffle ? 'an' : 'aus'} (an als Papierfläche)</p>
  </div>
</Specimen>

<Specimen id="kiste/segmented">
  <div class="space-y-6">
    <div class="grid max-w-md gap-2">
      <code class={token}>role="tablist" full</code>
      <Segmented label="Was soll geschehen" role="tablist" full bind:value={action} options={actions} />
      <span class={caption}>Gewählt: {actions.find((o) => o.value === action)?.label}</span>
    </div>
    <div class="grid gap-2">
      <code class={token}>mit Symbolen</code>
      <Segmented label="Ansicht" bind:value={view} options={views} />
      <span class={caption}>Gewählt: {views.find((o) => o.value === view)?.label}</span>
    </div>
    <div class="grid max-w-xs gap-2">
      <code class={token}>columns=2, ein Wert gesperrt</code>
      <Segmented label="Eingabe" columns={2} bind:value={mode} options={modes} />
      <span class={caption}>Gewählt: {modes.find((o) => o.value === mode)?.label} · Scannen gesperrt: keine Kamera erlaubt</span>
    </div>
    <div class="ki-dunkel ki-karo grid gap-2 rounded-ki-2 border border-ki-papier-linie p-4">
      <span class={EYEBROW}>Dunkel</span>
      <Segmented label="Ansicht im Dunkel" bind:value={view} options={views} />
    </div>
  </div>
</Specimen>

<Specimen id="kiste/hold-button">
  <div class="space-y-5">
    <div class={row}>
      <HoldButton onconfirm={() => deleted++} />
      <HoldButton label="Halten zum Entsorgen" duration={2000} onconfirm={() => deleted++} />
      <HoldButton disabled reason="Erst Inhalt bewegen" />
    </div>
    <div class="flex flex-wrap items-start gap-6">
      <div data-oberflaeche="handy" class="grid w-full max-w-sm gap-2 rounded-ki-2 border border-ki-papier-linie bg-ki-papier p-4">
        <span class={EYEBROW}>Telefon, volle Breite</span>
        <HoldButton block onconfirm={() => deleted++} />
      </div>
      <div data-oberflaeche="handy" class="grid w-[12rem] gap-2 rounded-ki-2 border border-ki-papier-linie bg-ki-papier p-4">
        <span class={EYEBROW}>Schmal, bricht um</span>
        <HoldButton block label="Halten zum Abbrechen" onconfirm={() => deleted++} />
      </div>
    </div>
    <div class="flex flex-wrap items-center gap-6">
      <span class="flex items-center gap-2 text-ki-klein">
        <span class="ki-halten-ring text-ki-ochsenblut" style="--ki-stand: 0"></span>Stand 0
      </span>
      <span class="flex items-center gap-2 text-ki-klein">
        <span class="ki-halten-ring text-ki-ochsenblut" style="--ki-stand: 62"></span>Stand 62
      </span>
      <span class={caption}>Gelöscht: {deleted} mal · Haltedauer 1,2 s (einstellbar), Loslassen bricht ab, Leertaste halten geht auch</span>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/selection-bar">
  <div class="space-y-5">
    <div class="grid gap-2">
      <p class={EYEBROW}>Rechner: über dem Inhalt</p>
      <div class="flex flex-wrap gap-2">
        {#each picks as name (name)}
          <ToggleButton shape="pill" size="sm" pressed={picked.includes(name)} onchange={(on) => (picked = on ? [...picked, name] : picked.filter((x) => x !== name))}>{name}</ToggleButton>
        {/each}
      </div>
      {#if picked.length}
        <SelectionBar count={picked.length} onclear={() => (picked = [])}>
          {#snippet actions()}
            <Button onInk="flaeche" size="sm" icon="up-down-left-right" onclick={() => moved++}>Bewegen</Button>
            <Button onInk="flaeche" size="sm" icon="cart-shopping">Auf die Einkaufsliste</Button>
          {/snippet}
        </SelectionBar>
      {:else}
        <p class={caption}>Nichts gewählt: die Leiste ist ausgeblendet. Wähle oben Einträge.</p>
      {/if}
    </div>
    <div data-oberflaeche="handy" class="grid w-full max-w-[24.5rem] gap-2 rounded-ki-2 border border-ki-papier-linie bg-ki-papier p-4">
      <p class={EYEBROW}>Telefon: im Fuß, schmal zweizeilig</p>
      <SelectionBar count={3} onclear={() => {}}>
        {#snippet actions()}
          <Button onInk="flaeche" size="sm" icon="up-down-left-right">Bewegen</Button>
        {/snippet}
      </SelectionBar>
    </div>
    <p class={caption}>Gewählt: {picked.join(', ') || 'nichts'} · Bewegen gedrückt: {moved}-mal</p>
  </div>
</Specimen>

<Specimen id="kiste/disabled-reason">
  <div class="grid gap-3">
    <div class="grid w-fit gap-1">
      <Button variant="primary" disabled aria-describedby="grund-muster">Speichern</Button>
      <DisabledReason id="grund-muster" text="Name fehlt noch" />
    </div>
    <p class={caption}>Steht unter oder neben dem gesperrten Teil; title und aria-describedby zeigen auf denselben Satz.</p>
  </div>
</Specimen>

<Specimen id="kiste/segmented-pills">
  <div class="space-y-6">
    <div class="grid gap-2">
      <code class={token}>look="pills" mit Zahlen, ein Wert gesperrt</code>
      <Segmented label="Nach Kategorie filtern" look="pills" bind:value={category} options={categories} />
      <span class={caption}>Gewählt: {categories.find((o) => o.value === category)?.label}</span>
    </div>
    <div class="grid gap-2">
      <code class={token}>Art einer Eigenschaft</code>
      <Segmented label="Art der Eigenschaft" look="pills" bind:value={propertyKind} options={propertyKinds} />
      <span class={caption}>Gewählt: {propertyKinds.find((o) => o.value === propertyKind)?.label}</span>
    </div>
    <Grid cols={{ base: 1, '@4xl': 3 }} gap={4}>
      {#each DEVICES as device (device.id)}
        <div data-oberflaeche={device.surface} class="grid content-start gap-3 rounded-ki-2 border border-ki-papier-linie bg-ki-papier p-4">
          <p class={EYEBROW}>{device.name}</p>
          <Segmented label="Filter {device.name}" look="pills" bind:value={category} options={categories.slice(0, 3)} />
        </div>
      {/each}
    </Grid>
  </div>
</Specimen>

<Specimen id="kiste/link">
  <div class="space-y-5">
    <Grid cols={{ base: 1, '@4xl': 3 }} gap={4}>
      {#each DEVICES as device (device.id)}
        <div data-oberflaeche={device.surface} class="grid content-start justify-items-start gap-1 rounded-ki-2 border border-ki-papier-linie bg-ki-papier p-4">
          <p class={EYEBROW}>{device.name}</p>
          <Link href="#el-kiste-link">Menge ändern</Link>
          <Link href="#el-kiste-link" tone="tinte">In Tinte</Link>
          <Link href="#el-kiste-link" tone="leise">Leise</Link>
          <Link href="#el-kiste-link" disabled reason="Erst speichern">Gesperrt</Link>
        </div>
      {/each}
    </Grid>
    <p class="max-w-[60ch]">
      Im Fließtext bleibt der Verweis unterstrichen: Der Eintrag liegt jetzt im <Link inline href="#el-kiste-link">Spülenschrank</Link>, die
      Erinnerung kommt <Link inline tone="tinte" href="#el-kiste-link">7 Tage vor Ablauf</Link>.
    </p>
    <div class="flex flex-wrap items-center gap-3 rounded-ki-2 bg-ki-tinte py-2 pr-2 pl-4 text-ki-auf-tinte shadow-ki-tief">
      <span class="text-ki-klein">1 Tab verbraucht, 89 übrig</span>
      <Link href="#el-kiste-link" tone="aufTinte">Rückgängig</Link>
    </div>
  </div>
</Specimen>

<Specimen id="kiste/icon-link">
  <div class="space-y-4">
    <div class="flex flex-wrap items-center gap-6">
      <Link href="#el-kiste-icon-link" iconRight="chevron-right">Alle ansehen</Link>
      <Link href="#el-kiste-icon-link" icon="chevron-left">Geschirrtabs</Link>
      <Link href="#el-kiste-icon-link" icon="plus">Neue Kategorie anlegen</Link>
      <Link href="#el-kiste-icon-link" icon="arrow-up-right-from-square" tone="tinte">Anleitung öffnen</Link>
      <Link href="#el-kiste-icon-link" iconRight="chevron-right" disabled reason="Keine Einträge">Alle ansehen</Link>
    </div>
    <div data-oberflaeche="handy" class="flex max-w-[24.5rem] items-center justify-between rounded-ki-2 border border-ki-papier-linie bg-ki-papier px-4">
      <Link href="#el-kiste-icon-link" icon="chevron-left">Kühlschrank</Link>
      <Link href="#el-kiste-icon-link" iconRight="chevron-right">Alle ansehen</Link>
    </div>
    <p class={caption}>Chevron dahinter am Ende einer Karte oder eines Abschnitts, davor als Zurück im Kopf; am Telefon 44 hoch.</p>
  </div>
</Specimen>

<Specimen id="kiste/help-dot">
  <div class="space-y-4">
    <Grid cols={{ base: 1, '@4xl': 3 }} gap={4}>
      {#each DEVICES as device (device.id)}
        <div data-oberflaeche={device.surface} class="grid content-start gap-3 rounded-ki-2 border border-ki-papier-linie bg-ki-papier p-4">
          <p class={EYEBROW}>{device.name}</p>
          <span class="flex items-center gap-2">
            <span class={LABEL}>Beschreibung</span><HelpDot label="Hilfe zur Beschreibung" onclick={() => (helpOpen = 'Beschreibung')} />
          </span>
          <span class="flex items-center gap-2">
            <span class="ki-titelschrift text-ki-titel-2">Vorgänge</span><HelpDot label="Hilfe zu Vorgängen" onclick={() => (helpOpen = 'Vorgänge')} />
          </span>
        </div>
      {/each}
    </Grid>
    <p class={caption}>Geöffnet: {helpOpen ? `Hilfe zu ${helpOpen}` : 'nichts'} · Rechner Kreis 18 mit Hover, Telefon Tippfläche 44 bei Platzbedarf des Zeichens.</p>
  </div>
</Specimen>
