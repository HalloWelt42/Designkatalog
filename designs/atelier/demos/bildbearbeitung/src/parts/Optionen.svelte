<script>
  // Optionsleiste des gewählten Werkzeugs (B4) aus atelier/options-bar: jede Option wirkt sofort auf die gewählte
  // Ebene, die Auswahl oder das nächste Setzen. Verschieben zeigt Lage und Größe am Bezugspunkt, Drehen und den
  // Transformationsrahmen; Rechteckauswahl das Seitenverhältnis und die Größe der Auswahl; Pipette den Aufnahmebereich
  // und die zuletzt genommene Farbe; Pinsel und Radierer Größe, Härte und Deckkraft; Text Schrift, Größe, Ausrichtung
  // und Farbe; Hand und Zoom die Ansichtsgrößen.
  import {
    OptionsBar,
    NumberField,
    Select,
    Checkbox,
    ReferencePoint,
    Dimensions,
    AngleField,
    Slider,
    Segmented,
    ColorSwatch,
    Button,
    OPTION,
  } from '@designkatalog/atelier';
  import { SCHRIFTEN, WERKZEUG } from '../data.js';
  import { wb, dok, ebene, fixiert, allesWaehlen, auswahlAufheben } from '../lib/werkbank.svelte.js';
  import { kastenVon, lageAm, BEZUG } from '../lib/geometrie.js';

  /** @type {{ zoomAuf: (z: number) => void, einpassen: () => void, pipetteFarbe?: string, onfarbe: () => void }} */
  let { zoomAuf, einpassen, pipetteFarbe = '', onfarbe } = $props();

  const w = $derived(WERKZEUG[wb.werkzeug]);
  const e = $derived(ebene());
  const d = $derived(dok());
  const pixel = $derived(!!e && e.kind !== 'einstellung' && e.kind !== 'gruppe');
  const kasten = $derived(pixel ? kastenVon(e, d) : null);
  const am = $derived(kasten ? lageAm(kasten, wb.bezug) : { x: 0, y: 0 });
  const sperrgrund = $derived(!e ? 'Erst eine Ebene wählen' : !pixel ? 'Einstellungsebenen haben keine Lage' : fixiert(e) ? `${e.name} ist fixiert` : '');

  /** Lage am Bezugspunkt setzen @param {'x' | 'y'} achse @param {number} wert */
  function setzeLage(achse, wert) {
    if (!kasten || !e) return;
    const [bx, by] = BEZUG[/** @type {keyof typeof BEZUG} */ (wb.bezug)];
    if (achse === 'x') e.x = Math.round(wert - kasten.w * bx);
    else e.y = Math.round(wert - kasten.h * by);
  }
  /** Größe in Prozent um den Bezugspunkt @param {{ width: number, height: number }} m */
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

  const VERHAELTNISSE = [
    { value: 'frei', label: 'Frei' },
    { value: '1:1', label: '1 : 1' },
    { value: '3:2', label: '3 : 2' },
    { value: '16:9', label: '16 : 9' },
  ];
  const textEbene = $derived(e?.kind === 'text' ? e : null);
  const textZiel = $derived(textEbene ?? wb.textVorgabe);
  const AUSRICHTUNG = [
    { value: 'links', label: 'Links', icon: 'align-left' },
    { value: 'mitte', label: 'Mitte', icon: 'align-center' },
    { value: 'rechts', label: 'Rechts', icon: 'align-right' },
  ];
  const mal = $derived(wb.werkzeug === 'radierer' ? wb.radierer : wb.pinsel);
</script>

{#if wb.werkzeug === 'verschieben'}
  <OptionsBar tool={w.label} icon={w.icon} note={sperrgrund && e ? sperrgrund : undefined}>
    <Checkbox label="Automatisch wählen" bind:checked={wb.automatisch} />
    <span class={OPTION}><span class="at-beschriftung">Bezugspunkt:</span><ReferencePoint label="Bezugspunkt" bind:value={wb.bezug} /></span>
    <span class={OPTION}>
      <NumberField label="X:" value={am.x} unit="px" min={-9999} max={9999} width="b62" disabled={!!sperrgrund} reason={sperrgrund} onchange={(v) => setzeLage('x', v)} />
      <NumberField label="Y:" value={am.y} unit="px" min={-9999} max={9999} width="b62" disabled={!!sperrgrund} reason={sperrgrund} onchange={(v) => setzeLage('y', v)} />
    </span>
    <Dimensions width={e?.sx ?? 100} height={e?.sy ?? 100} unit="%" min={1} max={1000} disabled={!!sperrgrund} reason={sperrgrund} onchange={setzeGroesse} />
    <AngleField label="Drehen" value={e?.rot ?? 0} disabled={!!sperrgrund} reason={sperrgrund} onchange={(v) => e && (e.rot = v)} />
    <Checkbox label="Transformationsrahmen" bind:checked={wb.rahmen} />
  </OptionsBar>
{:else if wb.werkzeug === 'rechteck'}
  <OptionsBar tool={w.label} icon={w.icon}>
    <span class={OPTION}><span class="at-beschriftung">Seitenverhältnis:</span><Select label="Seitenverhältnis" bind:value={wb.verhaeltnis} width="frei" options={VERHAELTNISSE} /></span>
    {#if d.rechteck}
      <span class={OPTION}><span class="at-beschriftung">Auswahl:</span><span class="at-zahl whitespace-nowrap">{d.rechteck.w} x {d.rechteck.h}</span><span class="at-einheit">px</span></span>
    {:else}
      <span class="text-at-text-3">Ziehen zieht eine Auswahl auf, Esc hebt sie auf.</span>
    {/if}
    <Button size="sm" icon="expand" onclick={allesWaehlen}>Alles auswählen</Button>
    <Button size="sm" icon="xmark" disabled={!d.rechteck} reason="Es gibt keine Auswahl" onclick={auswahlAufheben}>Auswahl aufheben</Button>
  </OptionsBar>
{:else if wb.werkzeug === 'pipette'}
  <OptionsBar tool={w.label} icon={w.icon}>
    <span class={OPTION}>
      <span class="at-beschriftung">Aufnahmebereich:</span>
      <Select
        label="Aufnahmebereich"
        bind:value={wb.pipetteBereich}
        width="frei"
        options={[{ value: '1', label: '1 Pixel' }, { value: '3', label: '3 x 3 Durchschnitt' }, { value: '5', label: '5 x 5 Durchschnitt' }]}
      />
    </span>
    <span class={OPTION}><span class="at-beschriftung">Vordergrund:</span><ColorSwatch color={wb.vorn} name="Vordergrundfarbe" onpick={onfarbe} /><span class="at-zahl">{wb.vorn.toUpperCase()}</span></span>
    {#if pipetteFarbe}<span class="text-at-text-3">Zuletzt aufgenommen: <span class="at-zahl">{pipetteFarbe.toUpperCase()}</span></span>{/if}
  </OptionsBar>
{:else if wb.werkzeug === 'pinsel' || wb.werkzeug === 'radierer'}
  <OptionsBar tool={w.label} icon={w.icon}>
    <span class={OPTION}><NumberField label="Größe:" bind:value={mal.groesse} unit="px" min={1} max={500} vorgabe={40} width="b54" /></span>
    <span class={OPTION}><span class="at-beschriftung">Härte:</span><Slider label="Härte" length="optionen" bind:value={mal.haerte} unit="%" vorgabe={70} /><NumberField label="Härte" showLabel={false} bind:value={mal.haerte} unit="%" min={0} max={100} width="b46" /></span>
    <span class={OPTION}><span class="at-beschriftung">Deckkraft:</span><Slider label="Deckkraft" length="optionen" bind:value={mal.deckkraft} unit="%" vorgabe={100} /><NumberField label="Deckkraft" showLabel={false} bind:value={mal.deckkraft} unit="%" min={1} max={100} width="b46" /></span>
    {#if wb.werkzeug === 'pinsel'}
      <span class={OPTION}><span class="at-beschriftung">Farbe:</span><ColorSwatch color={wb.vorn} name="Vordergrundfarbe" onpick={onfarbe} /></span>
    {/if}
    <span class="text-at-text-3">{e && e.kind === 'bild' && !e.quelle && !e.fuellung ? `Malt auf ${e.name}` : 'Malt auf eine neue Malebene'}</span>
  </OptionsBar>
{:else if wb.werkzeug === 'text'}
  <OptionsBar tool={w.label} icon={w.icon}>
    <span class={OPTION}><span class="at-beschriftung">Schrift:</span><Select label="Schrift" bind:value={textZiel.schrift} width="b120" options={SCHRIFTEN} /></span>
    <span class={OPTION}><NumberField label="Größe:" bind:value={textZiel.groesse} unit="px" min={8} max={600} vorgabe={96} width="b54" /></span>
    <span class={OPTION}><span class="at-beschriftung">Ausrichtung:</span><Segmented label="Ausrichtung" iconOnly bind:value={textZiel.ausrichtung} options={AUSRICHTUNG} /></span>
    <span class={OPTION}><span class="at-beschriftung">Farbe:</span><ColorSwatch color={textEbene?.farbe ?? wb.vorn} name="Textfarbe" onpick={onfarbe} /></span>
    <span class="text-at-text-3">{textEbene ? `Ändert ${textEbene.name}` : 'Klick ins Bild setzt einen neuen Text'}</span>
  </OptionsBar>
{:else}
  <OptionsBar tool={w.label} icon={w.icon}>
    {#if wb.werkzeug === 'zoom'}
      <span class={OPTION}>
        <span class="at-beschriftung">Klick:</span>
        <Segmented label="Klick" bind:value={wb.zoomRichtung} options={[{ value: 'rein', label: 'Vergrößern', icon: 'magnifying-glass-plus' }, { value: 'raus', label: 'Verkleinern', icon: 'magnifying-glass-minus' }]} />
      </span>
    {/if}
    <Button size="sm" icon="expand" onclick={einpassen}>Ganzes Bild</Button>
    <Button size="sm" onclick={() => zoomAuf(1)}>100 %</Button>
    <span class="text-at-text-3">{wb.werkzeug === 'hand' ? 'Ziehen verschiebt den Ausschnitt.' : 'Wahltaste beim Klick kehrt die Richtung um.'}</span>
  </OptionsBar>
{/if}
