<script>
  // kiste/choice-card - Wahlkarte (B8, C8): eine von wenigen Möglichkeiten mit einem Satz Erklärung. Papier weich mit
  // leiser Linie, Punkt 24 / 18 links, Titel 600, Satz klein und leise. Gewählt als Tintenfläche mit Papierschrift
  // (statt Tintenrand und innerem Ring, 1.15), Punkt dann Papierkreis mit Tintenkern. Hover (Rechner) Papier tief,
  // Fokus Messingfläche, auf der Tinte weiche Tinte. Karten einer Reihe sind gleich hoch (h-full).
  import Icon from '../foundations/Icon.svelte';
  import { VISUALLY_HIDDEN } from '../helpers/classes.js';
  import { CARD_BASE, CARD_IDLE, CARD_SELECTED } from './classes.js';

  /**
   * @type {{ name: string, value: string, checked?: boolean, label: string, note?: string, icon?: string,
   *   disabled?: boolean, onselect?: (value: string) => void, class?: string }}
   */
  let { name, value, checked = false, label, note, icon, disabled = false, onselect, class: className = '' } = $props();
</script>

<label data-el="kiste/choice-card" class={[CARD_BASE, checked ? CARD_SELECTED : CARD_IDLE, className]}>
  <input type="radio" class={VISUALLY_HIDDEN} {name} {value} {checked} {disabled} onchange={() => onselect?.(value)} />
  <span class={['ki-punkt mt-0.5', checked && 'ki-punkt-auf-tinte']} aria-hidden="true"></span>
  <span class="grid min-w-0 gap-0.5">
    <strong class="flex items-center gap-2 font-semibold">
      {#if icon}<Icon name={icon} class="text-ki-icon" />{/if}{label}
    </strong>
    {#if note}<small class={['text-ki-klein', checked ? 'text-ki-auf-tinte/80' : 'text-ki-tinte-leise']}>{note}</small>{/if}
  </span>
</label>
