<script>
  // Titelliste mit Vorschaubild, Art und Dauer bzw. Stand (Als Nächstes, Weiterschauen im Inspektor); jede Zeile spielt ab.
  import { MediaObject, AspectRatio, Icon } from '@designkatalog/strukturblick';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { formatMinutes } from '../data.js';
  import { href } from '../lib/router.svelte.js';
  import { progressOf, positions, duration } from '../lib/store.svelte.js';

  /** @type {{ items: any[], showProgress?: boolean }} */
  let { items, showProgress = false } = $props();
</script>

<ul data-el="strukturblick/video-up-next" class="m-0 flex list-none flex-col gap-2 p-0">
  {#each items.filter(Boolean) as t (t.id)}
    <li class="min-w-0">
      <MediaObject title={t.title} text={showProgress ? `${progressOf(t.id)}\u00a0% gesehen, noch ${Math.ceil((duration(t.id) - positions[t.id]) / 60)}\u00a0min` : `${t.kind} · ${formatMinutes(t.minutes)}`} href={href('abspielen', t.id)}>
        {#snippet lead()}
          <AspectRatio ratio="video" class="w-20 shrink-0">
            {#snippet cover()}<Bild bild={bildFuer(t.id)} alt="" eager />{/snippet}
          </AspectRatio>
        {/snippet}
        {#snippet aside()}<Icon name="play" class="text-sb-akzent" />{/snippet}
      </MediaObject>
    </li>
  {/each}
</ul>
