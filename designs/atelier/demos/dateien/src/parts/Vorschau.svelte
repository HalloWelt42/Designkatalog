<script>
  // atelier/dateien-preview - Tafelspalte rechts (Vorgabe 5.2, B9, C2): Tafel Vorschau mit dem Bild der Auswahl (bei
  // anderen Dateien das Symbol der Art), Name und Art; Tafel Eigenschaften als Begriffsliste (Art, Größe, Maße oder
  // Dauer, Geändert, Ort). Mehrere gewählt: Anzahl, Summe der Größen und Arten; nichts gewählt: der offene Ordner.
  // In der Symbolleiste die Kopiervorgänge der Sitzung als schwebende Tafel. Einklappen blendet die Spalte aus.
  import { PanelDock, Panel, AspectRatio, Icon, FileKind, DescriptionList, ListGroup, EmptyState, ART_BY_ID } from '@designkatalog/atelier';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { artName, artAnzahl, artVonKnoten } from '../lib/ablage.svelte.js';
  import { objekte } from '../lib/zustand.svelte.js';
  import { groesseText, zeitLang } from '../data.js';

  /** @type {{ z: import('../lib/zustand.svelte.js').Dateiverwaltung }} */
  let { z } = $props();

  const a = $derived(z.ablage);
  const wahl = $derived(z.gewaehlt);
  /** Was die Vorschau zeigt: das erste gewählte Objekt, sonst der offene Ordner */
  const haupt = $derived(wahl[0] ?? z.ordnerKnoten);
  const art = $derived(haupt ? ART_BY_ID[artVonKnoten(haupt)] : ART_BY_ID.ordner);
  const bild = $derived(haupt?.bild ? bildFuer(haupt.bild) : null);

  const angaben = $derived.by(() => {
    if (!haupt) return [];
    if (wahl.length > 1) {
      const arten = new Map();
      for (const k of wahl) arten.set(artName(k), (arten.get(artName(k)) ?? 0) + 1);
      return [
        { term: 'Gewählt', value: objekte(wahl.length) },
        { term: 'Größe', value: groesseText(z.gewaehltGroesse), numeric: true },
        { term: 'Arten', value: [...arten].map(([n, c]) => artAnzahl(c, n)).join(', ') },
        { term: 'Ort', value: a.pfadText(/** @type {string} */ (wahl[0].eltern)) },
      ];
    }
    const k = haupt;
    return [
      { term: 'Art', value: artName(k) },
      { term: 'Größe', value: groesseText(a.groesse(k.id)), numeric: true },
      ...(k.ordner ? [{ term: 'Inhalt', value: `${objekte(a.kinder(k.id).length)}, ${a.anzahlDateien(k.id).toLocaleString('de-DE')} Dateien` }] : []),
      ...(k.masse ? [{ term: 'Maße', value: `${k.masse} px`, numeric: true }] : []),
      ...(k.dauer ? [{ term: 'Dauer', value: `${k.dauer} min`, numeric: true }] : []),
      { term: 'Geändert', value: zeitLang(k.geaendert), numeric: true },
      { term: 'Ort', value: k.eltern ? a.pfadText(k.eltern) : 'oberste Ebene' },
    ];
  });

  const symbole = [{ id: 'vorgaenge', label: 'Kopiervorgänge', icon: 'clock-rotate-left' }];
</script>

<div data-el="atelier/dateien-preview" class="flex h-full min-h-0">
  <PanelDock symbols={symbole} bind:collapsed={() => !z.zeigeVorschau, (v) => (z.zeigeVorschau = !v)} label="Vorschau und Eigenschaften" class="h-full">
    {#snippet children()}
      <Panel title="Vorschau" collapsible={false}>
        {#snippet children()}
          <AspectRatio ratio="karte" label="Keine Vorschau">
            {#snippet cover()}
              {#if bild}
                <Bild {bild} eager />
              {:else}
                <span class="grid size-full place-items-center bg-at-feld">
                  <Icon name={art.icon} variant={art.iconVariant} class={['text-[calc(3rem*var(--at-faktor))]', art.text]} />
                </span>
              {/if}
            {/snippet}
          </AspectRatio>
          {#if haupt}
            <div class="grid min-w-0 gap-at-l2 pt-at-l2">
              <p class="truncate font-semibold" title={haupt.name}>{haupt.name}</p>
              <p class="flex min-w-0 items-center gap-at-l6 text-at-status text-at-text-2">
                <FileKind name={haupt.name} art={haupt.ordner ? 'ordner' : undefined} />
                {#if wahl.length > 1}<span>und {objekte(wahl.length - 1)} mehr</span>{:else}<span class="whitespace-nowrap">{groesseText(a.groesse(haupt.id))}</span>{/if}
              </p>
            </div>
          {/if}
        {/snippet}
      </Panel>
      <Panel title="Eigenschaften" collapsible={false} grow>
        {#snippet children()}
          <DescriptionList items={angaben} />
        {/snippet}
      </Panel>
    {/snippet}
    {#snippet floating(id, close)}
      <Panel title="Kopiervorgänge" floating onclose={close}>
        {#snippet children()}
          {#if z.vorgaenge.length}
            <ListGroup
              label="Kopiervorgänge dieser Sitzung"
              items={z.vorgaenge.map((v) => ({ id: v.id, label: v.label, icon: v.ok ? 'check' : 'xmark', sub: v.ok ? 'kopiert' : 'abgebrochen', meta: v.zeit }))}
            />
          {:else}
            <EmptyState compact text="Noch nichts kopiert. Kopieren nach im Kontextmenü startet einen Vorgang." />
          {/if}
        {/snippet}
      </Panel>
    {/snippet}
  </PanelDock>
</div>
