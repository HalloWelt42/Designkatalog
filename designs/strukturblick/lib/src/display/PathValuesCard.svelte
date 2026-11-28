<script>
  // strukturblick/path-values-card - Inspektor-Karte "Alle Werte dieses Pfads" (B13): Titel mit der Anzahl rechts in Mono,
  // der allgemeine Pfad in Mono und --text-3, Paare (Spanne, Fehlt, Typen), die Verteilung der häufigsten Werte mit
  // Balken und unten der Knopf "Als Facette". title und Knopf sind austauschbar ("Häufigste Werte").
  import Card from './Card.svelte';
  import Counter from './Counter.svelte';
  import Distribution from './Distribution.svelte';
  import Button from '../actions/Button.svelte';
  import DescriptionList from '../content/DescriptionList.svelte';

  /**
   * @type {{ title?: string, total: number | string, path?: string, pairs?: { term: string, value?: string | number, mono?: boolean }[],
   *   values: { label: string, count: number }[], mono?: boolean, more?: string, selected?: string,
   *   onselect?: (item: { label: string, count: number }) => void, action?: string, onaction?: () => void, class?: string }}
   */
  let {
    title = 'Alle Werte dieses Pfads',
    total,
    path,
    pairs = [],
    values,
    mono = true,
    more,
    selected,
    onselect,
    action = 'Als Facette',
    onaction,
    class: className = '',
  } = $props();
</script>

{#snippet aside()}<Counter value={total} tone="strong" class="text-sb-gross" />{/snippet}
{#snippet footer()}<Button icon="filter" onclick={onaction}>{action}</Button>{/snippet}

<Card el="strukturblick/path-values-card" {title} class={className} {aside} footer={onaction ? footer : undefined}>
    {#if path}<p class="m-0 font-sb-mono text-sb-klein text-sb-text-3 [overflow-wrap:anywhere]">{path}</p>{/if}
    {#if pairs.length}<DescriptionList items={pairs} class="mt-3" />{/if}
    <Distribution items={values} {mono} {more} {selected} {onselect} class="mt-3" />
</Card>
