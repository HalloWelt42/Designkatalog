<script>
  // atelier/levels - Tonwertkorrektur (D2 .be-tonwerte): Kopf mit Vorgabe, Kanal und Auto; Histogramm 90 px
  // (atelier/histogram) mit drei Dreiecksreglern darunter: Schwarz, Grau (Gamma) und Weiß, jeweils mit Zahlfeld (46 px);
  // darunter die Ausgabe-Tonwerte als Verlauf Schwarz zu Weiß mit zwei Dreiecken und Zahlfeldern. Ziehen verschiebt,
  // Doppelklick setzt den Griff zurück; mit der Tastatur sind die Griffe Schieberegler (Pfeile ±1, Umschalt ±10, beim
  // Grau ±0,01 und ±0,1). Schwarz bleibt links von Weiß; Grau liegt dazwischen und folgt beiden. Die Griffe sind
  // Anfasser (feste Bildfarben, das schwarze mit feiner heller Kante), Fokus vergrößert sie, kein Ring.
  import { untrack } from 'svelte';
  import Histogram from '../display/Histogram.svelte';
  import Select from '../forms/Select.svelte';
  import Button from '../actions/Button.svelte';
  import NumberField from './NumberField.svelte';
  import { grauLage, gammaAus } from './kurve.js';

  /**
   * @typedef {{ schwarz: number, gamma: number, weiss: number, ausSchwarz: number, ausWeiss: number }} Tonwerte
   * @type {{
   *   value?: Tonwerte, channel?: 'rgb' | 'rot' | 'gruen' | 'blau', histogram?: number[],
   *   onchange?: (value: Tonwerte) => void, onauto?: () => void, class?: string
   * }}
   */
  let {
    value = $bindable({ schwarz: 0, gamma: 1, weiss: 255, ausSchwarz: 0, ausWeiss: 255 }),
    channel = $bindable('rgb'),
    histogram = [],
    onchange,
    onauto,
    class: className = '',
  } = $props();

  const VORGABE = { schwarz: 0, gamma: 1, weiss: 255, ausSchwarz: 0, ausWeiss: 255 };
  const KANAELE = [
    { value: 'rgb', label: 'RGB' },
    { value: 'rot', label: 'Rot' },
    { value: 'gruen', label: 'Grün' },
    { value: 'blau', label: 'Blau' },
  ];
  const VORGABEN = [
    { value: 'standard', label: 'Vorgabe: Standard' },
    { value: 'kontrast', label: 'Mehr Kontrast' },
    { value: 'heller', label: 'Mitteltöne heller' },
    { value: 'dunkler', label: 'Mitteltöne dunkler' },
  ];
  /** @type {Record<string, Tonwerte>} */
  const WERTE = {
    standard: VORGABE,
    kontrast: { schwarz: 20, gamma: 1, weiss: 235, ausSchwarz: 0, ausWeiss: 255 },
    heller: { schwarz: 0, gamma: 1.3, weiss: 255, ausSchwarz: 0, ausWeiss: 255 },
    dunkler: { schwarz: 0, gamma: 0.75, weiss: 255, ausSchwarz: 0, ausWeiss: 255 },
  };
  /** @param {Tonwerte} v */
  const presetOf = (v) => Object.entries(WERTE).find(([, w]) => JSON.stringify(w) === JSON.stringify(v))?.[0] ?? '';
  let preset = $state(presetOf(untrack(() => value)));

  /** @param {Partial<Tonwerte>} part */
  function set(part) {
    const v = { ...value, ...part };
    v.schwarz = Math.round(Math.min(253, Math.max(0, v.schwarz)));
    v.weiss = Math.round(Math.min(255, Math.max(v.schwarz + 2, v.weiss)));
    v.gamma = Math.min(9.99, Math.max(0.1, Math.round(v.gamma * 100) / 100));
    v.ausSchwarz = Math.round(Math.min(255, Math.max(0, v.ausSchwarz)));
    v.ausWeiss = Math.round(Math.min(255, Math.max(0, v.ausWeiss)));
    value = v;
    preset = presetOf(v);
    onchange?.(v);
  }

  const grau = $derived(value.schwarz + (value.weiss - value.schwarz) * grauLage(value.gamma));
  const pct = (/** @type {number} */ v) => `${(v / 255) * 100}%`;

  /** Zeigerbedienung eines Griffs @param {HTMLElement} node @param {(ratio: number) => void} apply */
  function drag(node, apply) {
    let on = false;
    // Spur ist die Zeile der Griffe (die Hülle des Griffs selbst hat keine Breite)
    const track = () => /** @type {HTMLElement} */ (node.parentElement?.parentElement).getBoundingClientRect();
    const ratio = (/** @type {PointerEvent} */ e) => Math.min(1, Math.max(0, (e.clientX - track().left) / track().width));
    const down = (/** @type {PointerEvent} */ e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      node.focus();
      node.setPointerCapture(e.pointerId);
      on = true;
    };
    const move = (/** @type {PointerEvent} */ e) => on && apply(ratio(e));
    const up = () => (on = false);
    node.addEventListener('pointerdown', down);
    node.addEventListener('pointermove', move);
    node.addEventListener('pointerup', up);
    return {
      update(/** @type {(ratio: number) => void} */ next) {
        apply = next;
      },
      destroy() {
        node.removeEventListener('pointerdown', down);
        node.removeEventListener('pointermove', move);
        node.removeEventListener('pointerup', up);
      },
    };
  }

  /** @param {KeyboardEvent} event @param {keyof Tonwerte} key */
  function key(event, key) {
    const gamma = key === 'gamma';
    const d = (event.shiftKey ? 10 : 1) * (gamma ? 0.01 : 1);
    const dir = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key];
    if (!dir) return;
    event.preventDefault();
    // Grau nach rechts heißt dunkler, also kleineres Gamma
    set({ [key]: value[key] + (gamma ? -dir : dir) * d });
  }

  const griff = 'absolute top-0 max-w-none h-[calc(0.5rem*var(--at-faktor))] w-at-l10 -translate-x-1/2 cursor-ew-resize p-0 outline-none [clip-path:polygon(50%_0,100%_100%,0_100%)] focus-visible:h-at-l10 focus-visible:w-at-l12';
  const kante = '[filter:drop-shadow(0_0_1px_#888)]';
</script>

{#snippet dreieck(/** @type {keyof Tonwerte} */ k, /** @type {number} */ pos, /** @type {string} */ farbe, /** @type {string} */ name, /** @type {(r: number) => void} */ apply, /** @type {string} */ text)}
  <span class={['absolute top-0', farbe !== '#808080' && kante]} style:left={pct(pos)}>
    <button
      type="button"
      role="slider"
      aria-label={name}
      aria-valuenow={value[k]}
      aria-valuetext={text}
      use:drag={apply}
      ondblclick={() => set({ [k]: VORGABE[k] })}
      onkeydown={(e) => key(e, k)}
      class={griff}
      style:background={farbe}
    ></button>
  </span>
{/snippet}

<div data-el="atelier/levels" class={['flex min-w-0 flex-col gap-at-l4', className]}>
  <div class="flex min-w-0 items-center gap-at-l6 pb-at-l2">
    <span class="min-w-0 flex-1">
      <Select label="Vorgabe" value={preset} options={preset ? VORGABEN : [{ value: '', label: 'Vorgabe: Eigene' }, ...VORGABEN]} onchange={(id) => WERTE[id] && set(WERTE[id])} />
    </span>
    <span class="w-[calc(4.375rem*var(--at-faktor))] shrink-0"><Select label="Kanal" bind:value={channel} options={KANAELE} /></span>
    <Button size="sm" onclick={() => onauto?.()}>Auto</Button>
  </div>
  <Histogram values={histogram} height="gross" label={`Histogramm ${KANAELE.find((k) => k.value === channel)?.label}`} />
  <div class="relative mx-at-l1 h-at-l10">
    {@render dreieck('schwarz', value.schwarz, '#000', 'Schwarzpunkt der Eingabe', (r) => set({ schwarz: r * 255 }), String(value.schwarz))}
    {@render dreieck('gamma', grau, '#808080', 'Mitteltöne (Gamma)', (r) => set({ gamma: gammaAus((r * 255 - value.schwarz) / (value.weiss - value.schwarz)) }), value.gamma.toLocaleString('de-DE', { minimumFractionDigits: 2 }))}
    {@render dreieck('weiss', value.weiss, '#fff', 'Weißpunkt der Eingabe', (r) => set({ weiss: r * 255 }), String(value.weiss))}
  </div>
  <div class="flex items-center justify-between gap-at-l6">
    <NumberField label="Schwarz" showLabel={false} value={value.schwarz} min={0} max={253} vorgabe={0} width="b46" onchange={(v) => set({ schwarz: v })} />
    <NumberField label="Gamma" showLabel={false} value={value.gamma} min={0.1} max={9.99} step={0.01} vorgabe={1} width="b46" onchange={(v) => set({ gamma: v })} />
    <NumberField label="Weiß" showLabel={false} value={value.weiss} min={2} max={255} vorgabe={255} width="b46" onchange={(v) => set({ weiss: v })} />
  </div>
  <p class="pt-at-l4 text-at-text-2">Ausgabe-Tonwerte</p>
  <span class="mx-at-l1 block h-at-l8 border border-at-rand bg-[linear-gradient(90deg,#000,#fff)]" aria-hidden="true"></span>
  <div class="relative mx-at-l1 h-at-l10">
    {@render dreieck('ausSchwarz', value.ausSchwarz, '#000', 'Schwarz der Ausgabe', (r) => set({ ausSchwarz: r * 255 }), String(value.ausSchwarz))}
    {@render dreieck('ausWeiss', value.ausWeiss, '#fff', 'Weiß der Ausgabe', (r) => set({ ausWeiss: r * 255 }), String(value.ausWeiss))}
  </div>
  <div class="flex items-center justify-between gap-at-l6">
    <NumberField label="Ausgabe Schwarz" showLabel={false} value={value.ausSchwarz} min={0} max={255} vorgabe={0} width="b46" onchange={(v) => set({ ausSchwarz: v })} />
    <NumberField label="Ausgabe Weiß" showLabel={false} value={value.ausWeiss} min={0} max={255} vorgabe={255} width="b46" onchange={(v) => set({ ausWeiss: v })} />
  </div>
</div>
