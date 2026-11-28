<script>
  // kiste/hold-button - Halten-Knopf (B17, C21) für Folgenreiches (Löschen, Entsorgen, Bild entfernen): Drücken und
  // Halten, ein Ring links füllt sich als Kegelverlauf nach --ki-stand (0 bis 100). Telefon 56 hoch mit 18 px 600 und
  // Ring 28 (am Telefon mit block in voller Breite), Rechner in Knopfgröße 34 mit Ring 16. Die Beschriftung wechselt
  // von label ("Halten zum Löschen") zu holdingLabel ("Weiter halten"). Loslassen vor dem Ende bricht ab und setzt
  // den Ring zurück. duration (ms) ist einstellbar, Vorschlag der Vorgabe 1200 (Abschnitt 7, Frage 10).
  // Tastatur: Leertaste oder Eingabe gedrückt halten. Kein Systemmenü beim langen Drücken.
  // Fokus als Fläche (Ochsenblut eine Stufe zur Tinte hin), nie als Ring. Gesperrt mit reason nennt den Grund.
  // Nie breiter als der Behälter: fehlt Platz, bricht die Beschriftung zwischen den Wörtern um.
  import DisabledReason from './DisabledReason.svelte';
  import { HOLD_CORE, HOLD_RING, HOLD_LABEL, BLOCK } from './classes.js';

  /**
   * @type {{ label?: string, holdingLabel?: string, duration?: number, onconfirm?: () => void, block?: boolean,
   *   disabled?: boolean, reason?: string, class?: string, [key: string]: any }}
   */
  let {
    label = 'Halten zum Löschen',
    holdingLabel = 'Weiter halten',
    duration = 1200,
    onconfirm,
    block = false,
    disabled = false,
    reason,
    class: className = '',
    ...rest
  } = $props();

  const uid = $props.id();
  const showReason = $derived(disabled && !!reason);

  let stand = $state(0);
  let holding = $state(false);
  /** @type {number | undefined} */
  let frame;
  let start = 0;

  function tick(now) {
    stand = Math.min(100, ((now - start) / duration) * 100);
    if (stand >= 100) {
      stop();
      onconfirm?.();
      return;
    }
    frame = requestAnimationFrame(tick);
  }

  function begin() {
    if (disabled || holding) return;
    holding = true;
    start = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function stop() {
    if (frame !== undefined) cancelAnimationFrame(frame);
    frame = undefined;
    holding = false;
    stand = 0;
  }

  /** @param {PointerEvent} event */
  function onpointerdown(event) {
    if (event.button !== 0) return;
    /** @type {HTMLElement} */ (event.currentTarget).setPointerCapture?.(event.pointerId);
    begin();
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (event.key !== ' ' && event.key !== 'Enter') return;
    event.preventDefault();
    if (!event.repeat) begin();
  }

  /** @param {KeyboardEvent} event */
  function onkeyup(event) {
    if (event.key === ' ' || event.key === 'Enter') stop();
  }

  $effect(() => () => stop());
</script>

<button
  type="button"
  data-el="kiste/hold-button"
  {disabled}
  aria-describedby={showReason ? `grund-${uid}` : undefined}
  title={showReason ? reason : undefined}
  style:--ki-stand={stand}
  {onpointerdown}
  onpointerup={stop}
  onpointercancel={stop}
  onlostpointercapture={stop}
  {onkeydown}
  {onkeyup}
  onblur={stop}
  oncontextmenu={(e) => e.preventDefault()}
  class={[HOLD_CORE, block && BLOCK, className]}
  {...rest}
>
  <span class={HOLD_RING} aria-hidden="true"></span>
  <span aria-live="polite" class={HOLD_LABEL}>{holding ? holdingLabel : label}</span>
</button>
{#if showReason}<DisabledReason id="grund-{uid}" text={reason} />{/if}
