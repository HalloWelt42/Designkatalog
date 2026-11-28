<script>
  // dateiregie/testimonials - Stimmen (Abschnitt 4, ergänzt): Raster wie das Funktionsraster (in ganzen Teilen,
  // gleich hohe Reihen) aus Stimmen (display/testimonial): Satz in Grundschrift, darunter Avatar, Name und Rolle.
  // Keine echten Personen, keine Anführungszeichengrafik. Darüber der Kopf des Abschnitts.
  import Testimonial from '../display/Testimonial.svelte';
  import { RASTER } from '../layout/classes.js';
  import { teileFuer } from './teilung.js';
  import SectionHead from './SectionHead.svelte';

  /**
   * @typedef {{ id: string, quote: string, name: string, role?: string, initials?: string, icon?: string,
   *   tone?: 'akzent' | 'neutral' | 'ordner' | 'info' }} Voice
   * @type {{ items: Voice[], eyebrow?: string, title?: string, lead?: string, icon?: string, parts?: 1 | 2 | 3 | 4, class?: string }}
   */
  let { items, eyebrow, title, lead, icon, parts, class: className = '' } = $props();

  const teile = $derived(parts ?? teileFuer(items.length));
  const uid = $props.id();
  const headingId = `stimmen-${uid}`;
</script>

<section data-el="dateiregie/testimonials" aria-labelledby={title ? headingId : undefined} class={['min-w-0', className]}>
  <SectionHead {eyebrow} {icon} {title} {lead} id={headingId} />
  <ul class={['m-0 list-none p-0', RASTER[teile]]} style:--dr-spalte-min="15rem">
    {#each items as v (v.id)}
      <li class="min-w-0"><Testimonial quote={v.quote} name={v.name} role={v.role} initials={v.initials} icon={v.icon} tone={v.tone} /></li>
    {/each}
  </ul>
</section>
