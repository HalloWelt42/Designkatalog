<script>
  // Dateiverwaltung im Stil der Werkbank (Vorgabe 5.2): Fensterrahmen, Menüleiste mit allen Befehlen und Kürzeln,
  // Werkzeugleiste mit Pfad, Ansicht und Suche, links die Tafel Orte mit Teiler, in der Mitte Ordnerreiter und der
  // Inhalt als Symbole, Liste oder Spalten mit Kontextmenü, rechts Vorschau und Eigenschaften, unten die Statuszeile
  // mit Kopiervorgang. Die Seite rollt nie, nur Listen und Tafeln rollen.
  // Ansichten über ?seite=symbole|liste|spalten&id=<ordner>[&wahl=<datei>]; ohne Parameter die Startansicht.
  import { untrack } from 'svelte';
  import { DemoKit, Bild } from '@designkatalog/demo-kit';
  import { registry } from '@designkatalog/atelier/registry';
  import {
    WindowFrame,
    MenuBar,
    DocumentTabs,
    ContextMenu,
    SheetDialog,
    StatusBar,
    StatusItem,
    StatusDot,
    Splitter,
    IconView,
    DataGrid,
    ColumnView,
    IconButton,
    Icon,
    Button,
    Dialog,
    ShortcutList,
    ToastStack,
    EmptyState,
    FileKind,
    SCROLLBARS,
    STATUS_VALUE,
    ART_BY_ID,
  } from '@designkatalog/atelier';
  import { bildFuer } from '@designkatalog/demo-content';
  import design from '../../../design.json';
  import own from '../elements.json';
  import { route, startRouter } from './lib/router.svelte.js';
  import { Dateiverwaltung, objekte } from './lib/zustand.svelte.js';
  import { befehleFuer, MENUES, KONTEXT_OBJEKT, KONTEXT_FLAECHE } from './lib/kommandos.js';
  import { menue, kuerzelGruppen } from './lib/befehle.js';
  import { remPx } from './lib/darstellung.svelte.js';
  import { artVonKnoten, artName } from './lib/ablage.svelte.js';
  import { DATENTRAEGER, groesseText, zeitText } from './data.js';
  import Werkzeugleiste from './parts/Werkzeugleiste.svelte';
  import Orte from './parts/Orte.svelte';
  import Vorschau from './parts/Vorschau.svelte';
  import Kopiervorgang from './parts/Kopiervorgang.svelte';
  import Schnellansicht from './parts/Schnellansicht.svelte';
  import Umbenennen from './parts/Umbenennen.svelte';

  const elements = [...registry.elements, ...own.elements.map((e) => ({ ...e, group: 'pages', demo: 'dateien' }))];

  const z = new Dateiverwaltung();
  const befehle = befehleFuer(z);
  const a = z.ablage;

  $effect(() => startRouter());
  // Ansicht und Ordner kommen aus der Adresse
  $effect(() => {
    const r = { page: route.page, id: route.id, query: route.query };
    untrack(() => z.zeige(r));
  });
  $effect(() => {
    document.title = `${z.ordnerKnoten?.name ?? 'Dateiverwaltung'} · Atelier`;
  });

  const menus = $derived(
    MENUES.map((m) => ({
      label: m.label,
      items: [
        ...menue(m.eintraege, befehle),
        ...(m.label === 'Fenster'
          ? [
              { type: 'separator', id: 'reiter-trenner' },
              { type: 'header', id: 'reiter-kopf', label: 'Offene Reiter' },
              ...z.reiter.map((r) => ({ id: `reiter:${r.id}`, label: a.get(r.ordner)?.name ?? 'Ordner', radio: true, checked: r.id === z.aktiverReiter })),
            ]
          : []),
      ],
    })),
  );

  /** @param {string} _menu @param {any} entry */
  function waehle(_menu, entry) {
    if (entry.id?.startsWith('reiter:')) z.waehleReiter(entry.id.slice(7));
    else befehle.get(entry.id)?.run();
  }

  /** Kontextmenü: auf einem Objekt dessen Befehle (das Objekt wird gewählt), auf freier Fläche die des Ordners */
  function kontext(/** @type {MouseEvent | KeyboardEvent} */ event) {
    const ziel = /** @type {HTMLElement | null} */ (/** @type {HTMLElement} */ (event.target)?.closest?.('[data-auswahl-id], [data-zeile]'));
    const id = ziel?.dataset.auswahlId ?? ziel?.dataset.zeile;
    if (id && !z.auswahl.includes(id)) z.auswahl = [id];
    const aufObjekt = !!id || (z.ansicht === 'spalten' && z.auswahl.length > 0);
    if (!aufObjekt) return menue(KONTEXT_FLAECHE, befehle);
    const kopf = z.auswahl.length === 1 ? (z.gewaehlt[0]?.name ?? '') : `${objekte(z.auswahl.length)} gewählt`;
    return menue([{ kopf }, ...KONTEXT_OBJEKT], befehle);
  }

  /** Gesperrter Befehl über sein Kürzel: der Grund steht in der Statuszeile @param {string} _menu @param {any} entry */
  function gesperrt(_menu, entry) {
    z.hinweis = `${entry.label}: ${entry.reason}`;
  }

  const reiter = $derived(
    z.reiter.map((r) => ({ id: r.id, name: a.get(r.ordner)?.name ?? 'Ordner', path: a.pfadText(r.ordner), icon: 'folder', closable: z.reiter.length > 1 })),
  );

  // Symbol- und Spaltenansicht
  const symbole = $derived(z.inhalt.map((k) => ({ id: k.id, label: k.name, art: artVonKnoten(k), k })));
  /** @param {string | null} eltern @returns {any[]} */
  function spalten(eltern) {
    const liste = eltern === null ? a.orte : a.sortiert(eltern, z.sortierung.nach, z.sortierung.ab);
    return liste.map((k) => ({ id: k.id, label: k.name, art: artVonKnoten(k), k, meta: k.ordner ? undefined : groesseText(k.groesse), children: k.ordner ? spalten(k.id) : undefined }));
  }
  const spaltenWurzel = $derived(z.ansicht === 'spalten' ? spalten(null) : []);

  // Listenansicht: Spalten Name, Geändert, Größe und Art. Jede Sortierspalte ordnet nach der Regel der Ablage (Ordner
  // zuerst, compare), die Zellen zeigen den Text über das Snippet cell.
  /** @param {'name' | 'geaendert' | 'groesse' | 'art'} nach */
  const nachAblage = (nach) => (/** @type {any} */ x, /** @type {any} */ y, /** @type {'asc' | 'desc'} */ dir) => a.vergleicher(nach, dir === 'desc')(x.k, y.k);
  const LISTE_SPALTEN = [
    { key: 'name', label: 'Name', width: 140, grow: true, sortable: true, compare: nachAblage('name') },
    { key: 'geaendert', label: 'Geändert', width: 120, sortable: true, compare: nachAblage('geaendert') },
    { key: 'groesse', label: 'Größe', width: 88, align: /** @type {const} */ ('right'), sortable: true, compare: nachAblage('groesse') },
    { key: 'art', label: 'Art', width: 104, sortable: true, compare: nachAblage('art') },
  ];
  const listeZeilen = $derived(z.inhalt.map((k) => ({ id: k.id, k })));
  const listeSortierung = $derived({ key: z.sortierung.nach, dir: /** @type {'asc' | 'desc'} */ (z.sortierung.ab ? 'desc' : 'asc') });
  /** @param {{ key: string, dir: 'asc' | 'desc' } | null} s */
  function sortiereListe(s) {
    z.sortierung = { nach: /** @type {any} */ (s?.key ?? 'name'), ab: s?.dir === 'desc' };
  }
  /** @param {any} _row @param {{ key: string }} col */
  const listeZelle = (_row, col) => (col.key === 'name' ? '' : col.key === 'art' ? 'text-at-status text-at-text-2' : 'font-at-zahl text-at-status text-at-text-2');

  // Breite der Tafel Orte: in rem gemerkt, damit sie mit der Schriftgröße wächst; der Teiler arbeitet in px
  const ORTE = { vorgabe: 15, min: 11, max: 26 };

  const traeger = $derived(DATENTRAEGER[/** @type {keyof typeof DATENTRAEGER} */ (a.ort(z.ordner)?.id ?? 'persoenlich')] ?? DATENTRAEGER.persoenlich);

  const rueckfrage = $derived.by(() => {
    const r = z.rueckfrage;
    if (!r) return null;
    const zeile = (/** @type {import('./data.js').Knoten} */ k) => ({ key: k.id, label: k.name, path: a.pfadText(k.id), icon: k.ordner ? 'folder' : (ART_BY_ID[artVonKnoten(k)]?.icon ?? 'file') });
    if (r.art === 'ersetzen') {
      const ziel = a.get(r.ziel)?.name;
      const rest = r.ids.length - r.konflikte.length;
      return {
        title: 'Gleichnamige Objekte ersetzen?',
        message: `${objekte(r.konflikte.length)} gibt es in ${ziel} schon. Ersetzen überschreibt ${r.konflikte.length === 1 ? 'es' : 'sie'} mit der Auswahl${rest === 0 ? '.' : rest === 1 ? '; 1 weiteres Objekt kommt dazu.' : `; die übrigen ${objekte(rest)} kommen dazu.`}`,
        items: r.konflikte.map((k) => ({ key: k.id, label: k.name, path: `${a.pfadText(r.ziel)}/${k.name}`, icon: ART_BY_ID[artVonKnoten(k)]?.icon ?? 'file' })),
        confirmLabel: 'Ersetzen',
        tone: /** @type {const} */ ('primary'),
      };
    }
    if (r.art === 'papierkorb') {
      const k = r.ids.map((id) => a.get(id)).filter((x) => !!x);
      return {
        title: 'In den Papierkorb legen?',
        message: `${objekte(k.length)} ${k.length === 1 ? 'kommt' : 'kommen'} in den Papierkorb (${groesseText(k.reduce((s, x) => s + a.groesse(x.id), 0))}). ${k.length === 1 ? 'Rückgängig holt es zurück.' : 'Rückgängig holt sie zurück.'}`,
        items: k.map(zeile),
        confirmLabel: 'In den Papierkorb',
        tone: /** @type {const} */ ('primary'),
      };
    }
    const k = a.kinder('papierkorb');
    return {
      title: 'Papierkorb endgültig leeren?',
      message: `${objekte(k.length)} ${k.length === 1 ? 'wird' : 'werden'} endgültig entfernt (${groesseText(k.reduce((s, x) => s + a.groesse(x.id), 0))}). Das lässt sich nicht rückgängig machen.`,
      items: k.map(zeile),
      confirmLabel: 'Endgültig löschen',
      tone: /** @type {const} */ ('danger'),
    };
  });

  const kuerzel = $derived(kuerzelGruppen(MENUES, befehle));
</script>

<DemoKit
  title="{design.name} · Dateiverwaltung"
  version="v{design.version}-{design.id}"
  catalogHref="../../../{design.bereich ?? 'web'}/{design.slug}/"
  viewerHref="../../../ansicht/{design.slug}/dateien/"
  darkClass={design.darkClass}
  {elements}
/>

<div data-el="atelier/dateien-frame" class={['h-dvh overflow-hidden bg-at-feld text-at-basis text-at-text', !z.maximiert && 'p-[calc(1.5rem*var(--at-faktor))]']}>
  {#if z.fenster === 'offen'}
    <WindowFrame
      title={a.pfadText(z.ordner)}
      app="Dateiverwaltung"
      appIcon="folder-tree"
      bind:maximized={z.maximiert}
      onminimize={() => (z.fenster = 'minimiert')}
      onclose={() => (z.fenster = 'geschlossen')}
      class={['h-full', !z.maximiert && 'shadow-at-dialog']}
    >
      <MenuBar {menus} shortcuts onselect={waehle} onblocked={gesperrt} label="Menüleiste der Dateiverwaltung">
        {#snippet end()}
          <span class="inline-flex items-center gap-at-l5 whitespace-nowrap text-at-text-2" title="Netzablage zuletzt abgeglichen um 14:32">
            <Icon name="cloud-arrow-up" class="text-at-gut" /><span class="@max-[60rem]:hidden">Abgeglichen <span class="font-at-zahl">14:32</span></span>
          </span>
          <Button variant="primary" icon="folder-plus" disabled={z.imPapierkorb} reason="Im Papierkorb geht das nicht" onclick={() => z.neuerOrdner()}>Neuer Ordner</Button>
        {/snippet}
      </MenuBar>
      <Werkzeugleiste {z} {befehle} />
      <div class="flex min-h-0 flex-1">
        {#if z.zeigeOrte}
          <div id="dateien-orte" class="flex min-h-0 flex-none" style="width: {z.orteBreite}rem">
            <Orte {z} {befehle} />
          </div>
          <Splitter
            label="Breite der Orte"
            controls="dateien-orte"
            bind:size={() => Math.round(z.orteBreite * remPx()), (v) => (z.orteBreite = v / remPx())}
            min={Math.round(ORTE.min * remPx())}
            max={Math.round(ORTE.max * remPx())}
            vorgabe={Math.round(ORTE.vorgabe * remPx())}
          />
        {/if}
        <main class="flex min-w-0 flex-1 flex-col bg-at-grund" aria-label="Inhalt des Ordners">
          <DocumentTabs tabs={reiter} value={z.aktiverReiter} label="Offene Ordner" onchange={(id) => z.waehleReiter(id)} onclose={(id) => z.schliesseReiter(id)}>
            {#snippet end()}
              <IconButton size="xs" label="Neuer Reiter" icon="plus" shortcut="⌥⌘T" onclick={() => z.neuerReiter()} />
            {/snippet}
          </DocumentTabs>
          <div class="relative min-h-0 flex-1 p-at-l6">
            <ContextMenu items={kontext} label="Inhalt von {z.ordnerKnoten?.name}" onselect={(e) => befehle.get(e.id)?.run()} class="h-full min-h-0">
              {#if z.ansicht === 'symbole'}
                <div class={['h-full overflow-y-auto', SCROLLBARS]}>
                  <IconView
                    items={symbole}
                    bind:selected={z.auswahl}
                    size={z.kachel}
                    label="Inhalt von {z.ordnerKnoten?.name}"
                    onopen={(id) => z.oeffne(id)}
                    empty={z.suche ? `Keine Treffer für "${z.suche}" in diesem Ordner.` : 'Der Ordner ist leer. Mit Einfügen oder Kopieren nach etwas hierher legen.'}
                    class="min-h-full"
                  >
                    {#snippet thumb(it)}<Bild bild={bildFuer(/** @type {any} */ (it).k.bild)} eager />{/snippet}
                  </IconView>
                </div>
              {:else if z.ansicht === 'liste'}
                <DataGrid
                  mode="row"
                  columns={LISTE_SPALTEN}
                  rows={listeZeilen}
                  bind:selected={z.auswahl}
                  bind:sort={() => listeSortierung, sortiereListe}
                  label="Inhalt von {z.ordnerKnoten?.name}"
                  onopen={(id) => z.oeffne(id)}
                  cellClass={listeZelle}
                  empty={z.suche ? `Keine Treffer für "${z.suche}" in diesem Ordner.` : 'Der Ordner ist leer. Mit Einfügen oder Kopieren nach etwas hierher legen.'}
                  class="h-full"
                >
                  {#snippet cell({ row, col })}
                    {@const k = /** @type {any} */ (row).k}
                    {#if col.key === 'name'}
                      <span class="flex min-w-0 items-center gap-at-l6"><FileKind name={k.name} art={k.ordner ? 'ordner' : undefined} iconOnly /><span class="min-w-0 truncate">{k.name}</span></span>
                    {:else if col.key === 'geaendert'}
                      {zeitText(k.geaendert)}
                    {:else if col.key === 'groesse'}
                      {k.ordner ? objekte(a.kinder(k.id).length) : groesseText(k.groesse)}
                    {:else}
                      {artName(k)}
                    {/if}
                  {/snippet}
                </DataGrid>
              {:else}
                <ColumnView
                  root={spaltenWurzel}
                  bind:path={() => z.spaltenPfad, (p) => z.setzeSpaltenPfad(p)}
                  multiple
                  bind:selected={() => z.auswahl, (ids) => z.setzeSpaltenWahl(ids)}
                  label="Orte" onopen={(id) => z.oeffne(id)} class="h-full">
                  {#snippet preview(node)}
                    {@const k = /** @type {any} */ (node).k}
                    {#if k.bild}
                      <span class="block aspect-[4/3] w-full overflow-hidden border border-at-rand"><Bild bild={bildFuer(k.bild)} eager /></span>
                    {/if}
                    <p class="font-semibold at-umbruch">{k.name}</p>
                    <p class="flex flex-wrap items-center gap-at-l6 text-at-status text-at-text-2"><FileKind name={k.name} /><span class="font-at-zahl">{groesseText(k.groesse)}</span></p>
                    <Button size="sm" icon="eye" onclick={() => (z.dialog = 'schnellansicht')}>Schnellansicht</Button>
                  {/snippet}
                </ColumnView>
              {/if}
            </ContextMenu>
            {#if rueckfrage}
              <SheetDialog
                open
                title={rueckfrage.title}
                message={rueckfrage.message}
                items={rueckfrage.items}
                confirmLabel={rueckfrage.confirmLabel}
                tone={rueckfrage.tone}
                oncancel={() => (z.rueckfrage = null)}
                onconfirm={() => z.bestaetige()}
              />
            {/if}
          </div>
        </main>
        <Vorschau {z} />
      </div>
      <StatusBar label="Statuszeile der Dateiverwaltung" message={z.hinweis} onmessageend={() => (z.hinweis = '')}>
        <StatusItem icon="folder" title={a.pfadText(z.ordner)}>
          <span class={STATUS_VALUE}>{objekte(z.inhalt.length)}</span>{#if z.suche.trim()}<span>gefunden</span>{/if}
        </StatusItem>
        {#if z.auswahl.length}
          <StatusItem><span class={STATUS_VALUE}>{z.auswahl.length.toLocaleString('de-DE')}</span> gewählt, <span class={STATUS_VALUE}>{groesseText(z.gewaehltGroesse)}</span></StatusItem>
        {/if}
        <StatusItem prio="mittel" icon="hard-drive">{traeger.name}: <span class={STATUS_VALUE}>{groesseText(traeger.gesamt - traeger.belegt)}</span> frei</StatusItem>
        {#if z.zwischenablage.length}
          <StatusItem prio="nebensache" icon="paste">Zwischenablage: <span class={STATUS_VALUE}>{objekte(z.zwischenablage.length)}</span></StatusItem>
        {/if}
        <Kopiervorgang {z} />
        {#snippet end()}
          <StatusItem><StatusDot tone="gut">Netzablage</StatusDot><StatusDot tone="gut">Speicherkarte</StatusDot></StatusItem>
          <StatusItem prio="nebensache">Ansicht: {z.ansicht === 'symbole' ? 'Symbole' : z.ansicht === 'liste' ? 'Liste' : 'Spalten'}</StatusItem>
        {/snippet}
      </StatusBar>
    </WindowFrame>
  {:else}
    <div class="grid h-full place-items-center">
      <EmptyState
        icon={z.fenster === 'minimiert' ? 'window-minimize' : 'folder-tree'}
        iconVariant={z.fenster === 'minimiert' ? 'regular' : 'solid'}
        title={z.fenster === 'minimiert' ? 'Dateiverwaltung minimiert' : 'Dateiverwaltung geschlossen'}
        text={z.fenster === 'minimiert' ? 'Das Fenster wartet im Hintergrund; der Kopiervorgang läuft weiter.' : 'Ordner, Reiter und Auswahl bleiben bis zum Neuladen erhalten.'}
      >
        {#snippet action()}
          <Button variant="primary" icon="window-maximize" iconVariant="regular" onclick={() => (z.fenster = 'offen')}>Fenster öffnen</Button>
        {/snippet}
      </EmptyState>
    </div>
  {/if}
</div>

<Schnellansicht {z} />
<Umbenennen {z} />

<Dialog open={z.dialog === 'kuerzel'} title="Tastenkürzel" size="kuerzel" onclose={() => (z.dialog = null)}>
  <ShortcutList groups={kuerzel} />
</Dialog>

<Dialog open={z.dialog === 'ueber'} title="Über die Dateiverwaltung" size="rueckfrage" onclose={() => (z.dialog = null)}>
  <div class="grid gap-at-l6">
    <p class="flex items-center gap-at-l6 font-semibold"><Icon name="folder-tree" class="text-at-akzent" />Dateiverwaltung im Design {design.name}</p>
    <p class="text-at-text-2">Fassung <span class="font-at-zahl">{design.version}</span>. Alle Ordner und Dateien sind erfunden; Änderungen gelten nur bis zum Neuladen.</p>
  </div>
  {#snippet footer()}
    <Button variant="primary" onclick={() => (z.dialog = null)}>Fertig</Button>
  {/snippet}
</Dialog>

<ToastStack items={z.meldungen} ondismiss={(id) => z.verwerfe(id)}>
  {#snippet action(item)}
    {#if /** @type {any} */ (item).rueckgaengig && a.rueck.length}
      <Button
        size="sm"
        icon="rotate-left"
        onclick={() => {
          z.rueckgaengig();
          z.verwerfe(item.id);
        }}>Rückgängig</Button
      >
    {/if}
  {/snippet}
</ToastStack>
