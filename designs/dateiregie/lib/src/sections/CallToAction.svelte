<script>
  // dateiregie/cta - Handlungsaufruf (Abschnitt 4, ergänzt): Aktionsleiste (B9) in voller Breite: Tafelfläche mit
  // Ecke 6 px, links ein Satz 20 px 700 und wahlweise ein Nebensatz, rechts die Knöpfe (Snippet actions, der
  // Primärknopf zuletzt). Reicht die Breite nicht, rücken die Knöpfe in eine eigene Zeile, rechtsbündig.
  // note nennt den Grund gesperrter Knöpfe als kleinen Satz darunter (7.12).
  import { PANEL, ACTION_BAR, ACTION_BAR_BUTTONS } from '../display/classes.js';

  /** @type {{ title: string, text?: string, note?: string, level?: 2 | 3, class?: string, actions?: import('svelte').Snippet }} */
  let { title, text, note, level = 2, class: className = '', actions } = $props();
</script>

<section data-el="dateiregie/cta" aria-label={title} class={[PANEL.normal, 'min-w-0', className]}>
  <div class={[ACTION_BAR, 'py-3']}>
    <div class="grid min-w-0 flex-[1_1_18rem] gap-0.5">
      <svelte:element this={`h${level}`} class="text-dr-titel leading-[1.2] font-bold dr-umbruch">{title}</svelte:element>
      {#if text}<p class="dr-klein">{text}</p>{/if}
    </div>
    {#if actions}<div class={ACTION_BAR_BUTTONS}>{@render actions()}</div>{/if}
    {#if note}<p class="basis-full text-right text-dr-marke text-dr-text-2">{note}</p>{/if}
  </div>
</section>
