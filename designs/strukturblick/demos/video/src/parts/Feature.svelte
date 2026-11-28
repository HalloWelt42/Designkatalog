<script>
  // Im Blick: hervorgehobener Titel mit großem Bild (ab Feldbreite 48rem links), Art, Jahr, Dauer, Kurztext und den
  // Knöpfen Abspielen bzw. Weiterschauen und Merken.
  import { AspectRatio, Eyebrow, Heading, Badge, Button, ToggleButton } from '@designkatalog/strukturblick';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { href } from '../lib/router.svelte.js';
  import { layout } from '../lib/layout.svelte.js';
  import { isSaved, toggleSaved, progressOf, positions } from '../lib/store.svelte.js';
  import { formatMinutes, formatClock } from '../data.js';

  /** @type {{ item: any }} */
  let { item } = $props();

  const progress = $derived(progressOf(item.id));
</script>

<section data-el="strukturblick/video-feature" aria-labelledby="blick-titel" class="@container min-w-0 bg-sb-panel sb-erhaben">
  <div class="grid @3xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
    <AspectRatio ratio="video">
      {#snippet cover()}<Bild bild={bildFuer(item.id)} eager />{/snippet}
    </AspectRatio>
    <div class="flex min-w-0 flex-col gap-3 p-4">
      <Eyebrow icon="star">Im Blick</Eyebrow>
      <Heading level={2} variant="page" id="blick-titel" class="m-0">{item.title}</Heading>
      <div class="flex flex-wrap items-center gap-2 text-sb-klein text-sb-text-3">
        <Badge tone="second" font="sans">{item.kind}</Badge>
        <span class="font-sb-mono">{item.year}</span>
        <span class="font-sb-mono whitespace-nowrap">{formatMinutes(item.minutes)}</span>
        <Badge tone="null" font="mono" title="Altersfreigabe">ab {item.age ?? 0}</Badge>
      </div>
      <p class="m-0 text-sb-klein text-sb-text-2">{item.text}</p>
      {#if progress > 0}
        <p class="m-0 text-sb-marke text-sb-text-3">Gesehen bis <span class="font-sb-mono text-sb-text-2">{formatClock(positions[item.id])}</span> ({progress} %)</p>
      {/if}
      <div class="mt-auto flex flex-wrap gap-2 pt-1">
        <Button size={layout.size} variant="primary" icon="play" href={href('abspielen', item.id)}>{progress > 0 ? 'Weiterschauen' : 'Abspielen'}</Button>
        <ToggleButton size={layout.size} icon="bookmark" pressed={isSaved(item.id)} onchange={() => toggleSaved(item.id)}>
          {isSaved(item.id) ? 'Gemerkt' : 'Merken'}
        </ToggleButton>
      </div>
    </div>
  </div>
</section>
