<script>
  // Titelbild eines Albums oder einer Liste: Bild aus dem Bildplan in einer quadratischen Mulde der Bibliothek.
  // Ohne Bild (eigene Liste) bleibt der Platzhalter der Mulde mit Symbol sichtbar. Größe setzt der Aufrufer (class).
  import { AspectRatio } from '@designkatalog/strukturblick';
  import { Bild } from '@designkatalog/demo-kit';
  import { coverOf } from '../data.js';

  /** @type {{ id: string, eager?: boolean, label?: string, class?: string }} */
  let { id, eager = false, label = 'Kein Titelbild', class: className = '' } = $props();

  const bild = $derived(coverOf(id));
</script>

{#snippet picture()}<Bild {bild} {eager} />{/snippet}

<AspectRatio ratio="square" {label} cover={bild ? picture : undefined} class={['shrink-0', className]} />
