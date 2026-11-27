<script>
  // mirage/hamburger-toggle - Menütaste (A8): drei Striche (20, 20, 14 px, rechtsbündig) verschwinden
  // gestaffelt nach rechts (0 / 50 / 100 ms), zwei Balken fliegen von oben zu einem Kreuz zusammen. 300 ms.
  // popovertarget verbindet die Taste nativ mit dem Menü-Glasblatt (Klick schaltet, kein Doppelauslösen).
  import { FOCUS_RING } from '../overlays/classes.js';

  /**
   * @type {{ open?: boolean, label?: string, popovertarget?: string, onclick?: () => void, element?: HTMLButtonElement, class?: string }}
   */
  let {
    open = false,
    label = 'Menü öffnen oder schließen',
    popovertarget,
    onclick,
    element = $bindable(),
    class: className = '',
  } = $props();

  const bar = 'rounded-full bg-current transition duration-300 ease-in-out motion-reduce:transition-none';
</script>

<button
  bind:this={element}
  type="button"
  data-el="mirage/hamburger-toggle"
  class={[
    // sichtbar 36 px wie die Vorlage, Tippfläche am Telefon 44 px
    "relative -m-1.5 grid size-9 place-items-center rounded-full pointer-coarse:before:absolute pointer-coarse:before:-inset-1 pointer-coarse:before:content-['']",
    FOCUS_RING,
    className,
  ]}
  aria-expanded={open}
  aria-controls={popovertarget}
  aria-haspopup="true"
  aria-label={label}
  title={label}
  {popovertarget}
  popovertargetaction={popovertarget ? 'toggle' : undefined}
  {onclick}
>
  <!-- innere Fläche schneidet die gleitenden Striche ab (wie overflow-hidden der Vorlage am Knopf) -->
  <span class="grid size-full place-items-center overflow-hidden rounded-full" aria-hidden="true">
  <div class="flex flex-col items-end gap-1 [grid-area:1/-1]" aria-hidden="true">
    <div class={['h-0.5 w-5', bar, open && 'translate-x-2 opacity-0']}></div>
    <div class={['h-0.5 w-5 delay-50', bar, open && 'translate-x-2 opacity-0']}></div>
    <div class={['h-0.5 w-3.5 delay-100', bar, open && 'translate-x-2 opacity-0']}></div>
  </div>
  <div class="flex items-center gap-2 [grid-area:1/-1]" aria-hidden="true">
    <div class={['h-5 w-0.5 rotate-45', bar, open ? 'scale-y-100' : '-translate-y-4 translate-x-4 scale-y-0 opacity-0']}></div>
    <div class={['-ml-2.5 h-5 w-0.5 -rotate-45', bar, open ? 'scale-y-100' : '-translate-y-4 -translate-x-4 scale-y-0 opacity-0']}></div>
  </div>
  </span>
</button>
