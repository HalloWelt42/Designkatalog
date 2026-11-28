<script>
  // strukturblick/testimonials - Stimmen (Abschnitt 4, ergänzt): Raster wie die Galerie aus einzelnen Stimmen (display, testimonial). Je Karte
  // das Zitat in --titel ohne Anführungszeichen-Grafik, unten der Avatar mit Initialen (display) und die Rolle als
  // Etikett, darunter optional eine Nebenangabe. Keine echten Personen: Initialen und Rollen. Karten gleich hoch.
  import Testimonial from '../display/Testimonial.svelte';
  import Grid from '../layout/Grid.svelte';
  import SectionHead from './SectionHead.svelte';

  /**
   * @typedef {{ quote: string, initials: string, role: string, note?: string, icon?: string }} Item
   * @type {{ items: Item[], eyebrow?: string, title?: string, lead?: string, icon?: string, min?: 16 | 20 | 24, class?: string }}
   */
  let { items, eyebrow, title, lead, icon, min = 20, class: className = '' } = $props();

  const uid = $props.id();
  const headingId = `stimmen-${uid}`;
</script>

<section data-el="strukturblick/testimonials" aria-labelledby={title ? headingId : undefined} class={['min-w-0', className]}>
  <SectionHead {eyebrow} {title} {lead} {icon} id={headingId} />
  <Grid {min} gap={3} as="ul" class="m-0 list-none p-0">
    {#each items as it, i (i)}
      <li class="min-w-0">
        <Testimonial quote={it.quote} initials={it.initials} role={it.role} note={it.note} icon={it.icon} />
      </li>
    {/each}
  </Grid>
</section>
