<script>
  // dateiregie/video-continue - Weiterschauen: Zeilen mit Vorschaubild, Titel, Folge, Fortschritt als Balken mit
  // Prozent und Restzeit in Chakra Petch; der Knopf startet die Wiedergabe an der gemerkten Stelle. Unter 18rem
  // Breite (Telefon mit großer Schrift) steht das Bild über dem Text, damit die Titelspalte breit genug bleibt.
  import { AspectRatio, Progress, IconButton } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { titleById, imageOf, durationOf, clock } from '../library.js';
  import { positionOf, progressOf, load, player } from '../lib/state.svelte.js';
  import { href, navigate } from '../lib/router.svelte.js';

  /** @type {{ ids: string[], phone?: boolean }} */
  let { ids, phone = false } = $props();

  /** @param {string} id */
  function play(id) {
    load(id, true);
    navigate(href({ seite: 'ansehen', id }));
  }
</script>

<ul data-el="dateiregie/video-continue" class="m-0 grid list-none p-0 @container">
  {#each ids as id (id)}
    {@const t = titleById(id)}
    <li class="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 @min-[18rem]:grid-cols-[6rem_minmax(0,1fr)_auto] border-t border-dr-rand py-2 first:border-t-0 first:pt-0">
      <AspectRatio ratio="video" class="col-span-2 max-w-[16rem] @min-[18rem]:col-span-1 @min-[18rem]:max-w-none">{#snippet cover()}<Bild bild={imageOf(t)} />{/snippet}</AspectRatio>
      <div class="grid min-w-0 gap-1">
        <a href={href({ seite: 'ansehen', id })} class="rounded-dr-r1 text-dr-klein font-semibold text-dr-text no-underline dr-umbruch dr-fokus hover:underline">{t.title}</a>
        <span class="text-dr-marke text-dr-text-2">{t.episode ?? t.kind} · noch <span class="dr-zahl">{clock(durationOf(t) - positionOf(id))}</span></span>
        <Progress value={progressOf(id)} label="Gesehen von {t.title}" showValue />
      </div>
      <IconButton
        icon={player.id === id && player.playing ? 'pause' : 'play'}
        variant="standard"
        size={phone ? 'lg' : 'md'}
        label="{t.title} weiterschauen"
        onclick={() => play(id)}
      />
    </li>
  {/each}
</ul>
