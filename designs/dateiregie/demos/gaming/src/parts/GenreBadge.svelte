<script>
  // dateiregie/gaming-genre - Schildchen für das Genre: neutrales Schildchen der Bibliothek, davor das Symbol des Genres
  // in seiner Kategoriefarbe (Farben der Dateiarten, Vorgabe 5.6: Kategoriefarbe nur als Symbol, nie als Fläche).
  import { ART_TEXT, Badge, Icon } from '@designkatalog/dateiregie';
  import { GENRES } from '../data.js';

  /** @type {{ genre: string, class?: string }} */
  let { genre, class: className = '' } = $props();

  const info = $derived(GENRES[genre] ?? { art: 'sonst', icon: 'gamepad' });
</script>

<span data-el="dateiregie/gaming-genre" class={['inline-flex', className]}>
  <Badge tone="neutral">
    <span data-art={info.art} class={ART_TEXT}><Icon name={info.icon} /></span>{genre}
  </Badge>
</span>
