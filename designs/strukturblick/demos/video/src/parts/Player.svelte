<script>
  // Abspieler: Bild des Titels in der Mulde (16:9) mit großem Abspielknopf, solange angehalten, und der Stelle in
  // Mono; darunter die Steuerleiste: Abspielen und Anhalten, 10 s zurück und vor, Zeit, Zeitregler, Ton aus und
  // Lautstärke (am Telefon nur Ton aus, die Lautstärke regelt das Gerät), Untertitel und Qualität. Die Uhr läuft im Zustand (eine Sekunde je Sekunde), Leertaste schaltet.
  import { AspectRatio, IconButton, Range, Select, Badge } from '@designkatalog/strukturblick';
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { layout } from '../lib/layout.svelte.js';
  import { playback, positions, duration, play, pause, seek } from '../lib/store.svelte.js';
  import { formatClock, chaptersFor, PLAYER, QUALITIES, SUBTITLES } from '../data.js';

  /** @type {{ item: any }} */
  let { item } = $props();

  let quality = $state(PLAYER.quality);
  let subtitles = $state(PLAYER.subtitles);

  const total = $derived(duration(item.id));
  const at = $derived(positions[item.id]);
  const playing = $derived(playback.playing && playback.id === item.id);
  const chapter = $derived(chaptersFor(item.id).findLast((c) => c.at <= at));

  function toggle() {
    if (playing) pause();
    else play(item.id);
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    const target = /** @type {HTMLElement} */ (event.target);
    if (event.key !== ' ' || target.closest('input, textarea, button, [role=slider], [role=listbox], [contenteditable]')) return;
    event.preventDefault();
    toggle();
  }
</script>

<svelte:window {onkeydown} />

<section data-el="strukturblick/video-player" aria-label="Abspieler: {item.title}" class="@container min-w-0 bg-sb-panel sb-erhaben">
  <AspectRatio ratio="video">
    {#snippet cover()}<Bild bild={bildFuer(item.id)} eager />{/snippet}
    {#if !playing}
      <span class="absolute inset-0 grid place-items-center">
        <IconButton icon="play" label="Abspielen (Leertaste)" variant="primary" size="lg" class="scale-150" onclick={toggle} />
      </span>
    {/if}
    <span class="absolute top-2 left-2 flex flex-wrap gap-1">
      {#if chapter}<Badge tone="null" font="sans">{chapter.title}</Badge>{/if}
      {#if subtitles !== 'aus'}<Badge tone="null" font="sans" icon="closed-captioning">{subtitles}</Badge>{/if}
    </span>
  </AspectRatio>

  <div class="flex flex-col gap-2 p-3">
    <Range
      value={at}
      min={0}
      max={total}
      step={1}
      label="Stelle"
      format={formatClock}
      showValue={false}
      onchange={(v) => seek(item.id, v)}
    />
    <div class="flex min-w-0 flex-wrap items-center gap-2">
      <IconButton icon={playing ? 'pause' : 'play'} label={playing ? 'Anhalten (Leertaste)' : 'Abspielen (Leertaste)'} variant="primary" size={layout.size} onclick={toggle} />
      <IconButton icon="rotate-left" label="10 Sekunden zurück" size={layout.size} onclick={() => seek(item.id, at - 10)} />
      <IconButton icon="rotate-right" label="10 Sekunden vor" size={layout.size} onclick={() => seek(item.id, at + 10)} />
      <span class="font-sb-mono text-sb-klein whitespace-nowrap tabular-nums" aria-live="off">
        {formatClock(at)} <span class="text-sb-text-3">/ {formatClock(total)}</span>
      </span>
      <span class="ml-auto flex min-w-0 flex-wrap items-center gap-2">
        <IconButton
          icon={playback.muted || playback.volume === 0 ? 'volume-xmark' : 'volume-high'}
          label={playback.muted ? 'Ton an' : 'Ton aus'}
          pressed={playback.muted}
          size={layout.size}
          onclick={() => (playback.muted = !playback.muted)}
        />
        {#if layout.wide}
          <Range bind:value={playback.volume} label="Lautstärke" format={(v) => `${v} %`} disabled={playback.muted} class="w-36" />
        {/if}
      </span>
    </div>
    <div class="flex min-w-0 flex-wrap items-center gap-2 pt-1 sb-linie-oben">
      <Select options={SUBTITLES} bind:value={subtitles} label="Untertitel" look="button" icon="closed-captioning" size={layout.size} />
      <Select options={QUALITIES} bind:value={quality} label="Qualität" look="button" icon="sliders" mono size={layout.size} />
    </div>
  </div>
</section>
