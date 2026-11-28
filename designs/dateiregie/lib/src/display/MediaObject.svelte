<script>
  // dateiregie/media-object - Medienzeile (Vorgabe B4 .stamm, B6): links ein Bild, Symbol oder Avatar (media), daneben
  // Titel fett und Text (Nebentext oder Pfad in Code, bricht an jeder Stelle um), rechts wahlweise Angaben oder ein
  // Knopf (aside). align start richtet an der ersten Zeile aus. surface tafel setzt sie in eine Tafel wie die
  // Stammordner-Karte. Ist die Zeile schmaler als 18rem (Telefon mit großer Schrift), rücken die Angaben unter den
  // Text, damit Titel und Text nicht in einzelne Buchstaben zerfallen.
  import { PANEL } from './classes.js';

  /**
   * @type {{ title: string, text?: string, code?: boolean, align?: 'center' | 'start', surface?: 'keine' | 'tafel',
   *   class?: string, media: import('svelte').Snippet, aside?: import('svelte').Snippet, children?: import('svelte').Snippet }}
   */
  let { title, text, code = false, align = 'center', surface = 'keine', class: className = '', media, aside, children } = $props();
</script>

<div data-el="dateiregie/media-object" class={['@container min-w-0', surface === 'tafel' && [PANEL.normal, 'p-3'], className]}>
  <div class={['grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 @min-[18rem]:grid-cols-[auto_minmax(0,1fr)_auto]', align === 'start' ? 'items-start' : 'items-center']}>
    <div class="flex shrink-0 items-center">{@render media()}</div>
    <div class="grid min-w-0 gap-0.5">
      <b class="font-semibold text-dr-text dr-umbruch">{title}</b>
      {#if text}<span class={[code ? 'dr-code text-dr-text-3' : 'dr-klein', 'dr-umbruch']}>{text}</span>{/if}
      {@render children?.()}
    </div>
    {#if aside}<div class="col-start-2 flex flex-wrap items-center gap-2 @min-[18rem]:col-start-auto">{@render aside()}</div>{/if}
  </div>
</div>
