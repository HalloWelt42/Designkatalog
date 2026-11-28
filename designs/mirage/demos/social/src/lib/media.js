// Bilder eines Beitrags an einer Stelle: Kennung für den CSS-Ersatz (seed), Bildunterschrift und das echte
// Beispielbild (bildFuer: einzelnes Bild unter der Beitragskennung, Galerie unter <kennung>-1, -2, -3).
import { bildFuer } from '@designkatalog/demo-content';
import { media } from '../data.js';

/** @param {{ id: string, media?: string }} post */
export function mediaItems(post) {
  const captions = media[post.id]?.captions ?? [];
  if (post.media === 'gallery') {
    return (captions.length ? captions : ['Bild 1', 'Bild 2', 'Bild 3']).map((caption, i) => ({
      seed: `${post.id}-${i}`,
      caption,
      bild: bildFuer(`${post.id}-${i + 1}`),
    }));
  }
  return [{ seed: post.id, caption: captions[0] ?? 'Bild zum Beitrag', bild: bildFuer(post.id) }];
}
