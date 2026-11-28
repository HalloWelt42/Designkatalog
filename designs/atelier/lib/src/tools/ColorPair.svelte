<script>
  // atelier/color-pair - Farbpaar (A9 .farbpaar): Vorder- und Hintergrundfarbe 18 x 18 versetzt in 30 x 30, vorn über
  // hinten; Rand --at-rand-stark mit Linie --at-rand außen. Klick auf ein Feld öffnet den Farbwähler (onpick mit
  // "vorn" oder "hinten"). Taste X tauscht, D setzt Schwarz und Weiß, solange der Fokus im Paar liegt (oder keys global).
  // Die Farben gehören dem Bild und gelten in beiden Themen.
  /**
   * @type {{ front?: string, back?: string, keys?: boolean, onpick?: (which: 'vorn' | 'hinten') => void,
   *   onswap?: () => void, class?: string }}
   */
  let { front = $bindable('#e8590c'), back = $bindable('#ffffff'), keys = false, onpick, onswap, class: className = '' } = $props();

  function swap() {
    [front, back] = [back, front];
    onswap?.();
  }
  function reset() {
    front = '#000000';
    back = '#ffffff';
  }
  /** @param {KeyboardEvent} event */
  function key(event) {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key === 'x' || event.key === 'X') {
      event.preventDefault();
      swap();
    } else if (event.key === 'd' || event.key === 'D') {
      event.preventDefault();
      reset();
    }
  }
  $effect(() => {
    if (!keys) return;
    const handler = (/** @type {KeyboardEvent} */ e) => {
      if (/** @type {HTMLElement} */ (e.target).closest('input, textarea, select, [contenteditable="true"]')) return;
      key(e);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  });

  const feld = 'absolute size-at-farbfeld border border-at-rand-stark shadow-[0_0_0_1px_var(--at-rand)] p-0 cursor-default outline-none focus-visible:size-[calc(1.25rem*var(--at-faktor))]';
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions (Tasten X und D gelten für beide Felder darin) -->
<span
  data-el="atelier/color-pair"
  role="group"
  aria-label="Vordergrund- und Hintergrundfarbe (X tauscht, D setzt Schwarz und Weiß)"
  title="Vordergrund- und Hintergrundfarbe (X tauscht, D setzt Schwarz und Weiß)"
  class={['relative block size-[calc(1.875rem*var(--at-faktor))] shrink-0', className]}
  onkeydown={keys ? undefined : key}
>
  <button type="button" aria-label={`Hintergrundfarbe ${back.toUpperCase()}`} class={[feld, 'right-0 bottom-0']} style:background-color={back} onclick={() => onpick?.('hinten')}></button>
  <button type="button" aria-label={`Vordergrundfarbe ${front.toUpperCase()}`} class={[feld, 'top-0 left-0 z-1']} style:background-color={front} onclick={() => onpick?.('vorn')}></button>
</span>
