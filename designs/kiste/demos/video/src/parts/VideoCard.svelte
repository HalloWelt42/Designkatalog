<script>
  // kiste/video-card - Titelkarte: Fläche mit Standbild 16:9 (eingepasst), Art und Länge in Mono, Titel als gestreckter
  // Verweis zur Abspielseite, Folge oder Jahr leise; mit Fortschritt der Balken "62 Prozent gesehen" im Fuß. Gemerkte
  // Titel tragen ein Lesezeichen. Gleich hoch in einer Reihe, Hover eine Papierstufe tiefer, Fokus Messingfläche.
  import { Panel, AspectRatio, Heading, Eyebrow, Progress, Icon, StretchedLink, STRETCHED_SURFACE } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { href } from '../lib/router.svelte.js';
  import { progress, list } from '../lib/player.svelte.js';
  import { imageOf, formatLength } from '../library.js';

  /** @type {{ title: any, showProgress?: boolean }} */
  let { title, showProgress = false } = $props();
  const seen = $derived(progress[title.id] ?? 0);
</script>

<div data-el="kiste/video-card" class="h-full min-w-0">
  <Panel as="article" class={[STRETCHED_SURFACE, 'hover:bg-ki-papier-tief']}>
    <AspectRatio ratio="video">
      {#snippet cover()}<Bild bild={imageOf(title.id)} eager alt="" />{/snippet}
    </AspectRatio>
    <Eyebrow>
      {title.kind} · {formatLength(title.minutes)}
      {#if list.ids.includes(title.id)}<span class="ms-1 text-ki-messing-schrift"><Icon name="bookmark" label="auf der Merkliste" /></span>{/if}
    </Eyebrow>
    <Heading level={3} look={4}>
      <StretchedLink href={href({ seite: 'ansehen', id: title.id })}>{title.title}</StretchedLink>
    </Heading>
    <p class="m-0 text-ki-klein text-ki-tinte-leise">{title.episode ?? title.year}</p>
    {#if showProgress && seen > 0}
      <div class="mt-auto"><Progress value={seen} label="{seen} Prozent gesehen" /></div>
    {/if}
  </Panel>
</div>
