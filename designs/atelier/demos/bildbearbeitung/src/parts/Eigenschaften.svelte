<script>
  // Inhalt der Tafel Eigenschaften (C4) aus atelier/inspector: je nach gewählter Ebene die Regler der
  // Einstellungsebene (Gradationskurve, Tonwertkorrektur, Licht, Farbe, Schärfe) mit Vorher zeigen und Zurücksetzen,
  // für Text Inhalt, Schrift und Größe, für Bild-, Form- und Textebenen Lage, Größe und Drehen. Alle Werte wirken
  // sofort auf das Bild und landen im Verlauf.
  import {
    Inspector,
    Curves,
    Levels,
    SliderRow,
    FormRow,
    NumberField,
    Select,
    TextInput,
    ReferencePoint,
    Dimensions,
    AngleField,
    Checkbox,
    IconButton,
    ColorSwatch,
  } from '@designkatalog/atelier';
  import { KORREKTUREN, SCHRIFTEN } from '../data.js';
  import { wb, dok, ebene, fixiert } from '../lib/werkbank.svelte.js';
  import { artVon } from '../lib/korrektur.js';
  import { kastenVon, lageAm, BEZUG } from '../lib/geometrie.js';

  /** @type {{ histogramm: Record<string, number[]> | null, onfarbe: () => void }} */
  let { histogramm, onfarbe } = $props();

  const d = $derived(dok());
  const e = $derived(ebene());
  const art = $derived(e?.kind === 'einstellung' ? artVon(e) : null);
  const titelArt = $derived(art ? KORREKTUREN[art] : null);
  const unten = $derived.by(() => {
    if (!e) return '';
    const i = d.ebenen.indexOf(e);
    return d.ebenen.slice(i + 1).find((/** @type {any} */ x) => x.kind !== 'einstellung')?.name ?? '';
  });
  const kasten = $derived(e && !art && e.kind !== 'gruppe' ? kastenVon(e, d) : null);
  const am = $derived(kasten ? lageAm(kasten, wb.bezug) : { x: 0, y: 0 });
  const sperre = $derived(e && fixiert(e) ? `${e.name} ist fixiert` : '');

  /** Korrektur auf ihre Vorgabe @param {any} ziel */
  function zuruecksetzen(ziel) {
    Object.assign(ziel, structuredClone(KORREKTUREN[artVon(ziel)].werte));
  }

  /** @param {'x' | 'y'} achse @param {number} wert */
  function setzeLage(achse, wert) {
    if (!kasten || !e) return;
    const [bx, by] = BEZUG[/** @type {keyof typeof BEZUG} */ (wb.bezug)];
    if (achse === 'x') e.x = Math.round(wert - kasten.w * bx);
    else e.y = Math.round(wert - kasten.h * by);
  }
  /** @param {{ width: number, height: number }} m */
  function setzeGroesse(m) {
    if (!kasten || !e) return;
    const vorher = lageAm(kasten, wb.bezug);
    e.sx = m.width;
    e.sy = m.height;
    const neu = kastenVon(e, d);
    const [bx, by] = BEZUG[/** @type {keyof typeof BEZUG} */ (wb.bezug)];
    e.x = Math.round(vorher.x - neu.w * bx);
    e.y = Math.round(vorher.y - neu.h * by);
  }
  const histo = $derived(histogramm ?? {});
</script>

{#if !e}
  <Inspector title="Eigenschaften" icon="sliders" place="keiner" empty="Keine Ebene gewählt. Eine Ebene in der Ebenenliste oder im Bild wählen." />
{:else if art && titelArt}
  <Inspector title="Einstellungsebene: {titelArt.label}" icon={titelArt.icon} layer={unten}>
    {#if art === 'kurve'}
      <Curves bind:points={e.punkte} histogram={histo} />
    {:else if art === 'tonwerte'}
      <Levels bind:value={e.tonwerte} histogram={histo.rgb ?? []} />
    {:else if art === 'licht'}
      <SliderRow label="Belichtung" bind:value={e.belichtung} min={-100} max={100} vorgabe={0} />
      <SliderRow label="Kontrast" bind:value={e.kontrast} min={-100} max={100} vorgabe={0} />
    {:else if art === 'farbe'}
      <SliderRow label="Sättigung" bind:value={e.saettigung} min={-100} max={100} vorgabe={0} track="saettigung" />
      <SliderRow label="Farbton" bind:value={e.farbton} min={-180} max={180} vorgabe={0} unit="°" track="farbton" />
    {:else if art === 'schaerfe'}
      <SliderRow label="Stärke" bind:value={e.staerke} min={0} max={100} vorgabe={0} unit="%" />
    {/if}
    {#snippet actions()}
      <IconButton label={e.visible === false ? 'Wirkung zeigen' : 'Vorher zeigen'} icon="eye" pressed={e.visible === false} onclick={() => (e.visible = e.visible === false)} />
      <IconButton label="Zurücksetzen" icon="rotate-left" onclick={() => zuruecksetzen(e)} />
    {/snippet}
  </Inspector>
{:else if e.kind === 'gruppe'}
  <Inspector title="Gruppe: {e.name}" icon="folder" place="keiner" empty="Gruppen haben keine eigenen Regler; Deckkraft und Mischmodus stehen in der Tafel Ebenen." />
{:else}
  <Inspector title={e.kind === 'text' ? 'Text' : 'Transformieren: Verschieben'} icon={e.kind === 'text' ? 'font' : 'arrows-up-down-left-right'}>
    {#if e.kind === 'text'}
      <FormRow label="Inhalt">{#snippet children({ id })}<TextInput {id} bind:value={e.text} />{/snippet}</FormRow>
      <FormRow label="Schrift">{#snippet children({ id })}<Select {id} bind:value={e.schrift} options={SCHRIFTEN} />{/snippet}</FormRow>
      <FormRow label="Größe" group>{#snippet children()}<NumberField label="Größe" showLabel={false} bind:value={e.groesse} unit="px" min={8} max={600} vorgabe={96} width="b62" /><ColorSwatch color={e.farbe} name="Textfarbe" onpick={onfarbe} />{/snippet}</FormRow>
    {/if}
    <FormRow label="Bezugspunkt" group>{#snippet children()}<ReferencePoint bind:value={wb.bezug} />{/snippet}</FormRow>
    <FormRow label="Lage" group>
      {#snippet children()}
        <NumberField label="X:" value={am.x} unit="px" min={-9999} max={9999} width="b62" disabled={!!sperre} reason={sperre} onchange={(v) => setzeLage('x', v)} />
        <NumberField label="Y:" value={am.y} unit="px" min={-9999} max={9999} width="b62" disabled={!!sperre} reason={sperre} onchange={(v) => setzeLage('y', v)} />
      {/snippet}
    </FormRow>
    <FormRow label="Größe" group>{#snippet children()}<Dimensions width={e.sx ?? 100} height={e.sy ?? 100} unit="%" min={1} max={1000} disabled={!!sperre} reason={sperre} onchange={setzeGroesse} />{/snippet}</FormRow>
    <FormRow label="Drehen" group>{#snippet children()}<AngleField value={e.rot ?? 0} showLabel={false} disabled={!!sperre} reason={sperre} onchange={(v) => (e.rot = v)} />{/snippet}</FormRow>
    <FormRow label="" group>{#snippet children()}<Checkbox label="Transformationsrahmen" bind:checked={wb.rahmen} />{/snippet}</FormRow>
  </Inspector>
{/if}
