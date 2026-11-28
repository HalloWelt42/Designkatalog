<script>
  // kiste/testimonials - Stimmen (Abschnitt 4: .r-karten aus testimonial): Abschnittskopf (section-head) und darunter
  // die Stimmen (display/testimonial) im Raster ab min je Spalte, alle einer Reihe gleich hoch (Fuß unten).
  import SectionHead from './SectionHead.svelte';
  import Grid from '../layout/Grid.svelte';
  import Testimonial from '../display/Testimonial.svelte';

  /**
   * @type {{ items: { id: string, quote: string, name: string, household?: string, tone?: 'messing' | 'moos' | 'ochsenblut' | 'tinte' }[],
   *   title?: string, eyebrow?: string, lead?: string, align?: 'start' | 'center', min?: 16 | 20, class?: string }}
   */
  let { items, title, eyebrow, lead, align = 'start', min = 16, class: className = '' } = $props();
</script>

<section data-el="kiste/testimonials" aria-label={title ?? 'Stimmen'} class={['grid min-w-0 gap-6', className]}>
  {#if title}<SectionHead {title} {eyebrow} {lead} {align} />{/if}
  <Grid {min} gap={3} as="ul" class="m-0 list-none p-0">
    {#each items as voice (voice.id)}
      <li class="min-w-0"><Testimonial quote={voice.quote} name={voice.name} household={voice.household} tone={voice.tone} /></li>
    {/each}
  </Grid>
</section>
