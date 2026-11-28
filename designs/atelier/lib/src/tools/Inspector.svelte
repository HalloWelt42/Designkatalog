<script>
  // atelier/inspector - Eigenschaften-Tafel (C4 mit Tafeltitel C1): oben der Titel nach Art ("Transformieren:
  // Verschieben", "Einstellungsebene: Licht") mit Symbol und rechts dem Rechenort ("Im Browser" leise, "Leitstelle" in
  // Flieder), darunter die Regler des Werkzeugs als Formtabelle (Feldzeilen und Reglerzeilen, Snippet children).
  // Bei Einstellungsebenen folgen rechtsbündig die Knöpfe (Snippet actions: Auf die Ebene darunter beschränken,
  // Vorher zeigen, Zurücksetzen) und ein Abschnitt "Gewählte Ebene" (layer). Ohne Regler steht empty als leiser Satz.
  import Section from '../layout/Section.svelte';
  import Badge from '../display/Badge.svelte';
  import FormTable from '../forms/FormTable.svelte';
  import { QUIET } from '../foundations/classes.js';

  /**
   * @type {{
   *   title: string, icon?: string, place?: 'browser' | 'leitstelle' | 'keiner', layer?: string, empty?: string,
   *   labelWidth?: 'regler' | 'dialog' | 'breit', class?: string,
   *   children?: import('svelte').Snippet, actions?: import('svelte').Snippet
   * }}
   */
  let { title, icon, place = 'browser', layer, empty = 'Für dieses Werkzeug gibt es keine Einstellungen.', labelWidth = 'regler', class: className = '', children, actions } = $props();
</script>

<div data-el="atelier/inspector" class={['grid min-w-0 content-start gap-at-l4', className]}>
  <Section {title} {icon} aside={place === 'keiner' ? undefined : ort}>
    {#if children}
      <FormTable {labelWidth}>{@render children()}</FormTable>
    {:else}
      <p class={QUIET}>{empty}</p>
    {/if}
  </Section>
  {#if actions}<div class="flex flex-wrap justify-end gap-at-l6 pt-at-l4">{@render actions()}</div>{/if}
  {#if layer}
    <p class="mt-at-l4 border-t border-at-rand-stark pt-at-l6 text-at-text-2">Gewählte Ebene: <span class="text-at-text">{layer}</span></p>
  {/if}
</div>

{#snippet ort()}
  {#if place === 'leitstelle'}
    <Badge plain tone="flieder" icon="server">Leitstelle</Badge>
  {:else}
    <Badge plain icon="microchip">Im Browser</Badge>
  {/if}
{/snippet}
