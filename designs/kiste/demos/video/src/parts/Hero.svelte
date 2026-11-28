<script>
  // kiste/video-hero - Empfehlung oben in der Mediathek: Fläche mit großem Standbild 16:9 (eingepasst), Art, Jahr und
  // Länge in Mono, Titel in Titelgröße, kurzer Text, Abspielen und Merkliste; ab 44rem Breite Bild neben dem Text.
  import { Panel, AspectRatio, Heading, Eyebrow, Button, ToggleButton, CodeStamp, BLOCK } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { href } from '../lib/router.svelte.js';
  import { list, toggleList, progress } from '../lib/player.svelte.js';
  import { notify } from '../lib/toasts.svelte.js';
  import { imageOf, formatLength } from '../library.js';

  /** @type {{ title: any, phone?: boolean }} */
  let { title, phone = false } = $props();
  const on = $derived(list.ids.includes(title.id));
  function save() {
    const now = toggleList(title.id);
    notify(now ? 'Auf der Merkliste' : 'Von der Merkliste genommen', { icon: 'bookmark', undo: () => toggleList(title.id) });
  }
</script>

<div data-el="kiste/video-hero" class="@container min-w-0">
  <Panel as="article" class="@min-[44rem]:grid @min-[44rem]:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] @min-[44rem]:items-center @min-[44rem]:gap-6">
    <AspectRatio ratio="video">
      {#snippet cover()}<Bild bild={imageOf(title.id)} eager alt="" />{/snippet}
    </AspectRatio>
    <div class="grid min-w-0 content-center gap-3">
      <Eyebrow tone="messing" number="Empfohlen">{title.kind} · {title.year} · {formatLength(title.minutes)}</Eyebrow>
      <Heading level={2} look={1}>{title.title}</Heading>
      <p class="m-0 text-ki-tinte-weich">{title.text}</p>
      <span class="flex items-center gap-2 text-ki-klein text-ki-tinte-leise"><CodeStamp code={title.code} label="Code" /> {title.quality}, Untertitel</span>
      <div class="flex flex-wrap items-center gap-2 pt-1">
        <Button variant="primary" icon="play" size={phone ? 'lg' : 'md'} block={phone} href={href({ seite: 'ansehen', id: title.id })}>{progress[title.id] > 0 ? 'Weiterschauen' : 'Abspielen'}</Button>
        <ToggleButton pressed={on} onchange={save} icon="bookmark" class={phone && BLOCK}>{on ? 'Gemerkt' : 'Merken'}</ToggleButton>
      </div>
    </div>
  </Panel>
</div>
