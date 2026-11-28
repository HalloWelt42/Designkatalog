<script>
  // dateiregie/video-feature - Aufmacher der Mediathek: großes Standbild, Art, Jahr, Länge und Altersfreigabe,
  // Titel, Beschreibung, Fortschritt und die Knöpfe Weiterschauen (springt an die gemerkte Stelle) und Merken.
  import { Panel, AspectRatio, Button, ToggleButton, Lead, Progress, Badge } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { imageOf, clock } from '../library.js';
  import { list, toggleSaved, toasts, positionOf, progressOf, load } from '../lib/state.svelte.js';
  import { href, navigate } from '../lib/router.svelte.js';
  import KindBadge from './KindBadge.svelte';

  /** @type {{ title: import('../library.js').Title, phone?: boolean }} */
  let { title, phone = false } = $props();
  const isSaved = $derived(list.saved.includes(title.id));

  function watch() {
    load(title.id, true);
    navigate(href({ seite: 'ansehen', id: title.id }));
  }
</script>

<Panel title="Empfehlung der Woche" icon="star">
  <div data-el="dateiregie/video-feature" class="grid grid-cols-[minmax(0,1fr)] gap-3">
    <AspectRatio ratio="video">{#snippet cover()}<Bild bild={imageOf(title)} eager />{/snippet}</AspectRatio>
    <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-dr-marke text-dr-text-2">
      <KindBadge kind={title.kind} />
      <span class="dr-zahl">{title.year}</span>
      <span class="whitespace-nowrap"><span class="dr-zahl">{title.minutes}</span> min</span>
      <Badge tone="ring">ab {title.age ?? 0}</Badge>
    </div>
    <h2 class="text-dr-titel leading-tight font-bold dr-umbruch">{title.title}</h2>
    <Lead>{title.text}</Lead>
    <div class="grid gap-1">
      <Progress value={progressOf(title.id)} label="Gesehen" showValue />
      <span class="text-dr-marke text-dr-text-2">Gesehen bis <span class="dr-zahl">{clock(positionOf(title.id))}</span></span>
    </div>
    <div class="flex flex-wrap gap-2">
      <Button variant="primary" size={phone ? 'lg' : 'md'} icon="play" onclick={watch}>Weiterschauen</Button>
      <ToggleButton size={phone ? 'lg' : 'md'} icon="bookmark" pressed={isSaved} onchange={() => toasts.push(toggleSaved(title.id) ? 'Auf die Merkliste gesetzt.' : 'Von der Merkliste genommen.')}>
        {isSaved ? 'Gemerkt' : 'Merken'}
      </ToggleButton>
    </div>
  </div>
</Panel>
