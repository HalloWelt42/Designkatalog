<script>
  // kiste/blog-post-list - Beitragsliste: am Rechner kompakte Zeilen in der Mittelspalte (Vorgabe 5.7: .r-kompakt,
  // Titel in bis zu zwei Zeilen, darunter die Lesezeit, Datum in Mono daneben), am Telefon Zeilen als eigene Karten. Erscheinungsbild ist das Titelbild des Beitrags (eingepasst), der gezeigte
  // Beitrag steht als Tintenfläche. Ohne Treffer ein Leerzustand mit genau einer Handlung.
  import { EntryList, EntryRow, EmptyState, Button } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { href } from '../lib/router.svelte.js';
  import { imageOf, formatDate } from '../posts.js';

  /** @type {{ items: any[], current?: string, variant?: 'kompakt' | 'zeilen', label?: string, onreset?: () => void }} */
  let { items, current = '', variant = 'kompakt', label = 'Beiträge', onreset } = $props();
</script>

<div data-el="kiste/blog-post-list" class="min-w-0">
  {#if items.length}
    <EntryList {variant} {label}>
      {#each items as post (post.id)}
        <EntryRow
          name={post.title}
          sub="{post.minutes} min Lesezeit"
          subBelow
          stamp={formatDate(post.date)}
          datetime={post.date}
          state={post.id === current ? 'gewaehlt' : 'normal'}
          href={href({ seite: 'beitrag', id: post.id })}
        >
          {#snippet image()}<Bild bild={imageOf(post.id)} eager alt="" />{/snippet}
        </EntryRow>
      {/each}
    </EntryList>
  {:else}
    <EmptyState icon="magnifying-glass" title="Nichts gefunden" text="Kein Beitrag passt zu dieser Suche." level={3}>
      {#snippet action()}{#if onreset}<Button onclick={onreset}>Suche leeren</Button>{/if}{/snippet}
    </EmptyState>
  {/if}
</div>
