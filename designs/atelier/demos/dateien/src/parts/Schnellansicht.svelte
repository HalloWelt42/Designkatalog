<script>
  // atelier/dateien-quicklook - Schnellansicht einer Datei im Dialog (B13): Bild in seinem Seitenverhältnis (höchstens
  // 55 % der Fensterhöhe) oder das Symbol der Art, darunter die Angaben als Info-Raster. Vorherige und nächste Datei
  // des Ordners über die Knöpfe oder Pfeil links und rechts; Esc schließt.
  import { Dialog, Button, IconButton, Icon, DescriptionList, ART_BY_ID } from '@designkatalog/atelier';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { artName, artVonKnoten } from '../lib/ablage.svelte.js';
  import { groesseText, zeitLang } from '../data.js';

  /** @type {{ z: import('../lib/zustand.svelte.js').Dateiverwaltung }} */
  let { z } = $props();

  const dateien = $derived(z.inhalt.filter((k) => !k.ordner));
  const k = $derived(z.gewaehlt.find((g) => !g.ordner));
  const index = $derived(k ? dateien.findIndex((d) => d.id === k.id) : -1);
  const bild = $derived(k?.bild ? bildFuer(k.bild) : null);
  const art = $derived(k ? ART_BY_ID[artVonKnoten(k)] : ART_BY_ID.sonst);

  /** @param {number} schritt */
  function blaettern(schritt) {
    const next = dateien[index + schritt];
    if (next) z.auswahl = [next.id];
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (z.dialog !== 'schnellansicht') return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      blaettern(event.key === 'ArrowRight' ? 1 : -1);
    }
  }
</script>

<svelte:window {onkeydown} />

<Dialog
  open={z.dialog === 'schnellansicht' && !!k}
  title={k?.name ?? 'Schnellansicht'}
  size="standard"
  draggable
  onclose={() => (z.dialog = null)}
  initial="[data-schnell-schliessen]"
>
  {#snippet head()}
    <span class="ml-auto inline-flex items-center gap-at-l1">
      <IconButton label="Vorherige Datei" icon="chevron-left" shortcut="←" disabled={index <= 0} reason="Das ist die erste Datei im Ordner" onclick={() => blaettern(-1)} />
      <span class="font-at-zahl text-at-status whitespace-nowrap text-at-text-2">{index + 1} / {dateien.length}</span>
      <IconButton label="Nächste Datei" icon="chevron-right" shortcut="→" disabled={index >= dateien.length - 1} reason="Das ist die letzte Datei im Ordner" onclick={() => blaettern(1)} />
    </span>
  {/snippet}
  {#if k}
    <div data-el="atelier/dateien-quicklook" class="grid gap-at-l8">
      {#if bild}
        <div
          class="mx-auto overflow-hidden bg-at-feld shadow-at-leinwand"
          style="aspect-ratio: {bild.breite} / {bild.hoehe}; width: min(100%, calc(55vh * {bild.breite} / {bild.hoehe}))"
        >
          <Bild {bild} eager />
        </div>
      {:else}
        <div class="grid h-[calc(12rem*var(--at-faktor))] place-items-center border border-at-rand bg-at-feld">
          <span class="grid justify-items-center gap-at-l6 text-at-status text-at-text-2">
            <Icon name={art.icon} variant={art.iconVariant} class={['text-[calc(4rem*var(--at-faktor))]', art.text]} />
            Für {artName(k)} gibt es keine Bildvorschau.
          </span>
        </div>
      {/if}
      <DescriptionList
        variant="stapel"
        class="grid-cols-[repeat(auto-fit,minmax(calc(8rem*var(--at-faktor)),1fr))]"
        items={[
          { term: 'Art', value: artName(k) },
          { term: 'Größe', value: groesseText(k.groesse), numeric: true },
          ...(k.masse ? [{ term: 'Maße', value: `${k.masse} px`, numeric: true }] : []),
          ...(k.dauer ? [{ term: 'Dauer', value: `${k.dauer} min`, numeric: true }] : []),
          { term: 'Geändert', value: zeitLang(k.geaendert), numeric: true },
          { term: 'Ort', value: z.ablage.pfadText(/** @type {string} */ (k.eltern)) },
        ]}
      />
    </div>
  {/if}
  {#snippet footer()}
    <Button data-schnell-schliessen onclick={() => (z.dialog = null)}>Schließen</Button>
  {/snippet}
</Dialog>
