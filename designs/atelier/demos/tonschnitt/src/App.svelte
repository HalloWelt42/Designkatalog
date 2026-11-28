<script>
  // Ton-Schnitt im Stil der Werkbank: Fensterrahmen, Menüleiste, Transport als Optionsleiste, Zeitleiste mit Spuren und
  // Wellenformen, darunter die Clipansicht (Teiler zum Ziehen), rechts die Tafelspalte mit Mischpult und Clip, unten die
  // Statuszeile. Echter Ton über die gemeinsame Musikdemo (lib/ton.svelte.js); ohne Ton läuft die Zeit weiter und die
  // Statuszeile nennt den Grund. Ansichten über ?seite=export und ?seite=kuerzel (Dialoge mit eigener Adresse).
  import { onMount } from 'svelte';
  import { DemoKit, prefs, setTheme, stepScale } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/atelier/registry';
  import {
    Button,
    ButtonGroup,
    Checkbox,
    ContextMenu,
    Dialog,
    EmptyState,
    FormRow,
    FormTable,
    Icon,
    IconButton,
    MenuBar,
    NumberField,
    OptionsBar,
    Panel,
    PanelDock,
    Progress,
    RadioGroup,
    Select,
    ShortcutList,
    Splitter,
    StatusBar,
    StatusDot,
    StatusItem,
    TextInput,
    Timeline,
    ToastStack,
    ToggleButton,
    WindowFrame,
    OPTION,
    LABEL,
    STATUS_VALUE,
  } from '@designkatalog/atelier';
  import design from '../../../design.json';
  import own from '../elements.json';
  import { DAUER, EXPORT_FORMATE, FORMAT, KUERZEL, RASTER, TAKTARTEN, programm, projektName, zeitText } from './data.js';
  import { projekt, verbindeTakt } from './lib/projekt.svelte.js';
  import { ausgabe, entsperren, verbindeTon } from './lib/ton.svelte.js';
  import Zeitanzeige from './parts/Zeitanzeige.svelte';
  import Mischpult from './parts/Mischpult.svelte';
  import Clipansicht from './parts/Clipansicht.svelte';
  import ClipTafel from './parts/ClipTafel.svelte';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'tonschnitt' }))];

  verbindeTakt();
  verbindeTon(projekt);

  // ---------- Fenster ----------
  let maximiert = $state(true);
  let fenster = $state(/** @type {'offen' | 'klein' | 'zu'} */ ('offen'));

  // ---------- Ansichten mit Adresse ----------
  const SEITEN = ['export', 'kuerzel'];
  let seite = $state('');
  let gepusht = false;
  const leseAdresse = () => {
    const s = new URLSearchParams(location.search).get('seite') ?? '';
    seite = SEITEN.includes(s) ? s : '';
  };
  /** @param {string} s */
  function oeffne(s) {
    if (seite === s) return;
    const url = new URL(location.href);
    url.searchParams.set('seite', s);
    history.pushState({ seite: s }, '', url);
    gepusht = true;
    seite = s;
  }
  function schliesseSeite() {
    if (!seite) return;
    if (gepusht) {
      gepusht = false;
      history.back();
      return;
    }
    const url = new URL(location.href);
    url.searchParams.delete('seite');
    history.replaceState({}, '', url);
    seite = '';
  }

  // ---------- Breiten und Höhen (Teiler) ----------
  const remPx = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  let tafelBreite = $state(416);
  let ansichtHoehe = $state(304);
  let tafelVorgabe = $state(416);
  let ansichtVorgabe = $state(304);

  // ---------- Meldungen und Export ----------
  /** @type {{ id: string, tone?: 'gut' | 'gefahr' | 'warn' | 'flieder' | 'info', title: string, text?: string }[]} */
  let meldungen = $state([]);
  /** @param {string} title @param {string} [text] @param {'gut' | 'warn' | 'info'} [tone] */
  const melde = (title, text, tone = 'gut') => (meldungen = [...meldungen, { id: crypto.randomUUID?.() ?? String(Date.now()), tone, title, text }]);

  let exportFormat = $state('wav');
  let exportBereich = $state('ganz');
  let exportName = $state(projektName);
  let normalisieren = $state(true);
  let exportLauf = $state(/** @type {number | null} */ (null));

  function exportieren() {
    schliesseSeite();
    exportLauf = 0;
  }
  $effect(() => {
    if (exportLauf === null) return;
    const takt = setInterval(() => {
      if (exportLauf === null) return;
      exportLauf = Math.min(100, exportLauf + 4);
      if (exportLauf >= 100) {
        const fmt = EXPORT_FORMATE.find((f) => f.value === exportFormat)?.label ?? '';
        const laenge = exportBereich === 'schleife' ? projekt.schleife.ende - projekt.schleife.start : DAUER;
        melde('Export fertig', `${exportName}.${exportFormat}, ${fmt}, ${zeitText(laenge, false)} lang.`);
        exportLauf = null;
      }
    }, 120);
    return () => clearInterval(takt);
  });

  // ---------- Befehle ----------
  function abspielen() {
    entsperren();
    projekt.umschalten();
  }
  function sichern() {
    projekt.sichern();
    melde('Gesichert', `${projektName} um ${projekt.gesichert} gesichert.`);
  }
  /** @param {-1 | 0 | 1} richtung */
  function schrift(richtung) {
    stepScale(richtung);
  }
  /** @param {-1 | 1} richtung */
  function zoome(richtung) {
    const stufen = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4];
    const i = Math.max(0, stufen.indexOf(projekt.zoom));
    projekt.zoom = stufen[Math.max(0, Math.min(stufen.length - 1, i + richtung))];
  }
  function stummGewaehlt() {
    const s = projekt.spur;
    if (s) projekt.setzeSpur(s, 'mute', !s.mute);
  }
  function soloGewaehlt() {
    const s = projekt.spur;
    if (s) projekt.setzeSpur(s, 'solo', !s.solo);
  }

  const BEFEHLE = /** @type {Record<string, () => void>} */ ({
    sichern,
    export: () => oeffne('export'),
    schliessen: () => schliesseFenster(),
    undo: () => projekt.rueckgaengig(),
    redo: () => projekt.wiederholen(),
    teilen: () => projekt.teilen(),
    bereich: () => projekt.bereichLoeschen(),
    loeschen: () => projekt.clipLoeschen(),
    links: () => projekt.verschiebe(-1),
    rechts: () => projekt.verschiebe(1),
    schleifeAusBereich: () => projekt.bereichAlsSchleife(),
    neueSpur: () => projekt.neueSpur(),
    stumm: stummGewaehlt,
    solo: soloGewaehlt,
    abspielen,
    anfang: () => projekt.anfang(),
    zurueck: () => projekt.springe(projekt.playhead - 5),
    vor: () => projekt.springe(projekt.playhead + 5),
    schleife: () => projekt.schleifeUmschalten(),
    aufnahme: () => {
      entsperren();
      projekt.aufnahmeUmschalten();
    },
    zoomPlus: () => zoome(1),
    zoomMinus: () => zoome(-1),
    clipansicht: () => (clipansichtZu = !clipansichtZu),
    tafeln: () => (tafelnZu = !tafelnZu),
    hell: () => setTheme('light'),
    dunkel: () => setTheme('dark'),
    system: () => setTheme('system'),
    schriftPlus: () => schrift(1),
    schriftMinus: () => schrift(-1),
    schriftNull: () => schrift(0),
    kuerzel: () => oeffne('kuerzel'),
  });

  let clipansichtZu = $state(false);
  let tafelnZu = $state(false);
  let menueOffen = $state(/** @type {string | null} */ (null));

  const menues = $derived([
    {
      label: 'Datei',
      items: [
        { id: 'sichern', label: 'Sichern', icon: 'floppy-disk', shortcut: '⌘S' },
        { id: 'export', label: 'Exportieren …', icon: 'file-export', shortcut: '⇧⌘E' },
        { type: 'separator' },
        { id: 'schliessen', label: 'Fenster schließen', icon: 'xmark', shortcut: '⌘W' },
      ],
    },
    {
      label: 'Bearbeiten',
      items: [
        { id: 'undo', label: projekt.undo.length ? `Rückgängig: ${projekt.undo.at(-1)?.label}` : 'Rückgängig', icon: 'rotate-left', shortcut: '⌘Z', disabled: !!projekt.grund.undo, reason: projekt.grund.undo },
        { id: 'redo', label: projekt.redo.length ? `Wiederholen: ${projekt.redo.at(-1)?.label}` : 'Wiederholen', icon: 'rotate-right', shortcut: '⇧⌘Z', disabled: !!projekt.grund.redo, reason: projekt.grund.redo },
        { type: 'separator' },
        { id: 'teilen', label: 'Am Abspielkopf teilen', icon: 'scissors', shortcut: '⌘T', disabled: !!projekt.grund.teilen, reason: projekt.grund.teilen },
        { id: 'bereich', label: 'Bereich löschen', icon: 'eraser', shortcut: '⌘X', disabled: !!projekt.grund.bereich, reason: projekt.grund.bereich },
        { id: 'schleifeAusBereich', label: 'Bereich als Schleife', icon: 'repeat', disabled: !!projekt.grund.bereich, reason: projekt.grund.bereich },
        { id: 'loeschen', label: 'Clip löschen', icon: 'trash-can', shortcut: '⌫', disabled: !!projekt.grund.loeschen, reason: projekt.grund.loeschen },
        { type: 'separator' },
        { id: 'links', label: 'Clip nach links', icon: 'arrow-left', shortcut: '⌥←', disabled: !!projekt.grund.loeschen, reason: projekt.grund.loeschen },
        { id: 'rechts', label: 'Clip nach rechts', icon: 'arrow-right', shortcut: '⌥→', disabled: !!projekt.grund.loeschen, reason: projekt.grund.loeschen },
      ],
    },
    {
      label: 'Spur',
      items: [
        { id: 'neueSpur', label: 'Neue Spur', icon: 'plus', shortcut: '⇧⌘N' },
        { type: 'separator' },
        { type: 'header', label: `Gewählt: ${projekt.spur?.name ?? ''}` },
        { id: 'stumm', label: 'Stumm', shortcut: 'M', checked: !!projekt.spur?.mute },
        { id: 'solo', label: 'Solo', shortcut: 'S', checked: !!projekt.spur?.solo },
      ],
    },
    {
      label: 'Transport',
      items: [
        { id: 'abspielen', label: projekt.playing ? 'Anhalten' : 'Abspielen', icon: projekt.playing ? 'pause' : 'play', shortcut: 'Leertaste' },
        { id: 'anfang', label: 'Zum Anfang', icon: 'backward-step', shortcut: 'Pos1' },
        { id: 'zurueck', label: '5 Sekunden zurück', icon: 'backward', shortcut: '←' },
        { id: 'vor', label: '5 Sekunden vor', icon: 'forward', shortcut: '→' },
        { type: 'separator' },
        { id: 'schleife', label: 'Schleife', shortcut: 'L', checked: projekt.schleife.an },
        { id: 'aufnahme', label: 'Aufnahme', shortcut: 'R', checked: projekt.recording },
      ],
    },
    {
      label: 'Ansicht',
      items: [
        { id: 'zoomPlus', label: 'Vergrößern', icon: 'magnifying-glass-plus', shortcut: '⌘+', disabled: projekt.zoom >= 4, reason: 'Größte Zoomstufe erreicht' },
        { id: 'zoomMinus', label: 'Verkleinern', icon: 'magnifying-glass-minus', shortcut: '⌘-', disabled: projekt.zoom <= 0.25, reason: 'Kleinste Zoomstufe erreicht' },
        { type: 'separator' },
        { id: 'clipansicht', label: 'Clipansicht', checked: !clipansichtZu },
        { id: 'tafeln', label: 'Tafelspalte', checked: !tafelnZu },
        { type: 'separator' },
        { type: 'header', label: 'Darstellung' },
        { id: 'hell', label: 'Hell', radio: true, checked: prefs.theme === 'light' },
        { id: 'dunkel', label: 'Dunkel', radio: true, checked: prefs.theme === 'dark' },
        { id: 'system', label: 'System', radio: true, checked: prefs.theme === 'system' },
        { id: 'schriftPlus', label: 'Schrift größer', icon: 'plus', shortcut: '⌥⌘+' },
        { id: 'schriftMinus', label: 'Schrift kleiner', icon: 'minus', shortcut: '⌥⌘-' },
        { id: 'schriftNull', label: 'Schrift normal', icon: 'text-height', shortcut: '⌥⌘0' },
      ],
    },
    {
      label: 'Hilfe',
      items: [{ id: 'kuerzel', label: 'Tastenkürzel', icon: 'keyboard', shortcut: '⌘/' }],
    },
  ]);

  /** @param {string} _menu @param {{ id?: string }} eintrag */
  function waehle(_menu, eintrag) {
    if (eintrag.id) BEFEHLE[eintrag.id]?.();
  }

  // Kontextmenü der Zeitleiste
  const kontext = $derived([
    { type: 'header', label: projekt.gewaehlt ? `Clip: ${projekt.gewaehlt.clip.name}` : `Spur: ${projekt.spur?.name ?? ''}` },
    { id: 'teilen', label: 'Am Abspielkopf teilen', icon: 'scissors', shortcut: '⌘T', disabled: !!projekt.grund.teilen, reason: projekt.grund.teilen },
    { id: 'loeschen', label: 'Clip löschen', icon: 'trash-can', shortcut: '⌫', disabled: !!projekt.grund.loeschen, reason: projekt.grund.loeschen },
    { id: 'links', label: 'Nach links', icon: 'arrow-left', shortcut: '⌥←', disabled: !!projekt.grund.loeschen, reason: projekt.grund.loeschen },
    { id: 'rechts', label: 'Nach rechts', icon: 'arrow-right', shortcut: '⌥→', disabled: !!projekt.grund.loeschen, reason: projekt.grund.loeschen },
    { type: 'separator' },
    { id: 'stumm', label: 'Spur stumm', shortcut: 'M', checked: !!projekt.spur?.mute },
    { id: 'solo', label: 'Spur solo', shortcut: 'S', checked: !!projekt.spur?.solo },
    { id: 'neueSpur', label: 'Neue Spur', icon: 'plus', shortcut: '⇧⌘N' },
  ]);

  /**
   * Einen Clip wählen, für den das Kontextmenü gilt; ein Bereich der Clipansicht gilt dann nicht mehr. Die Zeitleiste
   * meldet den Clip (onclipcontext), bevor das umgebende Kontextmenü seine Einträge liest.
   * @param {string} id
   */
  function clipKontext(id) {
    projekt.clipId = id;
    projekt.bereich = null;
  }

  /** Gesperrter Menüeintrag per Kürzel: Grund in der Statuszeile @param {string} _menu @param {{ label?: string, reason?: string }} eintrag */
  function gesperrt(_menu, eintrag) {
    projekt.melde(`${eintrag.label}: ${eintrag.reason ?? 'gerade nicht möglich'}`, 'warn');
  }

  // ---------- Tastatur ----------
  // Die Kürzel der Menüs führt die Menüleiste selbst aus (shortcuts). Hier bleiben nur Leertaste und Pos1, die als
  // Wort im Menü stehen und keinen Tastendruck in Menüschreibweise haben.
  /** @param {EventTarget | null} ziel */
  const istFeld = (ziel) => ziel instanceof HTMLElement && !!ziel.closest('input, textarea, select, [contenteditable="true"]');
  /** Knöpfe und Verweise lösen mit der Leertaste selbst aus @param {EventTarget | null} ziel */
  const istKnopf = (ziel) => ziel instanceof HTMLElement && !!ziel.closest('button, a[href], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]');
  /** Gruppen, die Pos1 selbst brauchen @param {EventTarget | null} ziel */
  const brauchtPos1 = (ziel) =>
    ziel instanceof HTMLElement &&
    !!ziel.closest('[role="toolbar"], [role="menu"], [role="menubar"], [role="radiogroup"], [role="tablist"], [role="slider"], [role="separator"], [role="listbox"]');

  /** @param {KeyboardEvent} e */
  function tasten(e) {
    if (fenster !== 'offen' || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    if (istFeld(e.target) || seite || menueOffen) return;
    if (e.key === ' ' && !istKnopf(e.target)) {
      e.preventDefault();
      BEFEHLE.abspielen();
    } else if (e.key === 'Home' && !brauchtPos1(e.target)) {
      e.preventDefault();
      BEFEHLE.anfang();
    }
  }

  // ---------- Fensterknöpfe ----------
  function schliesseFenster() {
    projekt.playing = false;
    projekt.recording = false;
    fenster = 'zu';
  }

  onMount(() => {
    const r = remPx();
    tafelVorgabe = tafelBreite = Math.round(26 * r);
    ansichtVorgabe = ansichtHoehe = Math.round(19 * r);
    // Startansicht: Musik gewählt, Abspielkopf im ersten Clip, ein Bereich in der Clipansicht
    const musik = projekt.spuren[0].clips[0];
    projekt.clipId = musik.id;
    projekt.springe(42.5);
    projekt.bereich = { start: 58, ende: 71.5 };
    leseAdresse();
    const zurueck = () => {
      gepusht = false;
      leseAdresse();
    };
    addEventListener('popstate', zurueck);
    return () => removeEventListener('popstate', zurueck);
  });

  const statusTon = $derived(
    ausgabe.stoerung
      ? { tone: /** @type {const} */ ('warn'), text: 'Ohne Ton' }
      : ausgabe.klingt
        ? { tone: /** @type {const} */ ('gut'), text: 'Ton läuft' }
        : { tone: /** @type {const} */ ('aus'), text: 'Ton bereit' },
  );
  const schleifeGrund = $derived(projekt.schleife.an ? undefined : 'Erst die Schleife einschalten (L)');
</script>

<svelte:window onkeydown={tasten} />

<DemoKit
  title="{design.name} · Ton-Schnitt"
  version="v{design.version}-{design.id}"
  catalogHref="../../../{design.bereich ?? 'web'}/{design.slug}/"
  viewerHref="../../../ansicht/{design.slug}/tonschnitt/"
  darkClass={design.darkClass}
  {elements}
/>

<div class={['fixed inset-0 flex flex-col overflow-hidden bg-at-leiste text-at-basis text-at-text', !maximiert && fenster === 'offen' && 'p-at-l12']}>
  {#if fenster === 'offen'}
    <WindowFrame
      title="{projektName} - {programm}"
      app={programm}
      appIcon="wave-square"
      bind:maximized={maximiert}
      onminimize={() => (fenster = 'klein')}
      onclose={schliesseFenster}
      class="min-h-0 flex-1"
    >
      <MenuBar menus={menues} bind:open={menueOffen} shortcuts onselect={waehle} onblocked={gesperrt} label="Menüleiste Ton-Schnitt">
        {#snippet start()}
          <IconButton label="Rückgängig" icon="rotate-left" shortcut="⌘Z" disabled={!!projekt.grund.undo} reason={projekt.grund.undo ?? undefined} onclick={() => projekt.rueckgaengig()} />
          <IconButton label="Wiederholen" icon="rotate-right" shortcut="⇧⌘Z" disabled={!!projekt.grund.redo} reason={projekt.grund.redo ?? undefined} onclick={() => projekt.wiederholen()} />
        {/snippet}
        {#snippet end()}
          <span class="inline-flex items-center gap-at-l5 whitespace-nowrap text-at-text-3" title="Zuletzt gesichert um {projekt.gesichert}">
            <Icon name="cloud-arrow-up" class="text-at-gut" />Gesichert <span class="font-at-zahl">{projekt.gesichert}</span>
          </span>
          <Button variant="primary" icon="file-export" onclick={() => oeffne('export')} loading={exportLauf !== null} loadingLabel="Export läuft">Exportieren</Button>
        {/snippet}
      </MenuBar>

      <OptionsBar tool="Transport" icon="sliders" place="browser" placeTitle="Schnitt und Mischung rechnen im Browser">
        <ButtonGroup joined label="Transport">
          <Button size="sm" icon="backward-step" aria-label="Zum Anfang" title="Zum Anfang (Pos1)" onclick={() => projekt.anfang()} />
          <Button size="sm" icon="backward" aria-label="5 Sekunden zurück" title="5 Sekunden zurück (←)" onclick={() => projekt.springe(projekt.playhead - 5)} />
          <Button size="sm" icon="forward" aria-label="5 Sekunden vor" title="5 Sekunden vor (→)" onclick={() => projekt.springe(projekt.playhead + 5)} />
        </ButtonGroup>
        <Button variant="primary" icon={projekt.playing ? 'pause' : 'play'} onclick={abspielen} title="Leertaste">{projekt.playing ? 'Anhalten' : 'Abspielen'}</Button>
        <ToggleButton pressed={projekt.recording} onchange={() => BEFEHLE.aufnahme()} title="Aufnahme: schneidet die Summe auf der Spur Mitschnitt mit (R)" aria-label="Aufnahme">
          <Icon name="circle" class="text-at-gefahr" />Aufnahme
        </ToggleButton>
        <ToggleButton pressed={projekt.schleife.an} icon="repeat" onchange={() => projekt.schleifeUmschalten()} title="Schleife {zeitText(projekt.schleife.start)} bis {zeitText(projekt.schleife.ende)} (L)">Schleife</ToggleButton>
        <Zeitanzeige />
        <span class={OPTION}>
          <NumberField label="Tempo" bind:value={projekt.tempo} unit="BPM" min={40} max={240} step={1} vorgabe={96} width="b70" />
        </span>
        <span class={OPTION}>
          <span class={LABEL}>Takt:</span>
          <Select label="Taktart" bind:value={projekt.taktart} options={TAKTARTEN} width="frei" />
        </span>
        <span class={OPTION}>
          <span class={LABEL}>Raster:</span>
          <Select label="Raster zum Verschieben" bind:value={projekt.raster} options={RASTER} width="frei" />
        </span>
      </OptionsBar>

      <div class="flex min-h-0 flex-1">
        <main class="flex min-h-0 min-w-0 flex-1 flex-col bg-at-grund" aria-label="Spuren und Clipansicht">
          <div class="flex min-h-0 flex-1 flex-col">
            <ContextMenu items={kontext} label="Zeitleiste" onselect={(e) => e.id && BEFEHLE[e.id]?.()} class="flex min-h-0 flex-1 flex-col">
              <Timeline
                bind:tracks={projekt.spuren}
                duration={DAUER}
                bind:playhead={projekt.playhead}
                bind:zoom={projekt.zoom}
                bind:selected={projekt.clipId}
                follow={projekt.playing}
                onselect={() => (projekt.bereich = null)}
                onclipcontext={clipKontext}
                label="Zeitleiste {projektName}"
                class="min-h-0 flex-1 border-0"
              />
            </ContextMenu>
          </div>
          {#if !clipansichtZu}
            <Splitter orientation="horizontal" reverse label="Höhe der Clipansicht" bind:size={ansichtHoehe} min={120} max={560} vorgabe={ansichtVorgabe} />
            <div class="flex min-h-0 flex-none flex-col" style:height="{ansichtHoehe}px">
              <Panel title="Clipansicht" bind:collapsed={clipansichtZu} class="h-full" bodyClass="flex-1">
                {#snippet children()}<Clipansicht />{/snippet}
              </Panel>
            </div>
          {/if}
        </main>

        {#if !tafelnZu}
          <Splitter label="Breite der Tafelspalte" reverse bind:size={tafelBreite} min={260} max={720} vorgabe={tafelVorgabe} />
          <div class="flex min-h-0" style:--at-b-tafel="{tafelBreite}px">
            <PanelDock symbols={[]} bind:collapsed={tafelnZu} label="Tafeln">
              <Panel title="Mischpult" collapsible={false}>
                {#snippet children()}<Mischpult />{/snippet}
              </Panel>
              <Panel tabs={[{ id: 'clip', label: 'Clip' }, { id: 'projekt', label: 'Projekt' }]} grow>
                {#snippet children(ansicht)}<ClipTafel {ansicht} />{/snippet}
              </Panel>
            </PanelDock>
          </div>
        {:else}
          <PanelDock symbols={[]} bind:collapsed={tafelnZu} label="Tafeln" />
        {/if}
      </div>

      <StatusBar message={projekt.meldung} messageTone={projekt.meldungTon} onmessageend={() => (projekt.meldung = '')}>
        <StatusItem icon={projekt.recording ? 'circle' : projekt.playing ? 'play' : 'pause'} tone={projekt.recording ? 'gefahr' : 'normal'}>
          {projekt.recording ? 'Aufnahme' : projekt.playing ? 'Wiedergabe' : 'Angehalten'}
          <span class={STATUS_VALUE}>{zeitText(projekt.playhead)}</span>
        </StatusItem>
        <StatusItem prio="mittel">
          <span class={STATUS_VALUE}>{FORMAT.rate} kHz · {FORMAT.bits} Bit</span>
        </StatusItem>
        <StatusItem prio="nebensache">
          Spuren <span class={STATUS_VALUE}>{projekt.spuren.length}</span> Clips <span class={STATUS_VALUE}>{projekt.anzahlClips}</span>
        </StatusItem>
        <StatusItem prio="mittel">
          {#if projekt.gewaehlt}
            Gewählt: {projekt.gewaehlt.clip.name}
            <span class={STATUS_VALUE}>{zeitText(projekt.gewaehlt.clip.start)} bis {zeitText(projekt.gewaehlt.clip.start + projekt.gewaehlt.clip.length)}</span>
          {:else}
            Spur: {projekt.spur?.name}
          {/if}
        </StatusItem>
        {#if projekt.schleife.an}
          <StatusItem icon="repeat" prio="nebensache">
            Schleife <span class={STATUS_VALUE}>{zeitText(projekt.schleife.start)} bis {zeitText(projekt.schleife.ende)}</span>
          </StatusItem>
        {/if}
        {#if exportLauf !== null}
          <StatusItem icon="file-export">
            <Progress layout="zeile" label="Export" value={exportLauf} tone="akzent" />
          </StatusItem>
        {/if}
        {#snippet end()}
          <StatusItem tone={statusTon.tone === 'warn' ? 'warn' : 'normal'} title={ausgabe.stoerung || ausgabe.titel}>
            <StatusDot tone={statusTon.tone}>{statusTon.text}</StatusDot>
            {#if ausgabe.stoerung}<span class="whitespace-normal">{ausgabe.stoerung}</span>{/if}
          </StatusItem>
        {/snippet}
      </StatusBar>
    </WindowFrame>
  {:else if fenster === 'klein'}
    <div class="grid flex-1 place-items-center text-at-text-3">
      <p>{programm} ist abgelegt.</p>
    </div>
    <div class="flex h-at-optionen items-center gap-at-l6 bg-at-flaeche px-at-l8 shadow-[0_-1px_0_var(--at-rand)]">
      <Button icon="wave-square" onclick={() => (fenster = 'offen')}>{projektName} - {programm}</Button>
    </div>
  {:else}
    <div class="grid flex-1 place-items-center">
      <EmptyState icon="wave-square" title="Fenster geschlossen" text="{projektName} ist gesichert. Das Projekt lässt sich wieder öffnen.">
        {#snippet action()}<Button variant="primary" icon="folder-open" onclick={() => (fenster = 'offen')}>{projektName} öffnen</Button>{/snippet}
      </EmptyState>
    </div>
  {/if}
</div>

<Dialog open={seite === 'export'} title="Exportieren" size="standard" onclose={schliesseSeite} onconfirm={exportieren}>
  <FormTable labelWidth="dialog" gap="dialog">
    <FormRow label="Name">
      {#snippet children({ id })}<TextInput {id} bind:value={exportName} />{/snippet}
    </FormRow>
    <FormRow label="Format">
      {#snippet children({ id })}<Select {id} size="md" bind:value={exportFormat} options={EXPORT_FORMATE} />{/snippet}
    </FormRow>
    <FormRow label="Bereich" group align="start">
      {#snippet children()}
        <RadioGroup
          label="Bereich"
          bind:value={exportBereich}
          options={[
            { value: 'ganz', label: 'Ganzes Projekt', hint: zeitText(DAUER, false) },
            { value: 'schleife', label: 'Nur die Schleife', hint: `${zeitText(projekt.schleife.start)} bis ${zeitText(projekt.schleife.ende)}`, disabled: !projekt.schleife.an, reason: schleifeGrund },
          ]}
        />
      {/snippet}
    </FormRow>
    <FormRow label="" group>
      {#snippet children()}<Checkbox label="Auf -1 dB normalisieren" bind:checked={normalisieren} />{/snippet}
    </FormRow>
  </FormTable>
  {#snippet footer()}
    <Button onclick={schliesseSeite}>Abbrechen</Button>
    <Button variant="primary" icon="file-export" onclick={exportieren}>Exportieren</Button>
  {/snippet}
</Dialog>

<Dialog open={seite === 'kuerzel'} title="Tastenkürzel" size="kuerzel" onclose={schliesseSeite}>
  <ShortcutList groups={KUERZEL} />
</Dialog>

<ToastStack items={meldungen} ondismiss={(id) => (meldungen = meldungen.filter((m) => m.id !== id))} />
