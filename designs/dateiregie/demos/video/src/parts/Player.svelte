<script>
  // dateiregie/video-player - Abspieler: Standbild im Verhältnis 16 zu 9 mit Schildchen für den Stand und, wenn an,
  // der Untertitelzeile auf einer eigenen Leiste darunter; Steuerleiste mit Zurück und Vor um 10 s, Abspielen und
  // Anhalten, Stelle als Regler, Zeit in Chakra Petch, Lautstärke, Qualität und Untertitel. Die Uhr läuft im Zustand
  // (eine Sekunde je Sekunde); Leertaste spielt und hält an, Pfeile springen um 10 s, solange der Abspieler den Fokus hat.
  import { Panel, AspectRatio, IconButton, Range, Segmented, Switch, Select, Badge, StatusLight } from '@designkatalog/dateiregie';
  import { Bild } from '@designkatalog/demo-kit';
  import { imageOf, durationOf, chaptersOf, clock, captionAt } from '../library.js';
  import { player, positionOf, seek, skip, toasts } from '../lib/state.svelte.js';

  /** @type {{ title: import('../library.js').Title, phone?: boolean }} */
  let { title, phone = false } = $props();

  const duration = $derived(durationOf(title));
  const pos = $derived(positionOf(title.id));
  const chapter = $derived([...chaptersOf(title)].reverse().find((c) => c.at <= pos));
  const caption = $derived(player.subtitles ? captionAt(title, pos) : '');
  const size = $derived(phone ? 'lg' : 'md');
  const QUALITIES = [
    { value: '720p', label: '720p' },
    { value: '1080p', label: '1080p' },
    { value: '2160p', label: '2160p' },
  ];

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    const target = /** @type {HTMLElement} */ (event.target);
    if (target.closest('input, select, textarea')) return;
    if (event.key === ' ') {
      event.preventDefault();
      player.playing = !player.playing;
    } else if (event.key === 'ArrowLeft') skip(-10);
    else if (event.key === 'ArrowRight') skip(10);
  }
  /** @param {string} q */
  function setQuality(q) {
    player.quality = q;
    toasts.push(`Bildqualität ${q}.`);
  }
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<section data-el="dateiregie/video-player" aria-label="Abspieler: {title.title}" {onkeydown}>
  <Panel pad="sm" label="Abspieler">
    <AspectRatio ratio="video" class="rounded-dr-r2">
      {#snippet cover()}<Bild bild={imageOf(title)} eager alt="Standbild: {title.title}" />{/snippet}
      <span class="absolute top-2 left-2 flex flex-wrap gap-1.5">
        <Badge tone={player.playing ? 'info' : 'neutral'} icon={player.playing ? 'play' : 'pause'}>{player.playing ? 'Läuft' : 'Angehalten'}</Badge>
        <Badge tone="neutral">{player.quality}</Badge>
      </span>
    </AspectRatio>
    {#if player.subtitles}
      <p class="min-h-dr-h2 rounded-dr-r2 border border-dr-rand bg-dr-bereich px-3 py-2 text-center text-dr-gross" aria-live="polite">
        {caption || 'Keine Untertitel an dieser Stelle'}
      </p>
    {/if}
    <div class="grid gap-2 px-1">
      <div class="flex min-w-0 flex-wrap items-center gap-2">
        <IconButton icon="backward" {size} variant="quiet" label="10 Sekunden zurück" disabled={pos <= 0} onclick={() => skip(-10)} />
        <IconButton icon={player.playing ? 'pause' : 'play'} {size} variant="primary" label={player.playing ? 'Anhalten' : 'Abspielen'} onclick={() => (player.playing = !player.playing)} />
        <IconButton icon="forward" {size} variant="quiet" label="10 Sekunden vor" disabled={pos >= duration} onclick={() => skip(10)} />
        <Range
          class="grow basis-40"
          label="Stelle im Titel"
          min={0}
          max={duration}
          step={1}
          value={pos}
          format={(v) => clock(v)}
          showValue={false}
          oninput={(v) => seek(v)}
        />
        <span class="dr-zahl shrink-0 text-dr-marke whitespace-nowrap text-dr-text-2"><span class="text-dr-text">{clock(pos)}</span> / {clock(duration)}</span>
      </div>
      <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
        <StatusLight tone={player.playing ? 'info' : 'aus'} class="min-w-0 text-dr-marke text-dr-text-2">Kapitel: <b class="font-semibold text-dr-text">{chapter?.title}</b></StatusLight>
        <div class="flex min-w-[11rem] flex-1 items-center gap-2">
          <IconButton icon={player.volume ? 'volume-high' : 'volume-xmark'} {size} variant="quiet" label={player.volume ? 'Ton aus' : 'Ton an'} onclick={() => (player.volume = player.volume ? 0 : 70)} />
          <Range class="min-w-0 flex-1" label="Lautstärke" bind:value={player.volume} unit="%" />
        </div>
        {#if phone}
          <Select options={QUALITIES} value={player.quality} size="lg" aria-label="Bildqualität" block={false} onchange={setQuality} />
        {:else}
          <Segmented size="sm" label="Bildqualität" options={QUALITIES} value={player.quality} onchange={setQuality} />
        {/if}
        <Switch bind:checked={player.subtitles} class={phone ? 'min-h-dr-h3 content-center' : ''}>Untertitel</Switch>
      </div>
    </div>
  </Panel>
</section>
