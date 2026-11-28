<script>
  // Karte für ein Album oder eine Liste: Karte der Bibliothek mit quadratischem Titelbild in der Mulde, Titel als
  // Verweis über die ganze Karte, Nebenzeile und im Fuß die Abspieltaste (spielt, hält an oder setzt fort).
  // Karten einer Reihe enden gleich hoch (Fuß unten).
  import { Bild } from '@designkatalog/demo-kit';
  import { Card, IconButton } from '@designkatalog/strukturblick';
  import { coverOf } from '../data.js';
  import { player } from '../lib/player.svelte.js';
  import PlayingBars from './PlayingBars.svelte';

  /**
   * @type {{ id: string, title: string, meta: string, href: string, refs: import('../data.js').TrackRef[],
   *   kind?: 'Album' | 'Liste', class?: string }}
   */
  let { id, title, meta, href, refs, kind = 'Album', class: className = '' } = $props();

  const bild = $derived(coverOf(id));
  const holds = $derived(player.holds(id, refs));
  const running = $derived(holds && player.playing);
</script>

{#snippet picture()}<Bild {bild} />{/snippet}

<div data-el="strukturblick/music-collection-card" class={['h-full min-w-0 hyphens-auto [overflow-wrap:anywhere]', className]}>
  <Card {title} {href} ratio="square" cover={bild ? picture : undefined} coverLabel={bild ? undefined : 'Eigene Liste'} titleSize="titel">
    <p class="m-0 text-sb-klein text-sb-text-2">{meta}</p>
    {#snippet footer()}
      <span class="sb-etikett">{kind}</span>
      {#if holds}<PlayingBars playing={player.playing} />{/if}
      <span class="relative z-1 ml-auto">
        <IconButton
          icon={running ? 'pause' : 'play'}
          label={running ? `${title} anhalten` : `${title} abspielen`}
          variant={holds ? 'primary' : 'standard'}
          disabled={!refs.length}
          onclick={() => player.toggleList(id, refs)}
        />
      </span>
    {/snippet}
  </Card>
</div>
