<script>
  // dateiregie/section-head - Kopf eines Abschnitts: Überzeile als Etikett (wahlweise mit Symbol), Titel 20 px 700
  // (Seitentitel, B7) oder als Schauüberschrift 36 px (display), darunter die Einleitung in Nebentext (lead).
  // Gemeinsamer Kopf aller Abschnitte; setzt sich nur aus Eyebrow, Heading, DisplayHeading und Lead zusammen.
  // align center stellt alles mittig (Kopfbereich, Handlungsaufruf), sonst linksbündig.
  import Eyebrow from '../content/Eyebrow.svelte';
  import Heading from '../content/Heading.svelte';
  import DisplayHeading from '../content/DisplayHeading.svelte';
  import Lead from '../content/Lead.svelte';

  /**
   * @type {{ eyebrow?: string, icon?: string, title?: string, lead?: string, size?: 'titel' | 'display',
   *   level?: 1 | 2 | 3, id?: string, align?: 'start' | 'center', class?: string }}
   */
  let { eyebrow, icon, title, lead, size = 'titel', level = 2, id, align = 'start', class: className = '' } = $props();

  const centered = $derived(align === 'center');
</script>

{#if eyebrow || title || lead}
  <header data-el="dateiregie/section-head" class={['mb-4 grid min-w-0 gap-1', centered && 'justify-items-center text-center', className]}>
    {#if eyebrow}<Eyebrow {icon}>{eyebrow}</Eyebrow>{/if}
    {#if title}
      {#if size === 'display'}
        <DisplayHeading as={`h${level}`} class={centered ? 'justify-center' : ''}><span {id}>{title}</span></DisplayHeading>
      {:else}
        <Heading level={1} as={`h${level}`} {id} class="dr-umbruch">{title}</Heading>
      {/if}
    {/if}
    {#if lead}<Lead class="mt-1">{lead}</Lead>{/if}
  </header>
{/if}
