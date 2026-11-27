<script>
  // Zähler an Navigationseinträgen: Neu-Marke der Bibliothek, Zahl für Vorleser als Text dahinter.
  import { Badge } from '@designkatalog/mirage';

  /** @type {{ count: number, label?: string, class?: string }} */
  let { count, label = 'neu', class: className = '' } = $props();
</script>

{#if count > 0}
  <span class={className} aria-hidden="true"><Badge variant="new">{count > 99 ? '99+' : count}</Badge></span>
  <span class="sr-only">, {count} {label}</span>
{/if}
