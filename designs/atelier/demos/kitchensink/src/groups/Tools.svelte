<script>
  import {
    NumberField,
    Divider,
    Icon,
    Surface,
    HEADLINE,
    Toolbar,
    OptionsBar,
    ToolPalette,
    Panel,
    PanelDock,
    Inspector,
    Adjustments,
    ColorPicker,
    ColorSwatch,
    ColorPair,
    Swatches,
    Ruler,
    RulerFrame,
    IconButton,
    Button,
    ToggleButton,
    Select,
    Checkbox,
    Slider,
    SliderRow,
    FormRow,
    ReferencePoint,
    Dimensions,
    AngleField,
    InputGroup,
    Segmented,
    Badge,
    Popover,
    Curves,
    Levels,
    OPTION,
  } from '@designkatalog/atelier';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import Specimen from '../Specimen.svelte';

  const caption = 'text-at-status text-at-text-3';
  let x = $state(612);
  let y = $state(400);
  let breite = $state(100);
  let winkel = $state(0);
  let deckkraft = $state(100);
  let radius = $state(4.5);
  let helligkeit = $state(12);
  let meldung = $state('');

  // Werkzeugleiste
  let gewaehlt = $state('');
  let rasterAn = $state(false);

  // Optionsleiste
  let pinselGroesse = $state(18);
  let pinselModus = $state('normal');
  let pinselDeckkraft = $state(100);
  let laeuft = $state(false);
  let fortschritt = $state(45);

  // Werkzeugpalette
  const werkzeuge = [
    { id: 'verschieben', gap: true, tools: [{ id: 'verschieben', label: 'Verschieben', icon: 'arrows-up-down-left-right', key: 'V' }] },
    { id: 'auswahl', tools: [{ id: 'rechteck', label: 'Rechteckauswahl', icon: 'square', iconVariant: 'regular', key: 'M' }, { id: 'lasso', label: 'Lasso', icon: 'draw-polygon', key: 'O' }] },
    { id: 'zuschneiden', gap: true, tools: [{ id: 'zuschneiden', label: 'Zuschneiden', icon: 'crop-simple', key: 'C' }] },
    { id: 'pipette', tools: [{ id: 'pipette', label: 'Pipette', icon: 'eye-dropper', key: 'I' }] },
    { id: 'pinsel', tools: [{ id: 'pinsel', label: 'Pinsel', icon: 'paintbrush', key: 'B' }] },
    { id: 'stempel', tools: [{ id: 'stempel', label: 'Stempel', icon: 'stamp', key: 'S' }] },
    { id: 'radierer', tools: [{ id: 'radierer', label: 'Radierer', icon: 'eraser', key: 'E' }] },
    { id: 'maske', gap: true, tools: [{ id: 'maske', label: 'Maske', icon: 'mask', key: 'Q' }] },
    { id: 'fuellen', tools: [{ id: 'verlauf', label: 'Verlauf und Muster', icon: 'fill-drip', key: 'G' }] },
    { id: 'text', tools: [{ id: 'text', label: 'Text', icon: 'font', key: 'T' }] },
    { id: 'form', gap: true, tools: [{ id: 'form', label: 'Form', icon: 'shapes', key: 'U' }, { id: 'pfeil', label: 'Pfeil', icon: 'arrow-right-long', key: 'A' }] },
    {
      id: 'ki',
      gap: true,
      tools: [
        { id: 'ki-pinsel', label: 'KI-Pinsel', icon: 'wand-magic', key: 'J', leitstelle: true },
        { id: 'anweisung', label: 'Per Anweisung bearbeiten', icon: 'wand-magic-sparkles', leitstelle: true },
        { id: 'ausfuellen', label: 'Ausfüllen und Erweitern', icon: 'fill', leitstelle: true, disabled: true, reason: 'Erst eine Auswahl ziehen' },
      ],
    },
    { id: 'hand', tools: [{ id: 'hand', label: 'Hand', icon: 'hand', key: 'H' }] },
    { id: 'zoom', tools: [{ id: 'zoom', label: 'Zoom', icon: 'magnifying-glass', key: 'Z' }] },
  ];
  /** @type {Record<string, string>} */
  const werkzeugName = Object.fromEntries(werkzeuge.flatMap((g) => g.tools.map((t) => [t.id, t.label])));
  let werkzeug = $state('verschieben');
  let vorn = $state('#e8590c');
  let hinten = $state('#ffffff');
  let maskenmodus = $state(false);
  let nochmal = $state(0);

  // Tafel
  let tafel1 = $state('navigator');
  let tafel2 = $state('ebenen');
  let zu = $state(false);
  let menueWahl = $state('');
  const tafelmenue = [
    { id: 'schliessen', label: 'Schließen' },
    { id: 'gruppe', label: 'Reitergruppe schließen' },
    { id: 'loesen', label: 'Palette lösen (schweben)' },
    { id: 'symbol', label: 'Einklappen zu Symbol' },
    { type: 'separator' },
    { id: 'merken', label: 'Anordnung im Profil merken', disabled: true, reason: 'Nicht im Profil Redaktion' },
  ];
  let deckkraftE = $state(100);
  let flaecheE = $state(100);

  // Tafelspalte
  let dockZu = $state(false);
  let dockOffen = $state('');
  let dockBreite = $state(240);
  const DOCK_BREITEN = [
    { value: '240', label: '240 px' },
    { value: '280', label: '280 px' },
    { value: '320', label: '320 px' },
  ];
  const symbole = [
    { id: 'farbe', label: 'Farbe', icon: 'palette' },
    { id: 'farbfelder', label: 'Farbfelder', icon: 'swatchbook' },
    { id: 'zeichen', label: 'Zeichen', icon: 'font' },
  ];
  let fF = $state(22);
  let fS = $state(95);
  let fH = $state(91);

  // Eigenschaften
  let modus = $state('ebene');
  let bezug = $state('mitte');
  let lx = $state(612);
  let ly = $state(400);
  let bb = $state(100);
  let bh = $state(100);
  let drehen = $state(0);
  let rahmen = $state(true);
  let belichtung = $state(0);
  let kontrast = $state(12);
  let neueEbene = $state('');
  // Kurve und Tonwerte
  const huegel = (/** @type {number[]} */ mitten, /** @type {number} */ breite) =>
    Array.from({ length: 64 }, (_, i) => mitten.reduce((s, m, k) => s + Math.exp(-(((i - m) / breite) ** 2)) * (k === 1 ? 1.2 : 1), 0.04));
  const histo = { rgb: huegel([18, 50], 7), rot: huegel([24, 54], 6), gruen: huegel([14, 44], 8), blau: huegel([8, 30], 9) };
  let kurve = $state({ rgb: /** @type {[number, number][]} */ ([[0, 0], [60, 48], [180, 196], [255, 255]]), rot: [[0, 0], [255, 255]], gruen: [[0, 0], [255, 255]], blau: [[0, 0], [255, 255]] });
  let kanal = $state('rgb');
  let pipette = $state('');
  let tonwerte = $state({ schwarz: 20, gamma: 1.08, weiss: 240, ausSchwarz: 0, ausWeiss: 255 });
  const pipettenName = { schwarz: 'Schwarzpunkt', grau: 'Graupunkt', weiss: 'Weißpunkt', punkt: 'Punkt im Bild', zeichnen: 'Frei zeichnen' };
  const korrekturName = { licht: 'Licht', farbe: 'Farbe', stile: 'Stile', kurve: 'Gradationskurve', tonwerte: 'Tonwertkorrektur', schaerfe: 'Schärfe' };

  // Farbe
  let farbe = $state('#E8590C');
  let farbeOffen = $state(true);
  let feldOffen = $state(false);
  let optFarbe = $state('#E8590C');
  let farbeAbgelegt = $state('');
  const zuletzt = [
    { color: '#E8590C', name: 'Orange' },
    { color: '#FFFFFF', name: 'Weiß' },
    { color: '#000000', name: 'Schwarz' },
    { color: '#2EC4D6', name: 'Cyan' },
    { color: '#F0A34A', name: 'Bernstein' },
    { color: '#8F7BFF', name: 'Flieder' },
    { color: '#22A36A', name: 'Grün' },
    { color: '#C8243F', name: 'Rot' },
    { color: '#3A7DFF', name: 'Blau' },
    { color: '#86868E', name: 'Grau' },
  ];
  const farbfelder = [
    ...zuletzt,
    { color: '#FFD43B', name: 'Gelb' },
    { color: '#5C3A1E', name: 'Braun' },
    { color: '#1F1F22', name: 'Tiefgrau' },
    { color: '#ECECEE', name: 'Hellgrau' },
    { color: '#E64980', name: 'Magenta' },
    { color: '#0B7A52', name: 'Tannengrün' },
  ];
  let feldFarbe = $state('#E8590C');
  let feldHinten = $state('');

  // Lineal
  let zoom = $state(0.62);
  let zeigerX = $state(/** @type {number | null} */ (380));
  let neueLinie = $state(/** @type {number | null} */ (null));
  let hilfslinien = $state([
    { id: 'a', axis: /** @type {'x'} */ ('x'), px: 600 },
    { id: 'b', axis: /** @type {'y'} */ ('y'), px: 315 },
  ]);
</script>

<Specimen id="atelier/number-field">
  <div class="space-y-5 pb-8">
    <div>
      <p class={[HEADLINE, 'mb-2']}>In der Optionsleiste</p>
      <div class="flex min-h-at-optionen flex-wrap items-center gap-x-at-l10 gap-y-at-l4 bg-at-leiste px-at-l8 py-at-l4 shadow-[0_1px_0_var(--at-rand)]">
        <span class="inline-flex items-center gap-at-l6 font-semibold"><Icon name="arrows-up-down-left-right" />Verschieben</span>
        <Divider orientation="vertical" />
        <NumberField label="X:" bind:value={x} unit="px" min={-5000} max={5000} vorgabe={0} width="b62" onmessage={(t) => (meldung = t)} />
        <NumberField label="Y:" bind:value={y} unit="px" min={-5000} max={5000} vorgabe={0} width="b62" onmessage={(t) => (meldung = t)} />
        <NumberField label="B:" bind:value={breite} unit="%" min={1} max={1000} vorgabe={100} width="b62" />
        <NumberField label="Drehen:" bind:value={winkel} unit="°" min={-180} max={180} vorgabe={0} width="b50" />
      </div>
      <p class={['mt-1', caption]}>Lage: <span class="font-at-zahl">{x} · {y}</span> px · Größe <span class="font-at-zahl">{breite}</span> % · Drehen <span class="font-at-zahl">{winkel}</span>° {#if meldung}· Letzte Meldung: {meldung}{/if}</p>
    </div>
    <div class="flex flex-wrap items-start gap-10">
      <Surface class="w-at-tafel max-w-full px-at-l8 py-at-l6">
        <p class={[HEADLINE, 'mb-2']}>Reglerzeile, Beschriftung als Zelle</p>
        <div class="grid grid-cols-[var(--at-b-bez)_minmax(0,1fr)] items-center gap-x-at-l8 gap-y-at-l4">
          <NumberField contents label="Deckkraft" bind:value={deckkraft} unit="%" min={0} max={100} vorgabe={100} width="b48" />
          <NumberField contents label="Radius" bind:value={radius} unit="px" min={0} max={250} step={0.1} vorgabe={4} width="b54" />
          <NumberField contents label="Helligkeit" bind:value={helligkeit} min={-100} max={100} vorgabe={0} width="b48" />
        </div>
      </Surface>
      <div class="flex flex-col items-start gap-at-l12">
        <span class="flex flex-col items-start gap-at-l4"><NumberField label="Deckkraft:" value={140} unit="%" min={0} max={100} width="b48" error="Nur Zahlen von 0 bis 100" /><span class="h-6"></span><span class={caption}>Fehler: getönter Grund und Grund darunter</span></span>
        <span class="flex flex-col items-start gap-at-l4"><NumberField label="Fläche:" value={100} unit="%" min={0} max={100} width="b48" disabled reason="Nur für Pixelebenen" /><span class={caption}>gesperrt, Grund bei Überfahren und Fokus</span></span>
      </div>
    </div>
    <p class="text-at-status text-at-text-2">Am Namen ziehen (Umschalt zehnfach, Wahltaste fein), Doppelklick setzt die Vorgabe; im Feld Pfeile ±1, Umschalt ±10, Bild hoch und runter ein Zehntel, Pos1 und Ende die Grenzen, Esc verwirft.</p>
  </div>
</Specimen>

<Specimen id="atelier/toolbar">
  <div class="space-y-5">
    <div>
      <p class={[HEADLINE, 'mb-2']}>leiste · Pfeile wandern durch die Knöpfe</p>
      <Toolbar label="Dateiverwaltung">
        <span class="flex gap-at-l1"><IconButton label="Zurück" icon="arrow-left" onclick={() => (gewaehlt = 'Zurück')} /><IconButton label="Vor" icon="arrow-right" disabled reason="Kein weiterer Ordner" /></span>
        <Divider orientation="vertical" class="mx-0" />
        <span class={OPTION}><span class="at-beschriftung">Ansicht:</span><Segmented label="Ansicht" iconOnly value="symbole" options={[{ value: 'symbole', label: 'Symbole', icon: 'table-cells-large' }, { value: 'liste', label: 'Liste', icon: 'list' }, { value: 'spalten', label: 'Spalten', icon: 'table-columns' }]} /></span>
        <ToggleButton bind:pressed={rasterAn} icon="border-all">Raster</ToggleButton>
        <span class="ml-auto"><Button size="sm" icon="folder-plus" onclick={() => (gewaehlt = 'Neuer Ordner')}>Neuer Ordner</Button></span>
      </Toolbar>
    </div>
    <div class="flex flex-wrap items-start gap-10">
      <div class="w-at-tafel max-w-full">
        <p class={[HEADLINE, 'mb-2']}>fuss · Tafelfuß</p>
        <Toolbar label="Ebenen: Befehle" variant="fuss">
          <IconButton label="Ebenen verbinden" icon="link" onclick={() => (gewaehlt = 'Ebenen verbinden')} />
          <IconButton label="Ebenenmaske" icon="mask" onclick={() => (gewaehlt = 'Ebenenmaske')} />
          <IconButton label="Neue Einstellungsebene" icon="circle-half-stroke" onclick={() => (gewaehlt = 'Neue Einstellungsebene')} />
          <IconButton label="Neue Gruppe" icon="folder" iconVariant="regular" shortcut="⌘G" onclick={() => (gewaehlt = 'Neue Gruppe')} />
          <IconButton label="Neue Ebene" icon="square-plus" iconVariant="regular" shortcut="⇧⌘N" onclick={() => (gewaehlt = 'Neue Ebene')} />
          <IconButton label="Ebene löschen" icon="trash-can" iconVariant="regular" disabled reason="Die Hintergrundebene ist gesperrt" />
        </Toolbar>
      </div>
      <div>
        <p class={[HEADLINE, 'mb-2']}>frei · ohne Fläche</p>
        <Toolbar label="Ausrichten" variant="frei">
          {#each [['align-left', 'Links'], ['align-center', 'Mitte'], ['align-right', 'Rechts']] as [icon, name] (icon)}<IconButton variant="klein" label={name} {icon} onclick={() => (gewaehlt = name)} />{/each}
        </Toolbar>
      </div>
      <div class="w-56">
        <p class={[HEADLINE, 'mb-2']}>schmal: bricht um</p>
        <Toolbar label="Schmal">
          <Button size="sm" icon="rotate-left">Zurücksetzen</Button><Button size="sm" icon="eye">Vorher</Button><Button size="sm" icon="arrow-turn-down">Beschränken</Button>
        </Toolbar>
      </div>
    </div>
    <p class="text-at-status text-at-text-3">Zuletzt: {gewaehlt || 'nichts'} · Raster {rasterAn ? 'an' : 'aus'}</p>
  </div>
</Specimen>

<Specimen id="atelier/options-bar" bleed>
  <div class="space-y-3 py-6">
    <OptionsBar tool="Verschieben" icon="arrows-up-down-left-right">
      <span class={OPTION}><span class="at-beschriftung">Automatisch wählen:</span><Select label="Automatisch wählen" value="ebene" width="frei" options={[{ value: 'ebene', label: 'Ebene' }, { value: 'gruppe', label: 'Gruppe' }]} /></span>
      <ReferencePoint value="mitte" />
      <span class={OPTION}><NumberField label="X:" value={612} unit="px" min={-5000} max={5000} width="b62" /><NumberField label="Y:" value={400} unit="px" min={-5000} max={5000} width="b62" /></span>
      <Dimensions width={100} height={100} unit="%" />
      <AngleField value={0} />
      <Checkbox label="Transformationsrahmen" checked />
    </OptionsBar>
    <OptionsBar tool="Pinsel" icon="paintbrush">
      <span class={OPTION}><span class="at-beschriftung">Größe:</span><NumberField label="Größe" showLabel={false} bind:value={pinselGroesse} unit="px" min={1} max={500} width="b46" /></span>
      <span class={OPTION}><span class="at-beschriftung">Modus:</span><Select label="Modus" bind:value={pinselModus} width="frei" options={[{ value: 'normal', label: 'Normal' }, { value: 'multiplizieren', label: 'Multiplizieren' }]} /></span>
      <span class={OPTION}><span class="at-beschriftung">Deckkraft:</span><Slider label="Deckkraft" length="optionen" bind:value={pinselDeckkraft} unit="%" vorgabe={100} /><NumberField label="Deckkraft" showLabel={false} bind:value={pinselDeckkraft} unit="%" min={0} max={100} width="b46" /></span>
      <span class={OPTION}><span class="at-beschriftung">Farbe:</span><ColorSwatch color={vorn} name="Vordergrundfarbe" /></span>
    </OptionsBar>
    <OptionsBar tool="KI-Pinsel" icon="wand-magic" place="leitstelle" placeTitle="Fähigkeit bild_bearbeiten">
      <span class={OPTION}><span class="at-beschriftung">Anweisung:</span><InputGroup label="Anweisung" width="b320" placeholder="frei lassen: passend zur Umgebung" /></span>
      {#snippet end()}
        {#if laeuft}
          <span class="inline-flex items-center gap-at-l6 text-at-flieder"><Icon name="spinner" spin />läuft <span class="font-at-zahl">{fortschritt} %</span></span>
          <Button size="sm" onclick={() => (laeuft = false)}>Abbrechen</Button>
        {:else}
          <Button variant="primary" icon="paper-plane" onclick={() => (laeuft = true)}>Auftrag an die Leitstelle</Button>
        {/if}
      {/snippet}
    </OptionsBar>
    <OptionsBar tool="Ausfüllen und Erweitern" icon="fill" place="leitstelle" note="Erst eine Auswahl ziehen, dann füllt die Leitstelle sie passend." />
    <div class="w-[34rem] max-w-full">
      <OptionsBar tool="Text" icon="font">
        <span class={OPTION}><span class="at-beschriftung">Schrift:</span><Select label="Schrift" value="barlow" width="b120" options={[{ value: 'barlow', label: 'Barlow' }, { value: 'chakra', label: 'Chakra Petch' }]} /></span>
        <span class={OPTION}><NumberField label="Größe:" value={48} unit="pt" min={1} max={999} width="b54" /></span>
        <span class={OPTION}><span class="at-beschriftung">Ausrichtung:</span><Segmented label="Ausrichtung" iconOnly value="links" options={[{ value: 'links', label: 'Links', icon: 'align-left' }, { value: 'mitte', label: 'Mitte', icon: 'align-center' }, { value: 'rechts', label: 'Rechts', icon: 'align-right' }]} /></span>
        <span class={OPTION}><span class="at-beschriftung">Farbe:</span><ColorSwatch color="#ffffff" name="Textfarbe" /></span>
      </OptionsBar>
      <p class="mt-1 px-6 text-at-status text-at-text-3">schmal: bricht um, nichts wird abgeschnitten</p>
    </div>
  </div>
</Specimen>

<Specimen id="atelier/tool-palette">
  <div class="flex flex-wrap items-start gap-10">
    <div class="h-[calc(38rem*var(--at-faktor))] shadow-[0_0_0_1px_var(--at-rand)]">
      <ToolPalette groups={werkzeuge} bind:value={werkzeug} onreselect={() => nochmal++} class="h-full">
        {#snippet footer()}
          <ColorPair bind:front={vorn} bind:back={hinten} />
          <IconButton size="lg" label="Maskierungsmodus" shortcut="Q" icon="circle-dot" iconVariant="regular" pressed={maskenmodus} onclick={() => (maskenmodus = !maskenmodus)} />
        {/snippet}
      </ToolPalette>
    </div>
    <div class="h-[calc(14rem*var(--at-faktor))] shadow-[0_0_0_1px_var(--at-rand)]">
      <ToolPalette groups={werkzeuge} value="ki-pinsel" grip={false} label="Werkzeuge knapp" class="h-full">
        {#snippet footer()}<ColorPair />{/snippet}
      </ToolPalette>
    </div>
    <div class="grid grid-cols-[minmax(0,1fr)] max-w-[34ch] gap-at-l6 text-at-status text-at-text-2">
      <p>Gewählt: <span class="font-semibold text-at-text">{werkzeugName[werkzeug]}</span> · Vordergrund <span class="font-at-zahl">{vorn.toUpperCase()}</span>, Hintergrund <span class="font-at-zahl">{hinten.toUpperCase()}</span> · Maskierung {maskenmodus ? 'an' : 'aus'} · erneut gewählt: <span class="font-at-zahl">{nochmal}</span> mal</p>
      <p>Klick auf das schon gewählte Werkzeug meldet sich (onreselect), etwa um seine Optionen zu zeigen.</p>
      <p>Rechtsklick, 450 ms Halten oder Pfeil rechts öffnet den Ausklapper der Gruppe (Auswahl, Form, KI). Pfeile hoch und runter wandern, Einzeltasten V, M, B, T wählen. Im Farbpaar tauscht X, D setzt Schwarz und Weiß.</p>
      <p>Rechts: knappe Höhe, nur die Liste rollt, das Farbpaar bleibt stehen.</p>
    </div>
  </div>
</Specimen>

<Specimen id="atelier/panel">
  <div class="flex flex-wrap items-start gap-10">
    <div class="flex w-at-tafel max-w-full flex-col gap-px bg-at-rand shadow-[0_0_0_1px_var(--at-rand)]">
      <Panel
        tabs={[{ id: 'navigator', label: 'Navigator' }, { id: 'histogramm', label: 'Histogramm' }, { id: 'info', label: 'Info' }]}
        bind:active={tafel1}
        menu={tafelmenue}
        onmenu={(e) => (menueWahl = e.label)}
        bodyClass="h-[calc(8rem*var(--at-faktor))]"
      >
        {#snippet children(id)}
          {#if id === 'navigator'}
            <div class="relative aspect-[1200/630] w-full overflow-hidden bg-at-feld"><Bild bild={bildFuer('b1')} /><span class="absolute inset-[18%_22%] shadow-[inset_0_0_0_2px_var(--at-sichtrahmen)]"></span></div>
          {:else if id === 'histogramm'}
            <p class="text-at-text-2">Tonwerte des gewählten Kanals</p>
          {:else}
            <p class="font-at-zahl text-at-status">R 214 · G 132 · B 58</p>
          {/if}
        {/snippet}
      </Panel>
      <Panel
        tabs={[{ id: 'ebenen', label: 'Ebenen', count: 7 }, { id: 'masken', label: 'Masken' }, { id: 'verlauf', label: 'Verlauf' }]}
        bind:active={tafel2}
        bind:collapsed={zu}
        menu={tafelmenue}
        onmenu={(e) => (menueWahl = e.label)}
        dropTarget="verlauf"
      >
        {#snippet children(id)}
          {#if id === 'ebenen'}
            <div class="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-at-l4">
              <Select label="Mischmodus" value="normal" options={[{ value: 'normal', label: 'Normal' }, { value: 'multiplizieren', label: 'Multiplizieren' }]} />
              <NumberField label="Deckkraft:" bind:value={deckkraftE} unit="%" min={0} max={100} width="b48" />
            </div>
            <div class="flex flex-wrap items-center justify-end gap-at-l4"><NumberField label="Fläche:" bind:value={flaecheE} unit="%" min={0} max={100} width="b48" /></div>
          {:else}
            <p class="text-at-status text-at-text-3">{id === 'masken' ? 'Noch keine Maske. Auswahl ziehen und Maske aus Auswahl.' : 'Geöffnet aus ImageVault'}</p>
          {/if}
        {/snippet}
        {#snippet footer()}
          <IconButton label="Neue Ebene" icon="square-plus" iconVariant="regular" shortcut="⇧⌘N" />
          <IconButton label="Ebene löschen" icon="trash-can" iconVariant="regular" disabled reason="Die Hintergrundebene ist gesperrt" />
        {/snippet}
      </Panel>
    </div>
    <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l6">
      <div class="w-[calc(16.25rem*var(--at-faktor))]">
        <p class={[HEADLINE, 'mb-2']}>schwebend</p>
        <Panel title="Farbe" floating collapsible={false} menu={tafelmenue} onmenu={(e) => (menueWahl = e.label)} onclose={() => (menueWahl = 'Farbe geschlossen')}>
          {#snippet children()}
            <SliderRow cols="farbe" label="Farbton" shortLabel="F" bind:value={fF} min={0} max={359} track="farbton" />
            <SliderRow cols="farbe" label="Sättigung" shortLabel="S" bind:value={fS} track="saettigung" />
          {/snippet}
        </Panel>
      </div>
      <div class="w-[calc(16.25rem*var(--at-faktor))]">
        <p class={[HEADLINE, 'mb-2']}>im Zug (Deckkraft 0,9), eingeklappt</p>
        <Panel tabs={[{ id: 'eigenschaften', label: 'Eigenschaften' }, { id: 'korrekturen', label: 'Korrekturen' }]} dragging collapsed>
          {#snippet children()}<p>Inhalt</p>{/snippet}
        </Panel>
      </div>
    </div>
    <div class="grid grid-cols-[minmax(0,1fr)] w-at-tafel max-w-full gap-at-l6">
      <p class={HEADLINE}>knappe Spalte: Vorrang beim Schrumpfen</p>
      <div class="flex h-[calc(16rem*var(--at-faktor))] flex-col gap-px overflow-hidden bg-at-rand shadow-[0_0_0_1px_var(--at-rand)]">
        <Panel title="Navigator" shrink={1} collapsible={false}>
          {#snippet children()}<div class="relative aspect-[1200/630] w-full overflow-hidden bg-at-feld"><Bild bild={bildFuer('b1')} /></div>{/snippet}
        </Panel>
        <Panel title="Verlauf" shrink={3} minHeight={96} collapsible={false}>
          {#snippet children()}
            {#each ['Öffnen', 'Pinsel', 'Pinsel', 'Licht', 'Farbe', 'Text: Herbstmarkt', 'Verschieben', 'Pfeil'] as schritt, i (i)}<p class="text-at-text-2">{schritt}</p>{/each}
          {/snippet}
        </Panel>
        <Panel title="Info" shrink={0} collapsible={false}>
          {#snippet children()}<p class="font-at-zahl text-at-status">R 214 · G 132 · B 58</p><p class="font-at-zahl text-at-status">X 512 · Y 288</p>{/snippet}
        </Panel>
      </div>
      <p class="text-at-status text-at-text-3">Verlauf gibt eher ab (3), rollt in sich und hält Kopf und drei Zeilen (minHeight 96), den Rest gibt Navigator (1), Info behält ihre Höhe (0).</p>
    </div>
    <p class="self-end text-at-status text-at-text-3">Reiter: {tafel1 === 'navigator' ? 'Navigator' : tafel1 === 'histogramm' ? 'Histogramm' : 'Info'} und {tafel2 === 'ebenen' ? 'Ebenen' : tafel2 === 'masken' ? 'Masken' : 'Verlauf'} · Ebenen {zu ? 'eingeklappt' : 'offen'} · Verlauf als Ablageziel · Menü: {menueWahl || 'nichts'}</p>
  </div>
</Specimen>

<Specimen id="atelier/panel-dock">
  <div class="flex flex-wrap items-start gap-10">
    <div class="flex h-[calc(26rem*var(--at-faktor))] w-[calc(37rem*var(--at-faktor))] max-w-full justify-end bg-at-grund shadow-[0_0_0_1px_var(--at-rand)]">
      <PanelDock symbols={symbole} bind:collapsed={dockZu} bind:open={dockOffen} bind:width={dockBreite} floatingWidth={dockBreite - 20}>
        <Panel tabs={[{ id: 'eigenschaften', label: 'Eigenschaften' }, { id: 'korrekturen', label: 'Korrekturen' }, { id: 'filter', label: 'Filter' }]}>
          {#snippet children(id)}
            {#if id === 'korrekturen'}<Adjustments />{:else}<p class="text-at-text-2">{id === 'filter' ? 'Filter als Ebenen' : 'Regler des Werkzeugs'}</p>{/if}
          {/snippet}
        </Panel>
        <Panel tabs={[{ id: 'ebenen', label: 'Ebenen' }, { id: 'masken', label: 'Masken' }]} grow>
          {#snippet children()}<p class="text-at-status text-at-text-3">Ebenenliste</p>{/snippet}
          {#snippet footer()}<IconButton label="Neue Ebene" icon="square-plus" iconVariant="regular" /><IconButton label="Ebene löschen" icon="trash-can" iconVariant="regular" />{/snippet}
        </Panel>
        {#snippet floating(id, close)}
          <Panel title={symbole.find((s) => s.id === id)?.label} floating collapsible={false} onclose={close}>
            {#snippet children()}
              {#if id === 'farbfelder'}
                <Swatches swatches={farbfelder} bind:value={feldFarbe} />
              {:else if id === 'farbe'}
                <SliderRow cols="farbe" label="Farbton" shortLabel="F" bind:value={fF} min={0} max={359} track="farbton" />
                <SliderRow cols="farbe" label="Sättigung" shortLabel="S" bind:value={fS} track="saettigung" />
                <SliderRow cols="farbe" label="Helligkeit" shortLabel="H" bind:value={fH} track="helligkeit" />
              {:else}
                <p class="text-at-text-2">Schrift, Größe, Zeilenabstand</p>
              {/if}
            {/snippet}
          </Panel>
        {/snippet}
      </PanelDock>
    </div>
    <div class="flex h-[calc(26rem*var(--at-faktor))] justify-end bg-at-grund shadow-[0_0_0_1px_var(--at-rand)]">
      <PanelDock symbols={symbole} collapsed />
    </div>
    <div class="grid grid-cols-[minmax(0,1fr)] max-w-[30ch] content-start gap-at-l6">
      <Segmented options={DOCK_BREITEN} bind:value={() => String(dockBreite), (v) => (dockBreite = Number(v))} label="Breite der Tafelspalte" size="sm" />
      <p class="text-at-status text-at-text-2">Breite der Spalte <span class="font-at-zahl">{dockBreite} px</span>, schwebende Tafel <span class="font-at-zahl">{dockBreite - 20} px</span> (mal Schriftfaktor).</p>
    </div>
    <p class="max-w-[30ch] text-at-status text-at-text-2">Spalte {dockZu ? 'eingeklappt' : 'offen'} · schwebend: {symbole.find((s) => s.id === dockOffen)?.label ?? 'keine'}. Symbol öffnet die Tafel links daneben, Esc oder Klick daneben schließt; Doppelpfeil oben klappt die Spalte ein. Rechts: eingeklappt.</p>
  </div>
</Specimen>

<Specimen id="atelier/inspector">
  <div class="flex flex-wrap items-start gap-10">
    <Surface class="w-at-tafel max-w-full px-at-l8 py-at-l6">
      <Inspector title="Transformieren: Verschieben" icon="arrows-up-down-left-right">
        <FormRow label="Automatisch wählen">{#snippet children({ id })}<Select {id} bind:value={modus} options={[{ value: 'ebene', label: 'Ebene' }, { value: 'gruppe', label: 'Gruppe' }]} />{/snippet}</FormRow>
        <FormRow label="Bezugspunkt" group>{#snippet children()}<ReferencePoint bind:value={bezug} />{/snippet}</FormRow>
        <FormRow label="Lage" group>{#snippet children()}<NumberField label="X:" bind:value={lx} unit="px" min={-5000} max={5000} width="b62" /><NumberField label="Y:" bind:value={ly} unit="px" min={-5000} max={5000} width="b62" />{/snippet}</FormRow>
        <FormRow label="Größe" group>{#snippet children()}<Dimensions bind:width={bb} bind:height={bh} unit="%" />{/snippet}</FormRow>
        <FormRow label="Drehen" group>{#snippet children()}<AngleField bind:value={drehen} showLabel={false} />{/snippet}</FormRow>
        <FormRow label="" group>{#snippet children()}<Checkbox label="Transformationsrahmen" bind:checked={rahmen} />{/snippet}</FormRow>
      </Inspector>
    </Surface>
    <Surface class="w-at-tafel max-w-full px-at-l8 py-at-l6">
      <Inspector title="Einstellungsebene: Licht" icon="sun" layer="Buch">
        <SliderRow label="Belichtung" bind:value={belichtung} min={-100} max={100} vorgabe={0} />
        <SliderRow label="Kontrast" bind:value={kontrast} min={-100} max={100} vorgabe={0} />
        {#snippet actions()}
          <IconButton label="Auf die Ebene darunter beschränken" icon="arrow-turn-down" />
          <IconButton label="Vorher zeigen" icon="eye" />
          <IconButton label="Zurücksetzen" icon="rotate-left" onclick={() => { belichtung = 0; kontrast = 0; }} />
        {/snippet}
      </Inspector>
    </Surface>
    <Surface class="w-at-tafel max-w-full px-at-l8 py-at-l6">
      <Inspector title="Per Anweisung bearbeiten" icon="wand-magic-sparkles" place="leitstelle" />
    </Surface>
  </div>
  <p class="mt-3 text-at-status text-at-text-3">Lage <span class="font-at-zahl">{lx} · {ly}</span> px · Größe <span class="font-at-zahl">{bb} x {bh}</span> % · Drehen <span class="font-at-zahl">{drehen}</span>° · Licht <span class="font-at-zahl">{belichtung} / {kontrast}</span></p>
</Specimen>

<Specimen id="atelier/adjustments">
  <div class="flex flex-wrap items-start gap-10">
    <Surface class="w-at-tafel max-w-full px-at-l8 py-at-l6">
      <Adjustments onadd={(id) => (neueEbene = korrekturName[/** @type {keyof typeof korrekturName} */ (id)])} />
      {#if neueEbene === 'Gradationskurve'}
        <Inspector title="Einstellungsebene: Gradationskurve" icon="chart-line" class="mt-at-l8"><Curves histogram={histo} /></Inspector>
      {:else if neueEbene === 'Tonwertkorrektur'}
        <Inspector title="Einstellungsebene: Tonwertkorrektur" icon="chart-column" class="mt-at-l8"><Levels histogram={histo.rgb} /></Inspector>
      {/if}
    </Surface>
    <Surface class="w-at-tafel max-w-full px-at-l8 py-at-l6">
      <Adjustments
        items={[
          { id: 'licht', label: 'Licht', icon: 'sun' },
          { id: 'farbe', label: 'Farbe', icon: 'droplet' },
          { id: 'kurve', label: 'Gradationskurve', icon: 'chart-line', disabled: true, reason: 'Nicht im Profil Redaktion' },
        ]}
      />
    </Surface>
    <p class="self-end text-at-status text-at-text-3">Neue Einstellungsebene: {neueEbene || 'keine'} (Gradationskurve und Tonwertkorrektur zeigen ihre Regler) · rechts Profil Redaktion mit gesperrter Kurve</p>
  </div>
</Specimen>

<Specimen id="atelier/color-picker">
  <div class="mb-6 flex flex-wrap items-center gap-at-l6">
    <span class="at-beschriftung">Farbe:</span>
    <Popover label="Vordergrundfarbe wählen" title="Farbwähler: Vordergrundfarbe" width="auto" bind:open={feldOffen}>
      {#snippet trigger(attrs)}<ColorSwatch color={optFarbe} name="Vordergrundfarbe" {...attrs} />{/snippet}
      <ColorPicker bind:value={optFarbe} recent={zuletzt} />
      <div class="flex justify-end gap-at-l6"><Button onclick={() => (feldOffen = false)}>Abbrechen</Button><Button variant="primary" onclick={() => (feldOffen = false)}>OK</Button></div>
    </Popover>
    <span class="text-at-status text-at-text-3">Aufklappfeld am Farbfeld (Klick öffnet, Esc und Klick daneben schließen) · <span class="font-at-zahl">{optFarbe}</span></span>
  </div>
  <div class="flex flex-wrap items-start gap-10">
    <div class="w-max max-w-full">
      {#if farbeOffen}
        <Panel title="Farbwähler: Vordergrundfarbe" floating collapsible={false} onclose={() => (farbeOffen = false)}>
          {#snippet children()}<ColorPicker bind:value={farbe} recent={zuletzt} onaddswatch={(h) => (farbeAbgelegt = h)} />{/snippet}
          {#snippet footer()}<span class="flex gap-at-l6 py-at-l4 pr-at-l4"><Button onclick={() => (farbeOffen = false)}>Abbrechen</Button><Button variant="primary" onclick={() => (farbeOffen = false)}>OK</Button></span>{/snippet}
        </Panel>
      {:else}
        <Button icon="palette" onclick={() => (farbeOffen = true)}>Farbwähler öffnen</Button>
      {/if}
    </div>
    <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l6 text-at-status text-at-text-2">
      <p>Farbe: <span class="font-at-zahl text-at-text">{farbe}</span> <ColorSwatch static color={farbe} name="Gewählt" /></p>
      <p>Zu Farbfeldern: <span class="font-at-zahl">{farbeAbgelegt || 'nichts'}</span></p>
      <p class="max-w-[34ch]">Feld und Streifen folgen Zeiger und Pfeiltasten (Umschalt zehnfach); Klick auf "bisher" stellt die alte Farbe her.</p>
    </div>
  </div>
</Specimen>

<Specimen id="atelier/color-swatch">
  <div class="flex flex-wrap items-end gap-10 pb-4">
    <span class="flex flex-col items-start gap-at-l6"><ColorSwatch color="#e8590c" name="Orange" /><span class="text-at-status text-at-text-3">feld · 18 x 18</span></span>
    <span class="flex flex-col items-start gap-at-l6"><ColorSwatch size="tafel" color="#2ec4d6" name="Cyan" /><span class="text-at-status text-at-text-3">tafel · 26 x 22</span></span>
    <span class="flex flex-col items-start gap-at-l6"><ColorSwatch size="zuletzt" color="#8f7bff" name="Flieder" /><span class="text-at-status text-at-text-3">zuletzt · 14 x 14</span></span>
    <span class="flex flex-col items-start gap-at-l6"><ColorSwatch size="tafel" color="#f0a34a" name="Bernstein" selected /><span class="text-at-status text-at-text-3">gewählt · Punkt</span></span>
    <span class="flex flex-col items-start gap-at-l6"><ColorSwatch size="tafel" name="Keine Farbe" /><span class="text-at-status text-at-text-3">leer</span></span>
    <span class="flex flex-col items-start gap-at-l6"><ColorSwatch size="tafel" color="#ffffff" name="Weiß" /><span class="text-at-status text-at-text-3">Weiß mit Lichtkante</span></span>
  </div>
</Specimen>

<Specimen id="atelier/color-pair">
  <div class="flex flex-wrap items-start gap-10 pb-4">
    <span class="flex flex-col items-start gap-at-l6"><span class="bg-at-leiste p-at-l4"><ColorPair bind:front={vorn} bind:back={hinten} /></span><span class="text-at-status text-at-text-3">Vordergrund <span class="font-at-zahl">{vorn.toUpperCase()}</span> · Hintergrund <span class="font-at-zahl">{hinten.toUpperCase()}</span></span></span>
    <span class="flex flex-col items-start gap-at-l6"><span class="bg-at-leiste p-at-l4"><ColorPair front="#000000" back="#ffffff" /></span><span class="text-at-status text-at-text-3">Schwarz und Weiß (Taste D)</span></span>
    <p class="max-w-[34ch] text-at-status text-at-text-2">Fokus ins Farbpaar, dann tauscht X die Farben, D setzt Schwarz und Weiß.</p>
  </div>
</Specimen>

<Specimen id="atelier/swatches">
  <div class="flex flex-wrap items-start gap-10">
    <div class="w-at-tafel max-w-full">
      <Panel title="Farbfelder" collapsible={false}>
        {#snippet children()}<Swatches swatches={farbfelder} bind:value={feldFarbe} onpick={(c, w) => w === 'hinten' && (feldHinten = c)} />{/snippet}
        {#snippet footer()}<IconButton label="Farbfeld hinzufügen" icon="plus" /><IconButton label="Farbfeld löschen" icon="trash-can" iconVariant="regular" disabled reason="Erst ein Farbfeld wählen" />{/snippet}
      </Panel>
    </div>
    <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l8">
      <div class="w-56"><p class={[HEADLINE, 'mb-2']}>zuletzt genutzt</p><Swatches swatches={zuletzt} size="zuletzt" bind:value={feldFarbe} label="Zuletzt genutzt" /></div>
      <div class="w-56"><p class={[HEADLINE, 'mb-2']}>leer</p><Swatches swatches={[]} /></div>
    </div>
    <p class="self-end text-at-status text-at-text-3">Vordergrund <span class="font-at-zahl">{feldFarbe}</span> · Hintergrund (Wahltaste) <span class="font-at-zahl">{feldHinten || 'unverändert'}</span></p>
  </div>
</Specimen>

<Specimen id="atelier/ruler">
  <div class="space-y-4">
    <div class="flex flex-wrap items-center gap-at-l12">
      <span class="text-at-status text-at-text-2">Zoom</span>
      <Segmented label="Zoom" value={String(zoom)} onchange={(v) => (zoom = Number(v))} options={[{ value: '0.25', label: '25 %' }, { value: '0.62', label: '62 %' }, { value: '1', label: '100 %' }]} />
    </div>
    <div class="grid grid-cols-[minmax(0,1fr)] gap-at-l4">
      <Ruler start={-200} {zoom} pointer={zeigerX} onguide={(px) => (neueLinie = px)} />
      <div class="h-[calc(14rem*var(--at-faktor))]"><Ruler orientation="vertical" start={-120} {zoom} pointer={200} /></div>
    </div>
    <p class="text-at-status text-at-text-3">Schritt nach Zoom (50, 100 oder 200 px) · Zeiger bei <span class="font-at-zahl">{zeigerX}</span> px · aus dem Lineal gezogen: <span class="font-at-zahl">{neueLinie ?? 'noch nichts'}</span>{neueLinie !== null ? ' px' : ''}</p>
  </div>
</Specimen>

<Specimen id="atelier/ruler-frame" bleed>
  <RulerFrame bind:guides={hilfslinien} origin={{ x: -160, y: -80 }} zoom={0.5} class="h-[calc(26rem*var(--at-faktor))] bg-at-grund">
    <div class="absolute shadow-at-leinwand" style:left="{160 * 0.5}px" style:top="{80 * 0.5}px" style:width="{1200 * 0.5}px" style:height="{630 * 0.5}px">
      <Bild bild={bildFuer('b1')} />
    </div>
  </RulerFrame>
  <p class="px-6 py-3 text-at-status text-at-text-3">Hilfslinien: {hilfslinien.map((h) => `${h.axis === 'x' ? 'senkrecht' : 'waagrecht'} bei ${h.px} px`).join(', ') || 'keine'} · aus dem Lineal ziehen legt an, zurück ins Lineal löscht, Pfeile und Entf an der Linie</p>
</Specimen>

<Specimen id="atelier/curves">
  <div class="flex flex-wrap items-start gap-10">
    <Surface class="w-at-tafel max-w-full px-at-l8 py-at-l6">
      <Inspector title="Einstellungsebene: Gradationskurve" icon="chart-line" layer="Buch">
        <Curves bind:points={kurve} bind:channel={kanal} bind:tool={pipette} histogram={histo} />
      </Inspector>
    </Surface>
    <div class="grid grid-cols-[minmax(0,1fr)] max-w-[36ch] gap-at-l6 text-at-status text-at-text-2">
      <p>Kanal {({ rgb: 'RGB', rot: 'Rot', gruen: 'Grün', blau: 'Blau' })[kanal]} · Punkte <span class="font-at-zahl">{kurve[kanal].map((p) => `${p[0]}/${p[1]}`).join(' · ')}</span></p>
      <p>Werkzeug: {pipette ? pipettenName[pipette] : 'keins'}</p>
      <p>Klick in die Fläche setzt einen Punkt, Ziehen verschiebt, aus der Fläche ziehen oder Entf entfernt ihn; Tab wandert durch die Punkte, Pfeile ±1, Umschalt ±10.</p>
    </div>
  </div>
</Specimen>

<Specimen id="atelier/levels">
  <div class="flex flex-wrap items-start gap-10">
    <Surface class="w-at-tafel max-w-full px-at-l8 py-at-l6">
      <Inspector title="Einstellungsebene: Tonwertkorrektur" icon="chart-column" layer="Buch">
        <Levels bind:value={tonwerte} histogram={histo.rgb} />
      </Inspector>
    </Surface>
    <div class="grid grid-cols-[minmax(0,1fr)] max-w-[36ch] gap-at-l6 text-at-status text-at-text-2">
      <p>Eingabe <span class="font-at-zahl">{tonwerte.schwarz} · {tonwerte.gamma.toLocaleString('de-DE', { minimumFractionDigits: 2 })} · {tonwerte.weiss}</span>, Ausgabe <span class="font-at-zahl">{tonwerte.ausSchwarz} · {tonwerte.ausWeiss}</span></p>
      <p>Griffe ziehen oder mit Pfeilen verschieben, Doppelklick setzt zurück; der Graugriff folgt Schwarz und Weiß.</p>
    </div>
  </div>
</Specimen>
