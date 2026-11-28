<script>
  // atelier/dateien-toolbar - Werkzeugleiste der Dateiverwaltung (Vorgabe 5.2, B4): Zurück, Vor und Übergeordneter
  // Ordner als Symbolknöpfe (gesperrt mit Grund), der Pfad als Brotkrumen, die Ansicht als Segment (Symbole, Liste,
  // Spalten), Sortieren als Knopfmenü, In den Papierkorb und rechts die Suche mit Trefferzahl. Bricht bei großer Schrift um.
  import { Toolbar, IconButton, Breadcrumb, Segmented, MenuButton, SearchInput, Divider } from '@designkatalog/atelier';
  import { menue } from '../lib/befehle.js';
  import { ANSICHT_NAMEN } from '../lib/zustand.svelte.js';

  /** @type {{ z: import('../lib/zustand.svelte.js').Dateiverwaltung, befehle: Map<string, import('../lib/befehle.js').Befehl> }} */
  let { z, befehle } = $props();

  const ansichten = [
    { value: 'symbole', label: ANSICHT_NAMEN.symbole, icon: 'table-cells-large', title: 'Als Symbole (⌥⌘1)' },
    { value: 'liste', label: ANSICHT_NAMEN.liste, icon: 'list', title: 'Als Liste (⌥⌘2)' },
    { value: 'spalten', label: ANSICHT_NAMEN.spalten, icon: 'table-columns', title: 'Als Spalten (⌥⌘3)' },
  ];

  /** Zustand eines Befehls für einen Knopf: gesperrt und Grund @param {string} id */
  function knopf(id) {
    const b = /** @type {import('../lib/befehle.js').Befehl} */ (befehle.get(id));
    const bereit = b.bereit?.() ?? true;
    return { disabled: bereit !== true, reason: bereit === true ? undefined : bereit, onclick: () => b.run(), shortcut: b.shortcut };
  }

  const pfad = $derived(z.ablage.pfad(z.ordner));
  const krumen = $derived(pfad.map((k, i) => ({ label: k.name, icon: i === 0 ? k.icon : undefined, value: k.id })));
  const sortMenue = $derived(menue(['sort-name', 'sort-geaendert', 'sort-groesse', 'sort-art', { sep: true }, 'sort-ab'], befehle));
  const suche = $derived(knopf('suchen'));
</script>

<Toolbar data-el="atelier/dateien-toolbar" label="Werkzeugleiste der Dateiverwaltung">
  <span class="inline-flex flex-none items-center gap-at-l1">
    <IconButton label="Zurück" icon="chevron-left" {...knopf('zurueck')} />
    <IconButton label="Vor" icon="chevron-right" {...knopf('vor')} />
    <IconButton label="Übergeordneter Ordner" icon="arrow-turn-up" {...knopf('hoch')} />
  </span>
  <Breadcrumb items={krumen} max={5} label="Pfad des Ordners" onnavigate={(_, i) => z.oeffneOrdner(pfad[i].id)} class="min-w-[calc(12rem*var(--at-faktor))] flex-[1_1_18rem]" />
  <span class="inline-flex flex-none items-center gap-at-l6">
    <Segmented options={ansichten} bind:value={() => z.ansicht, (v) => z.setzeAnsicht(/** @type {any} */ (v))} label="Ansicht" iconOnly />
    <MenuButton label="Sortieren" icon="arrow-down-wide-short" iconOnly items={sortMenue} onselect={(e) => befehle.get(e.id)?.run()} />
    <Divider orientation="vertical" class="mx-0" />
    <IconButton label="In den Papierkorb" icon="trash-can" iconVariant="regular" {...knopf('papierkorb')} />
  </span>
  <SearchInput
    id="dateien-suche"
    bind:value={() => z.suche, (v) => z.setzeSuche(v)}
    label="Im Ordner suchen"
    placeholder="Im Ordner suchen"
    size="md"
    width="b200"
    shortcut="⌘F"
    count={z.suche.trim() ? z.inhalt.length : undefined}
    disabled={suche.disabled}
    reason={suche.reason}
    class="ml-auto"
  />
</Toolbar>
