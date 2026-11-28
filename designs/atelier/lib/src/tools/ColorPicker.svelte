<script>
  // atelier/color-picker - Farbwähler (D4 .be-farbwaehler): links das Feld Sättigung mal Helligkeit 200 x 200 zum Farbton,
  // daneben der Farbtonstreifen und der Deckkraftstreifen (16 px, Schachbrett), rechts neu und bisher (60 px), "Aus dem
  // Bild" und "Zu Farbfeldern", die Felder F S H und R G B in Chakra Petch (52 px) mit Einheiten, Hex und die zuletzt
  // genutzten Farben. Feld und Streifen folgen dem Zeiger (Drücken setzt, Ziehen folgt) und den Pfeiltasten (Umschalt
  // zehnfach); der Fokus vergrößert den Anfasser (Zeichen im Bild, kein Ring). Klick auf "bisher" stellt die alte Farbe
  // wieder her. Als schwebende Tafel mit Titel und Fuß Abbrechen und OK steht er in einer Tafel (Panel floating).
  // Der Wert ist Hex ("#E8590C"); alle Teile rechnen aus einer Wahrheit F S H (tools/farbe.js).
  import { untrack } from 'svelte';
  import Button from '../actions/Button.svelte';
  import NumberField from './NumberField.svelte';
  import InputGroup from '../forms/InputGroup.svelte';
  import Swatches from './Swatches.svelte';
  import { QUIET } from '../foundations/classes.js';
  import { fshZuRgb, rgbZuFsh, rgbZuHex, hexZuFsh, fshZuCss } from './farbe.js';

  /**
   * @type {{
   *   value?: string, original?: string, alpha?: number, recent?: { color: string, name?: string }[], label?: string,
   *   onchange?: (hex: string) => void, onpickimage?: () => void, onaddswatch?: (hex: string) => void, class?: string
   * }}
   */
  let {
    value = $bindable('#E8590C'),
    original,
    alpha = $bindable(100),
    recent = [],
    label = 'Farbwähler',
    onchange,
    onpickimage,
    onaddswatch,
    class: className = '',
  } = $props();

  // Anfangswerte bewusst nur einmal: "bisher" bleibt die Farbe beim Öffnen
  const start = untrack(() => hexZuFsh(value)) ?? { f: 22, s: 95, h: 91 };
  let fsh = $state({ ...start });
  const before = untrack(() => original ?? value);
  const rgb = $derived(fshZuRgb(fsh));
  const hex = $derived(`#${rgbZuHex(rgb)}`);
  let hexText = $state(rgbZuHex(fshZuRgb(start)));
  let hexError = $state('');

  // Wert von außen übernehmen, solange er nicht von hier kommt
  $effect(() => {
    if (value && value.toUpperCase() !== hex.toUpperCase()) {
      const next = hexZuFsh(value);
      if (next) fsh = next;
    }
  });

  function publish() {
    hexText = rgbZuHex(rgb);
    hexError = '';
    if (value?.toUpperCase() === hex) return;
    value = hex;
    onchange?.(hex);
  }
  /** @param {Partial<{ f: number, s: number, h: number }>} part */
  function setFsh(part) {
    fsh = { ...fsh, ...part };
    publish();
  }
  /** @param {Partial<{ r: number, g: number, b: number }>} part */
  function setRgb(part) {
    const next = rgbZuFsh({ ...rgb, ...part });
    // Farbton bei Grau behalten
    fsh = next.s === 0 ? { ...next, f: fsh.f } : next;
    publish();
  }
  /** @param {string} text */
  function setHex(text) {
    const next = hexZuFsh(text);
    if (!next) {
      hexError = 'Hex mit 3 oder 6 Stellen, etwa E8590C';
      return;
    }
    fsh = next;
    publish();
  }

  /** Zeigerbedienung für Feld und Streifen @param {HTMLElement} node @param {(x: number, y: number) => void} apply */
  function pointer(node, apply) {
    let on = false;
    const at = (/** @type {PointerEvent} */ e) => {
      const r = node.getBoundingClientRect();
      apply(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)));
    };
    const down = (/** @type {PointerEvent} */ e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      node.focus();
      node.setPointerCapture(e.pointerId);
      on = true;
      at(e);
    };
    const move = (/** @type {PointerEvent} */ e) => on && at(e);
    const up = () => (on = false);
    node.addEventListener('pointerdown', down);
    node.addEventListener('pointermove', move);
    node.addEventListener('pointerup', up);
    node.addEventListener('pointercancel', up);
    return {
      update(/** @type {(x: number, y: number) => void} */ next) {
        apply = next;
      },
      destroy() {
        node.removeEventListener('pointerdown', down);
        node.removeEventListener('pointermove', move);
        node.removeEventListener('pointerup', up);
        node.removeEventListener('pointercancel', up);
      },
    };
  }

  /** @param {KeyboardEvent} event */
  function fieldKey(event) {
    const d = event.shiftKey ? 10 : 1;
    const moves = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, d], ArrowDown: [0, -d] };
    const m = moves[/** @type {keyof typeof moves} */ (event.key)];
    if (!m) return;
    event.preventDefault();
    setFsh({ s: Math.min(100, Math.max(0, fsh.s + m[0])), h: Math.min(100, Math.max(0, fsh.h + m[1])) });
  }
  /** @param {KeyboardEvent} event @param {'f' | 'a'} which */
  function stripKey(event, which) {
    const d = event.shiftKey ? 10 : 1;
    const dir = { ArrowUp: -d, ArrowLeft: -d, ArrowDown: d, ArrowRight: d }[event.key];
    if (!dir) return;
    event.preventDefault();
    if (which === 'f') setFsh({ f: (fsh.f + dir + 360) % 360 });
    else alpha = Math.min(100, Math.max(0, alpha - dir));
  }

  const strip = 'relative block h-[calc(12.5rem*var(--at-faktor))] w-at-schieber touch-none border border-at-rand outline-none cursor-default';
  const marker = 'pointer-events-none absolute -right-at-l4 -left-at-l4 h-at-l3 -translate-y-1/2 border border-at-anfasser shadow-[0_0_0_1px_var(--at-ameise-b)]';
  const markerFocus = 'group-focus-visible/streifen:h-at-l5';
</script>

<div
  data-el="atelier/color-picker"
  role="group"
  aria-label={label}
  class={['grid grid-cols-[calc(12.5rem*var(--at-faktor))_var(--at-h-schieber)_var(--at-h-schieber)_minmax(0,1fr)] gap-at-l8', className]}
  style:--farbton={fsh.f}
>
  <!-- Feld: Sättigung nach rechts, Helligkeit nach oben -->
  <span
    role="slider"
    tabindex="0"
    aria-label="Sättigung und Helligkeit"
    aria-valuetext={`Sättigung ${fsh.s} %, Helligkeit ${fsh.h} %`}
    aria-valuenow={fsh.s}
    use:pointer={(x, y) => setFsh({ s: Math.round(x * 100), h: Math.round((1 - y) * 100) })}
    onkeydown={fieldKey}
    class="group/feld relative block size-[calc(12.5rem*var(--at-faktor))] touch-none border border-at-rand outline-none cursor-crosshair"
    style:background="linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, hsl({fsh.f} 100% 50%))"
  >
    <span
      class="pointer-events-none absolute size-at-l10 -translate-1/2 rounded-full border border-at-anfasser shadow-[0_0_0_1px_var(--at-ameise-b)] group-focus-visible/feld:size-at-l12"
      style:left="{fsh.s}%"
      style:top="{100 - fsh.h}%"
    ></span>
  </span>
  <!-- Farbtonstreifen -->
  <span
    role="slider"
    tabindex="0"
    aria-label="Farbton"
    aria-orientation="vertical"
    aria-valuemin={0}
    aria-valuemax={360}
    aria-valuenow={fsh.f}
    aria-valuetext={`${fsh.f} Grad`}
    use:pointer={(_, y) => setFsh({ f: Math.round(y * 359) })}
    onkeydown={(e) => stripKey(e, 'f')}
    class={['group/streifen', strip]}
    style:background="linear-gradient(to bottom, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)"
  >
    <span class={[marker, markerFocus]} style:top="{(fsh.f / 359) * 100}%"></span>
  </span>
  <!-- Deckkraftstreifen auf Schachbrett -->
  <span
    role="slider"
    tabindex="0"
    aria-label="Deckkraft"
    aria-orientation="vertical"
    aria-valuemin={0}
    aria-valuemax={100}
    aria-valuenow={alpha}
    aria-valuetext={`${alpha} %`}
    use:pointer={(_, y) => (alpha = Math.round((1 - y) * 100))}
    onkeydown={(e) => stripKey(e, 'a')}
    class={['group/streifen', strip]}
    style:background="linear-gradient(to bottom, {hex}, transparent), repeating-conic-gradient(var(--at-schachbrett-a) 0 25%, var(--at-schachbrett-b) 0 50%) 0 0 / 8px 8px"
  >
    <span class={[marker, markerFocus]} style:top="{100 - alpha}%"></span>
  </span>
  <!-- rechts: neu und bisher, Knöpfe, Werte, zuletzt -->
  <div class="flex min-w-0 flex-col gap-at-l6">
    <div class="flex min-w-0 flex-wrap items-start gap-at-l8">
      <div class="grid w-[calc(3.75rem*var(--at-faktor))] shrink-0 grid-rows-[var(--at-h-reiterzeile)_var(--at-h-reiterzeile)] border border-at-rand">
        <span class="block" style:background-color={hex} title="neu" aria-hidden="true"></span>
        <button
          type="button"
          class="block cursor-default p-0 outline-none focus-visible:h-[80%]"
          style:background-color={before}
          aria-label={`Bisherige Farbe ${before.toUpperCase()} wiederherstellen`}
          title="bisher: Klick stellt sie wieder her"
          onclick={() => setHex(before)}
        ></button>
      </div>
      <div class="flex min-w-0 flex-col items-stretch gap-at-l4">
        <Button size="sm" icon="eye-dropper" onclick={() => onpickimage?.()}>Aus dem Bild</Button>
        <Button size="sm" icon="plus" onclick={() => onaddswatch?.(hex)}>Zu Farbfeldern</Button>
      </div>
    </div>
    <div class="grid w-max grid-cols-[auto_var(--at-b-wert)_auto_var(--at-b-wert)] items-center gap-x-at-l4 gap-y-at-l4 text-at-text-2">
      <NumberField contents label="F" value={fsh.f} unit="°" min={0} max={359} width="voll" onchange={(v) => setFsh({ f: v })} />
      <NumberField contents label="R" value={rgb.r} min={0} max={255} width="voll" onchange={(v) => setRgb({ r: v })} />
      <NumberField contents label="S" value={fsh.s} unit="%" min={0} max={100} width="voll" onchange={(v) => setFsh({ s: v })} />
      <NumberField contents label="G" value={rgb.g} min={0} max={255} width="voll" onchange={(v) => setRgb({ g: v })} />
      <NumberField contents label="H" value={fsh.h} unit="%" min={0} max={100} width="voll" onchange={(v) => setFsh({ h: v })} />
      <NumberField contents label="B" value={rgb.b} min={0} max={255} width="voll" onchange={(v) => setRgb({ b: v })} />
      <span class="at-beschriftung">#</span>
      <span class="col-span-3">
        <InputGroup
          label="Hex"
          numeric
          maxlength={7}
          bind:value={hexText}
          error={hexError || undefined}
          width="b120"
          onchange={setHex}
          onkeydown={(e) => e.key === 'Enter' && setHex(e.currentTarget.value)}
        />
      </span>
    </div>
    {#if hexError}<p class="text-at-einheit text-at-gefahr" role="alert">{hexError}</p>{/if}
    <div class="grid gap-at-l3">
      <span class={QUIET}>Zuletzt</span>
      <Swatches swatches={recent} size="zuletzt" label="Zuletzt genutzte Farben" empty="Noch keine." onpick={(c) => setHex(c)} />
    </div>
  </div>
</div>
