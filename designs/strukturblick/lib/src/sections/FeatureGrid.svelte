<script>
  // strukturblick/feature-grid - Funktionsraster (Vorgabe J2, Galerie): Karten im Raster mit Mindestbreite 20rem, so viele
  // Spalten, wie das eigene Feld fasst. Jede Karte (Karte aus display) trägt Titel in --titel mit Akzentsymbol und eine
  // Beschreibung klein im Nebentext; mit href wird die ganze Karte ein Verweis (Hover Zweitfläche). Das Snippet cover
  // setzt je Karte ein Titelbild in eine Mulde (Lehre 6). Karten einer Reihe sind gleich hoch.
  import Card from '../display/Card.svelte';
  import Grid from '../layout/Grid.svelte';
  import Heading from '../content/Heading.svelte';
  import StretchedLink from '../helpers/StretchedLink.svelte';
  import SectionHead from './SectionHead.svelte';

  /**
   * @typedef {{ title: string, text?: string, icon?: string, href?: string }} Item
   * @type {{ items: Item[], eyebrow?: string, title?: string, lead?: string, icon?: string, min?: 16 | 20 | 24,
   *   ratio?: 'video' | 'photo' | 'wide' | 'square', class?: string, cover?: import('svelte').Snippet<[Item, number]> }}
   */
  let { items, eyebrow, title, lead, icon, min = 20, ratio = 'video', class: className = '', cover } = $props();

  const uid = $props.id();
  const headingId = `funktionen-${uid}`;
</script>

<section data-el="strukturblick/feature-grid" aria-labelledby={title ? headingId : undefined} class={['min-w-0', className]}>
  <SectionHead {eyebrow} {title} {lead} {icon} id={headingId} />
  <Grid {min} gap={3} as="ul" class="m-0 list-none p-0">
    {#each items as it, i (it.title)}
      {#snippet itemCover()}{@render cover?.(it, i)}{/snippet}
      <li class="min-w-0">
        <Card as="article" {ratio} cover={cover ? itemCover : undefined} class={it.href ? 'relative hover:bg-sb-panel-2' : ''}>
          <Heading level={3} variant="title" icon={it.icon}>
            {#if it.href}<StretchedLink href={it.href}>{it.title}</StretchedLink>{:else}{it.title}{/if}
          </Heading>
          {#if it.text}<p class="m-0 mt-1.5 text-sb-klein leading-[1.45] text-sb-text-2">{it.text}</p>{/if}
        </Card>
      </li>
    {/each}
  </Grid>
</section>
