<script>
  // dateiregie/video-up-next - Als Nächstes: Medienzeilen mit Standbild, Titel, Art und Länge; der Knopf lädt den
  // Titel in den Abspieler und startet ihn.
  import { Panel, MediaObject, AspectRatio, IconButton } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { imageOf } from '../library.js';
  import { load } from '../lib/state.svelte.js';
  import { href, navigate } from '../lib/router.svelte.js';

  /** @type {{ items: import('../library.js').Title[], phone?: boolean }} */
  let { items, phone = false } = $props();

  /** @param {string} id */
  function play(id) {
    load(id, true);
    navigate(href({ seite: 'ansehen', id }));
  }
</script>

<Panel title="Als Nächstes" icon="forward-step">
  <ul data-el="dateiregie/video-up-next" class="m-0 grid list-none gap-0 p-0">
    {#each items as t (t.id)}
      <li class="border-t border-dr-rand py-2 first:border-t-0 first:pt-0">
        <MediaObject title={t.title} text="{t.kind} · {t.minutes} min">
          {#snippet media()}<AspectRatio ratio="video" class="w-20">{#snippet cover()}<Bild bild={imageOf(t)} />{/snippet}</AspectRatio>{/snippet}
          {#snippet aside()}<IconButton icon="play" size={phone ? 'lg' : 'sm'} label="{t.title} abspielen" onclick={() => play(t.id)} />{/snippet}
        </MediaObject>
      </li>
    {/each}
  </ul>
</Panel>
