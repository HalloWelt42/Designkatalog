<script>
  // strukturblick/radio - Kernwahl (Vorgabe A9): eckiges Kästchen mit festen 20 px, eingelassen; gewählt mit einem
  // leuchtenden Kern 5 px innen in der Akzentfläche (Schein mit --sb-leuchten). Nur die Marke, ohne eigene Taste:
  // die Wahl trifft die Gruppe (RadioGroup) oder eine Zeile, die die Marke zeigt (Zielwert in einer Gruppe).
  // Hover zeigt den Kern leise vor, Fehler mit roter Innenlinie.
  import { RADIO_BOX, RADIO_WELL, RADIO_CORE } from './classes.js';

  /** @type {{ checked?: boolean, invalid?: boolean, hover?: boolean, class?: string }} */
  let { checked = false, invalid = false, hover = true, class: className = '' } = $props();
</script>

<span
  data-el="strukturblick/radio"
  aria-hidden="true"
  class={[RADIO_BOX, RADIO_WELL[invalid && !checked ? 'error' : 'idle'], className]}
>
  {#if checked}
    <span class={RADIO_CORE}></span>
  {:else if hover}
    <span class="absolute inset-[5px] bg-sb-rand-1 opacity-0 group-hover/haken:opacity-100"></span>
  {/if}
</span>
