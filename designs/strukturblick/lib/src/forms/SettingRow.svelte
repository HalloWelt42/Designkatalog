<script>
  // strukturblick/setting-row - Einstellungszeile (Vorgabe G4 .vw-einstellung): links der Name fett mit Hilfe darunter
  // (wächst ab 260 px), rechts der Wert (Segmentwahl, Schalter, Auswahl, Zustand mit Knopf, Snippet children).
  // Haarlinie unten, die letzte Zeile einer Tafel ohne Linie. Wird es eng, bricht der Wert unter den Text.
  // Snippet full nimmt eine volle Zeile darunter auf (Schriftproben, Wahllisten, Kennzahlen).
  // labelFor verbindet den Namen mit einem Feld; sonst beschriftet der Name den Wert als Gruppe.

  /**
   * @type {{
   *   name: string, help?: string, labelFor?: string, id?: string, class?: string,
   *   meta?: import('svelte').Snippet, children?: import('svelte').Snippet, full?: import('svelte').Snippet
   * }}
   */
  let { name, help, labelFor, id: idProp, class: className = '', meta, children, full } = $props();
  const uid = $props.id();
  const id = $derived(idProp ?? uid);
</script>

<div
  data-el="strukturblick/setting-row"
  role={labelFor ? undefined : 'group'}
  aria-labelledby={labelFor ? undefined : `${id}-name`}
  aria-describedby={help ? `${id}-hilfe` : undefined}
  class={['flex flex-wrap items-center gap-x-4 gap-y-2 py-3 sb-linie-unten first:pt-0 last:pb-0 last:shadow-none', className]}
>
  <div class="min-w-0 flex-[1_1_16.25rem]">
    <div class="flex flex-wrap items-center gap-2 font-semibold">
      {#if labelFor}<label id="{id}-name" for={labelFor}>{name}</label>{:else}<span id="{id}-name">{name}</span>{/if}
      {@render meta?.()}
    </div>
    {#if help}<p id="{id}-hilfe" class="m-0 text-sb-klein text-sb-text-3">{help}</p>{/if}
  </div>
  {#if children}<div class="flex max-w-full flex-wrap items-center gap-2">{@render children()}</div>{/if}
  {#if full}<div class="min-w-0 flex-[1_1_100%]">{@render full()}</div>{/if}
</div>
