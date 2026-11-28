<script>
  // dateiregie/toast-stack - Stapel der Meldungen (Vorgabe G2): fest unten rechts über der Statuszeile, höchstens
  // 448 px breit, Lücke 8 px, neueste unten, Ebene 20; am Telefon unten mittig über der unteren Leiste (5.3).
  // position: bottom-right (Vorgabe), bottom-center oder top-right. offset setzt den Abstand zum Rand (unten bzw.
  // oben; Zahl in px oder CSS-Länge), damit der Stapel über Abspieler, Mini-Abspieler oder Sitzungsband steht.
  // Erscheinen und Verschwinden ohne Bewegung. Die Meldungen kommen aus createToasts (toasts.svelte.js).
  // placement inline stellt den Stapel an Ort und Stelle (Muster, Vorschau).
  import Toast from './Toast.svelte';
  import { TOAST_STACK_FIXED, TOAST_STACK_POSITIONS, TOAST_STACK_INLINE } from './classes.js';

  /**
   * @type {{ toasts: { list: { id: string, text: string, tone: 'info' | 'fehler' | 'gut' | 'warn' }[], close: (id: string) => void },
   *   placement?: 'fixed' | 'inline', position?: 'bottom-right' | 'bottom-center' | 'top-right', offset?: number | string,
   *   label?: string, class?: string }}
   */
  let { toasts, placement = 'fixed', position = 'bottom-right', offset, label = 'Meldungen', class: className = '' } = $props();

  const distance = $derived(offset === undefined ? undefined : typeof offset === 'number' ? `${offset}px` : offset);
</script>

<div
  data-el="dateiregie/toast-stack"
  aria-live="assertive"
  aria-label={label}
  style:--dr-meldung-abstand={placement === 'fixed' ? distance : undefined}
  class={[placement === 'fixed' ? [TOAST_STACK_FIXED, TOAST_STACK_POSITIONS[position]] : TOAST_STACK_INLINE, className]}
>
  {#each toasts.list as toast (toast.id)}
    <Toast tone={toast.tone} onclose={() => toasts.close(toast.id)}>{toast.text}</Toast>
  {/each}
</div>
