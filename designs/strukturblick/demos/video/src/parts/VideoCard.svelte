<script>
  // Videokarte: Vorschaubild in der Mulde mit Dauer in Mono unten rechts, Titel, Art und Folge, bei angefangenen
  // Titeln der Stand als Balken mit Restzeit, im Fuß Jahr und Merken. Die ganze Karte führt zur Abspielseite.
  import { Card, Badge, Meter, IconButton } from '@designkatalog/strukturblick';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { href } from '../lib/router.svelte.js';
  import { layout } from '../lib/layout.svelte.js';
  import { isSaved, toggleSaved, positions, duration, progressOf, playback } from '../lib/store.svelte.js';
  import { formatMinutes } from '../data.js';

  /** @type {{ item: any }} */
  let { item } = $props();

  const saved = $derived(isSaved(item.id));
  const progress = $derived(progressOf(item.id));
  const rest = $derived(Math.ceil((duration(item.id) - positions[item.id]) / 60));
  const running = $derived(playback.playing && playback.id === item.id);
</script>

<div data-el="strukturblick/video-card" class="h-full min-w-0">
  <Card href={href('abspielen', item.id)} title={item.title} titleSize="titel">
    {#snippet cover()}
      <Bild bild={bildFuer(item.id)} alt="" eager />
      <span class="absolute right-2 bottom-2 bg-sb-panel px-1.5 py-0.5 font-sb-mono text-sb-marke whitespace-nowrap text-sb-text-1 sb-erhaben-flach">{formatMinutes(item.minutes)}</span>
    {/snippet}
    <div class="flex flex-wrap items-center gap-2 text-sb-klein text-sb-text-3">
      <Badge tone="second" font="sans">{item.kind}</Badge>
      {#if item.episode}<span class="whitespace-nowrap">{item.episode}</span>{/if}
      {#if running}<Badge tone="good" font="sans" icon="play">läuft</Badge>{/if}
    </div>
    {#if progress > 0 && progress < 100}
      <Meter value={progress} size="sm" label="Gesehen {item.title}" class="mt-3" />
      <span class="mt-1 text-sb-marke text-sb-text-3">noch <span class="font-sb-mono text-sb-text-2">{rest} min</span></span>
    {/if}
    {#snippet footer()}
      <span class="font-sb-mono text-sb-klein text-sb-text-3">{item.year}</span>
      <span class="relative z-1 ml-auto">
        <IconButton
          icon="bookmark"
          iconVariant={saved ? 'solid' : 'regular'}
          label={saved ? `${item.title} gemerkt, nicht mehr merken` : `${item.title} merken`}
          pressed={saved}
          variant="quiet"
          size={layout.small}
          onclick={() => toggleSaved(item.id)}
        />
      </span>
    {/snippet}
  </Card>
</div>
