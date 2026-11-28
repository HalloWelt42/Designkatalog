<script>
  // strukturblick/display-heading - Schauüberschrift (Abschnitt 4, ergänzt): Barlow 600 in anderthalbfacher
  // Seitentitelgröße, Zeilenhöhe 1,1, Akzentsymbol davor wie die Marke im Kopf. Keine Verlaufsschrift.
  // Ein langer Titel bricht neben dem Symbol um; das Symbol bleibt vor der ersten Zeile. id für Sprungziele.
  import Icon from '../foundations/Icon.svelte';

  /** @type {{ level?: 1 | 2, icon?: string, id?: string, class?: string, children: import('svelte').Snippet }} */
  let { level = 1, icon, id, class: className = '', children } = $props();
</script>

<svelte:element
  this={`h${level}`}
  {id}
  data-el="strukturblick/display-heading"
  class={['m-0 flex items-baseline gap-x-4 text-[calc(var(--sb-seitentitel)*1.5)] leading-[1.1] font-semibold text-sb-text-1', className]}
>
  {#if icon}<Icon name={icon} class="shrink-0 text-sb-akzent sb-schein-symbol" />{/if}
  <span class="min-w-0">{@render children()}</span>
</svelte:element>
