<script>
  // Reihe der Mediathek: Etikett mit Anzahl und Verweis, darunter die Karten im Karussell der Bibliothek
  // (eine Karte je Telefonbreite, zwei ab 36rem, drei ab 56rem Feldbreite), Blättern mit Knöpfen oder Pfeiltasten.
  import { Eyebrow, Carousel, Counter, Link } from '@designkatalog/strukturblick';
  import VideoCard from './VideoCard.svelte';

  /** @type {{ title: string, items: any[], icon?: string, more?: { label: string, href: string } }} */
  let { title, items, icon = 'film', more } = $props();
  const id = $props.id();
</script>

<section data-el="strukturblick/video-row" aria-labelledby="{id}-titel" class="min-w-0">
  <Eyebrow as="h2" class="m-0 mb-2" {icon}>
    <span id="{id}-titel">{title}</span> <Counter value={items.length} />
    {#snippet after()}{#if more}<Link href={more.href}>{more.label}</Link>{/if}{/snippet}
  </Eyebrow>
  <Carousel {items} label={title} noun="Titel" per={3}>
    {#snippet slide(item)}<VideoCard {item} />{/snippet}
  </Carousel>
</section>
