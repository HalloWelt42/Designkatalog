<script>
  // Gemeinsamer Kopf der Abschnitte (kein eigenes Bauteil, ohne Kennung): Überzeile, Seitentitel mit Akzentsymbol und
  // Einleitung, alle aus der Gruppe content. Zeichnet nichts, wenn nichts davon gesetzt ist.
  import Eyebrow from '../content/Eyebrow.svelte';
  import Heading from '../content/Heading.svelte';
  import Lead from '../content/Lead.svelte';

  /** @type {{ eyebrow?: string, title?: string, lead?: string, icon?: string, id?: string }} */
  let { eyebrow, title, lead, icon, id } = $props();
</script>

{#if eyebrow || title || lead}
  <header class="mb-4 flex min-w-0 flex-col gap-2">
    {#if eyebrow}<Eyebrow>{eyebrow}</Eyebrow>{/if}
    {#if title}<Heading level={2} variant="page" {icon} {id}>{title}</Heading>{/if}
    {#if lead}<Lead>{lead}</Lead>{/if}
  </header>
{/if}
