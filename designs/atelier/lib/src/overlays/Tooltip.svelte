<script>
  // atelier/tooltip - Kurzinfo (G4 .at-kurzinfo): --at-flaeche-2, Linie --at-rand, Schatten der Menüs, 11,5 px,
  // höchstens 280 px. Nennt Name, Kürzel (.taste in Chakra Petch) und bei Sperre den Grund als zweite Zeile.
  // Erscheint nach 400 ms Überfahren oder sofort beim Tastaturfokus des Auslösers, unter ihm, über ihm, wenn unten kein
  // Platz ist; ohne Bewegung, rückt seitlich in den sichtbaren Bereich. Esc blendet sie aus, bis Zeiger oder Fokus gehen.
  // Der Auslöser (Inhalt) bekommt sie als Beschreibung (aria-describedby an seinem ersten erreichbaren Teil).
  // Für Sperrgründe an eigenen Bedienelementen gibt es Reason in helpers; diese Kurzinfo ist die freie Form.
  import { TIP, TIP_ANCHOR, TIP_REVEAL, TIP_REASON } from '../helpers/classes.js';
  import { focusables } from '../helpers/focus.js';
  import { keepInViewport } from '../helpers/viewport.js';
  import { SHORTCUT } from '../foundations/classes.js';
  import { TIP_PLACE_AT } from './classes.js';

  /**
   * @type {{ text: string, shortcut?: string, reason?: string, align?: 'start' | 'mitte' | 'ende',
   *   placement?: 'auto' | 'unten' | 'oben' | 'rechts', shown?: boolean, class?: string, children: import('svelte').Snippet }}
   */
  let { text, shortcut, reason, align = 'start', placement = 'auto', shown = false, class: className = '', children } = $props();

  const uid = $props.id();
  /** @type {HTMLSpanElement | undefined} */
  let tip = $state();
  let side = $state(/** @type {'unten' | 'oben'} */ ('unten'));
  let dismissed = $state(false);
  const ALIGN = { start: 'start', mitte: 'mitte', ende: 'ende' };
  const where = $derived(
    /** @type {keyof typeof TIP_PLACE_AT} */ (placement === 'rechts' ? 'rechts-mitte' : `${placement === 'auto' ? side : placement}-${ALIGN[align]}`),
  );

  // Unten kein Platz: über den Auslöser (gemessen, bevor sie sichtbar wird)
  /** @param {Event} event */
  function measure(event) {
    dismissed = false;
    if (placement !== 'auto' || !tip) return;
    const anchor = /** @type {HTMLElement} */ (event.currentTarget).getBoundingClientRect();
    const need = tip.offsetHeight + 8;
    side = anchor.bottom + need > document.documentElement.clientHeight && anchor.top - need > 0 ? 'oben' : 'unten';
  }

  /** Beschreibung an das erste erreichbare Teil des Auslösers */
  /** @param {HTMLElement} node */
  function describe(node) {
    const target = focusables(node)[0];
    if (!target) return;
    const before = target.getAttribute('aria-describedby');
    target.setAttribute('aria-describedby', [before, `${uid}-kurzinfo`].filter(Boolean).join(' '));
  }
</script>

<span
  data-el="atelier/tooltip"
  class={[TIP_ANCHOR, 'inline-flex', className]}
  use:describe
  onpointerenter={measure}
  onfocusin={measure}
  onpointerleave={() => (dismissed = false)}
  onfocusout={() => (dismissed = false)}
  onkeydown={(e) => {
    if (e.key === 'Escape') dismissed = true;
  }}
  role="presentation"
>
  {@render children()}
  <span
    bind:this={tip}
    id="{uid}-kurzinfo"
    role="tooltip"
    use:keepInViewport={{ open: side }}
    class={[TIP, TIP_PLACE_AT[where], dismissed ? 'invisible!' : shown ? 'visible' : TIP_REVEAL]}
  >
    <span>{text}</span>{#if shortcut}<span class={[SHORTCUT, 'ml-at-l8']}>{shortcut}</span>{/if}
    {#if reason}<span class={TIP_REASON}>{reason}</span>{/if}
  </span>
</span>
