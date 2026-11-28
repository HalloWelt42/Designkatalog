<script>
  // Seitenteil atelier/bildbearbeitung-navigator: Navigator (C2) mit dem ganzen Bild als Vorschau (dieselbe Zeichnung
  // wie die Leinwand, mit allen Ebenen und Korrekturen) und dem sichtbaren Ausschnitt als Sichtrahmen in fester
  // Bildfarbe. Klick oder Ziehen in der Vorschau holt die Stelle in die Mitte der Arbeitsfläche; Pfeiltasten auf der
  // Vorschau verschieben den Ausschnitt (Fokus: der Sichtrahmen wird kräftiger). Die Vorschau ist höchstens 22 % der Fensterhöhe hoch, damit die übrigen Tafeln Platz behalten. Darunter der Zoom als Schieber mit Zahlfeld und Knöpfen für kleiner und größer.
  import { IconButton, NumberField, Slider } from '@designkatalog/atelier';
  import Dokument from './Dokument.svelte';

  /**
   * @type {{ dok: any, sicht: { x: number, y: number, w: number, h: number }, zoom: number, schriftStand?: number,
   *   onzeige: (p: { x: number, y: number }) => void, onzoom: (zoom: number) => void, onschritt: (richtung: 1 | -1) => void }}
   */
  let { dok, sicht, zoom, schriftStand = 0, onzeige, onzoom, onschritt } = $props();

  /** @type {HTMLDivElement} */
  let feld;
  const prozent = $derived(Math.round(zoom * 100));

  // Sichtrahmen auf das Bild begrenzt
  const rahmen = $derived.by(() => {
    const x0 = Math.max(0, sicht.x);
    const y0 = Math.max(0, sicht.y);
    const x1 = Math.min(dok.breite, sicht.x + sicht.w);
    const y1 = Math.min(dok.hoehe, sicht.y + sicht.h);
    return { l: (x0 / dok.breite) * 100, t: (y0 / dok.hoehe) * 100, w: (Math.max(0, x1 - x0) / dok.breite) * 100, h: (Math.max(0, y1 - y0) / dok.hoehe) * 100 };
  });

  /** @param {PointerEvent} ev */
  function stelle(ev) {
    const r = feld.getBoundingClientRect();
    onzeige({ x: ((ev.clientX - r.left) / r.width) * dok.breite, y: ((ev.clientY - r.top) / r.height) * dok.hoehe });
  }
  /** @param {PointerEvent & { currentTarget: HTMLDivElement }} ev */
  function down(ev) {
    if (ev.button !== 0) return;
    ev.currentTarget.setPointerCapture(ev.pointerId);
    stelle(ev);
  }
  /** @param {KeyboardEvent} ev */
  function taste(ev) {
    const d = ev.shiftKey ? 0.25 : 0.05;
    const schritt = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, -d], ArrowDown: [0, d] }[ev.key];
    if (!schritt) return;
    ev.preventDefault();
    onzeige({ x: sicht.x + sicht.w / 2 + schritt[0] * dok.breite, y: sicht.y + sicht.h / 2 + schritt[1] * dok.hoehe });
  }
</script>

<div data-el="atelier/bildbearbeitung-navigator" class="grid min-w-0 gap-at-l6">
  <div
    bind:this={feld}
    role="slider"
    tabindex="0"
    aria-label="Ausschnitt im Navigator"
    aria-valuetext="Ausschnitt ab {Math.round(Math.max(0, sicht.x))} x {Math.round(Math.max(0, sicht.y))} px; Pfeile verschieben"
    aria-valuenow={Math.round(Math.max(0, sicht.x))}
    title="Klicken oder ziehen holt die Stelle in die Mitte"
    class="group/nav relative mx-auto w-full cursor-pointer overflow-hidden bg-at-feld shadow-[0_0_0_1px_var(--at-rand)] outline-none"
    style:aspect-ratio="{dok.breite} / {dok.hoehe}"
    style:max-width="calc(22dvh * {dok.breite / dok.hoehe})"
    onpointerdown={down}
    onpointermove={(e) => e.buttons === 1 && stelle(e)}
    onkeydown={taste}
  >
    <Dokument {dok} praefix="nav" vorschau {schriftStand} />
    <span
      class="pointer-events-none absolute shadow-[inset_0_0_0_2px_var(--at-sichtrahmen)] group-focus-visible/nav:shadow-[inset_0_0_0_3px_var(--at-sichtrahmen)]"
      style:left="{rahmen.l}%"
      style:top="{rahmen.t}%"
      style:width="{rahmen.w}%"
      style:height="{rahmen.h}%"
    ></span>
  </div>
  <div class="flex min-w-0 items-center gap-at-l4">
    <IconButton variant="klein" label="Verkleinern" icon="magnifying-glass-minus" shortcut="⌘-" onclick={() => onschritt(-1)} />
    <span class="min-w-0 flex-1"><Slider label="Zoom" value={prozent} min={5} max={800} vorgabe={100} onchange={(v) => onzoom(v / 100)} /></span>
    <IconButton variant="klein" label="Vergrößern" icon="magnifying-glass-plus" shortcut="⌘+" onclick={() => onschritt(1)} />
    <NumberField label="Zoom" showLabel={false} value={prozent} unit="%" min={5} max={800} vorgabe={100} width="b54" onchange={(v) => onzoom(v / 100)} />
  </div>
</div>
