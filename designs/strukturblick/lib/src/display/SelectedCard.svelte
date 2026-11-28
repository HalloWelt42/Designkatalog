<script>
  // strukturblick/selected-card - Inspektor-Karte "Gewählt" (B13): Titel mit Typabzeichen rechts, Wertfeld mit dem Wert,
  // darunter Paare (Vorher mit Zeitangabe, Zeile und Spalte). title nennt die Abwandlungen ("Unter dem Cursor",
  // "Gewähltes Feld", "Gewählter Unterschied"); badge ersetzt das Typabzeichen (etwa "geändert" im Warnton).
  // Knöpfe kommen über das Snippet actions in den Fuß.
  import Card from './Card.svelte';
  import Badge from './Badge.svelte';
  import ValueField from './ValueField.svelte';
  import DescriptionList from '../content/DescriptionList.svelte';
  import { TYPE_LABEL } from '../foundations/classes.js';

  /**
   * @type {{ title?: string, type?: keyof typeof TYPE_LABEL, badge?: { label: string, tone?: 'accent' | 'second' | 'good' | 'warn' | 'error' },
   *   value: string, size?: 'gross' | 'klein', pairs?: { term: string, value?: string | number, note?: string, mono?: boolean }[],
   *   class?: string, actions?: import('svelte').Snippet, children?: import('svelte').Snippet }}
   */
  let { title = 'Gewählt', type, badge, value, size = 'gross', pairs = [], class: className = '', actions, children } = $props();

  const mark = $derived(badge ?? (type ? { label: TYPE_LABEL[type], tone: 'accent' } : null));
</script>

{#snippet aside()}<Badge tone={mark?.tone ?? 'accent'}>{mark?.label}</Badge>{/snippet}

<Card el="strukturblick/selected-card" {title} footer={actions} class={className} aside={mark ? aside : undefined}>
    <ValueField {size}>{value}</ValueField>
    {#if pairs.length}<DescriptionList items={pairs} class="mt-3" />{/if}
    {@render children?.()}
</Card>
