<script>
  // kiste/section-head - gemeinsamer Kopf der Abschnitte: Überzeile (content/eyebrow, wahlweise mit Nummer in Messing),
  // Titel (content/heading Stufe 2) oder groß als Schauüberschrift (content/display-heading Stufe 3) und Einleitung
  // (content/lead), links oder mittig. Rechts wahlweise Handlungen (Snippet actions), schmal darunter.
  import Eyebrow from '../content/Eyebrow.svelte';
  import Heading from '../content/Heading.svelte';
  import DisplayHeading from '../content/DisplayHeading.svelte';
  import Lead from '../content/Lead.svelte';

  /**
   * @type {{ title: string, eyebrow?: string, number?: string, lead?: string, display?: boolean, accent?: string,
   *   align?: 'start' | 'center', level?: 1 | 2, id?: string, class?: string, actions?: import('svelte').Snippet }}
   */
  let { title, eyebrow, number, lead, display = false, accent, align = 'start', level = 2, id, class: className = '', actions } = $props();

  const centered = $derived(align === 'center');
</script>

<header data-el="kiste/section-head" class={['@container min-w-0', className]}>
  <div class={['grid min-w-0 gap-4', !centered && actions && '@min-[40rem]:grid-cols-[minmax(0,1fr)_auto] @min-[40rem]:items-end']}>
    <div class={['grid min-w-0 gap-2', centered && 'justify-items-center text-center']}>
      {#if eyebrow}<Eyebrow tone={number ? 'leise' : 'messing'} {number}>{eyebrow}</Eyebrow>{/if}
      {#if display}
        <DisplayHeading size={3} level={level === 1 ? 1 : 2} {accent}><span {id}>{title}</span></DisplayHeading>
      {:else}
        <Heading {level} look={2} {id}>{title}</Heading>
      {/if}
      {#if lead}<Lead class={centered ? 'mx-auto' : ''}>{lead}</Lead>{/if}
    </div>
    {#if actions}<div class={['flex flex-wrap items-center gap-2', centered && 'justify-center']}>{@render actions()}</div>{/if}
  </div>
</header>
