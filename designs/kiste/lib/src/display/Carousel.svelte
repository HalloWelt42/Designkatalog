<script>
  // kiste/carousel - Bildreihe (Abschnitt 4, carousel): waagrecht rollend mit Einrasten (scroll-snap), jedes Bild ganz
  // eingepasst auf --ki-papier-tief, darunter Zurück und Weiter als Symbolknöpfe und der Zähler "2 von 3" in
  // Tabellenziffern. look eins zeigt ein Bild je Fläche; look reihe zeigt mehrere (ab 13rem breit) mit Ausblendung am
  // rechten Rand. Pfeil links und rechts blättern, Pos1 und Ende springen. An den Enden sind die Knöpfe gesperrt und
  // nennen den Grund im Hinweis. Folien kommen über das Snippet slide(item, index); ohne Snippet bleibt der Platzhalter.
  // Nichts bewegt sich von selbst.
  import IconButton from '../actions/IconButton.svelte';
  import Icon from '../foundations/Icon.svelte';
  import { IMAGE_FRAME } from './classes.js';

  /**
   * @type {{ items: { id: string, alt: string, caption?: string }[], look?: 'eins' | 'reihe', ratio?: 'photo' | 'square' | 'video',
   *   label?: string, class?: string, slide?: import('svelte').Snippet<[any, number]> }}
   */
  let { items = [], look = 'eins', ratio = 'photo', label = 'Bilder', class: className = '', slide } = $props();

  const uid = $props.id();
  let track = $state();
  let index = $state(0);
  const ratios = { photo: 'aspect-4/3', square: 'aspect-square', video: 'aspect-video' };

  function onscroll() {
    const first = track?.firstElementChild;
    if (!first) return;
    const width = first.getBoundingClientRect().width + 12;
    const max = track.scrollWidth - track.clientWidth;
    index = track.scrollLeft >= max - 2 && look === 'reihe' ? items.length - 1 : Math.round(track.scrollLeft / width);
  }
  function go(to) {
    const next = Math.max(0, Math.min(items.length - 1, to));
    track?.children[next]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
    index = next;
  }
  function key(event) {
    const map = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: items.length - 1 };
    if (!(event.key in map)) return;
    event.preventDefault();
    go(map[event.key]);
  }
</script>

<section data-el="kiste/carousel" aria-roledescription="Bildreihe" aria-label={label} class={['grid min-w-0 gap-2', className]}>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
  <ul
    bind:this={track}
    {onscroll}
    onkeydown={key}
    tabindex="0"
    aria-label="{label}, mit Pfeiltasten blättern"
    class={[
      'm-0 flex list-none snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain p-0 [scrollbar-width:thin] focus-visible:bg-ki-messing-flaeche',
      look === 'reihe' && 'mask-[linear-gradient(to_right,#000_calc(100%-1.5rem),transparent)]',
    ]}
  >
    {#each items as item, i (item.id)}
      <li
        id="folie-{uid}-{i}"
        aria-roledescription="Folie"
        aria-label="{i + 1} von {items.length}: {item.alt}"
        class={['grid shrink-0 snap-start gap-1', look === 'eins' ? 'w-full' : 'w-[min(13rem,80%)]']}
      >
        <figure class={[IMAGE_FRAME, ratios[ratio], 'm-0 w-full']}>
          {#if slide}<span class="absolute inset-0 [&_img]:size-full">{@render slide(item, i)}</span>{:else}<Icon name="image" class="text-ki-icon-gross text-ki-tinte-blass" />{/if}
        </figure>
        {#if item.caption}<span class="text-ki-klein text-ki-tinte-leise">{item.caption}</span>{/if}
      </li>
    {/each}
  </ul>
  <div class="flex items-center gap-2">
    <IconButton label="Voriges Bild" icon="chevron-left" size="sm" disabled={index <= 0} reason="Erstes Bild" onclick={() => go(index - 1)} />
    <span class="ki-zahl min-w-[5.5rem] text-center text-ki-klein whitespace-nowrap text-ki-tinte-weich" aria-live="polite"><b class="font-semibold text-ki-tinte">{index + 1}</b> von {items.length}</span>
    <IconButton label="Nächstes Bild" icon="chevron-right" size="sm" disabled={index >= items.length - 1} reason="Letztes Bild" onclick={() => go(index + 1)} />
  </div>
</section>
