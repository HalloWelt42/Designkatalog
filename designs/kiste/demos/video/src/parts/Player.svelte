<script>
  // kiste/video-player - Spieler als Bildbetrachter: Nachtfläche in beiden Themen, das Standbild eingepasst (nie
  // beschnitten), oben Titel, Zähler "Kapitel 3 von 5" und Länge, Untertitel als Zeile über dem Bild, darunter die Steuerung:
  // Abspielen und Anhalten, 10 Sekunden zurück und vor, die Stelle als Regler mit Zeit in Tabellenziffern, Tempo,
  // Untertitel und Lautstärke. Die Teile darin nehmen das dunkle Thema (ki-dunkel). Leertaste schaltet, Pfeile springen.
  import { IconButton, Range, Segmented, ToggleButton, Icon } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { player, seek } from '../lib/player.svelte.js';
  import { durationOf, chaptersOf, imageOf, clock, captionOf } from '../library.js';

  /** @type {{ title: any, phone?: boolean }} */
  let { title, phone = false } = $props();

  const duration = $derived(durationOf(title));
  const chapters = $derived(chaptersOf(title));
  const chapterIndex = $derived(Math.max(0, chapters.findLastIndex((c) => c.at <= player.position)));
  const RATES = [
    { value: '1', label: '1,0' },
    { value: '1.5', label: '1,5' },
    { value: '2', label: '2,0' },
  ];

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (/** @type {HTMLElement} */ (event.target).closest('input, button, [role="radio"]')) return;
    if (event.key === ' ') {
      event.preventDefault();
      player.playing = !player.playing;
    } else if (event.key === 'ArrowLeft') seek(player.position - 10);
    else if (event.key === 'ArrowRight') seek(player.position + 10);
  }
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<section
  data-el="kiste/video-player"
  aria-label="Spieler: {title.title}"
  class="ki-dunkel @container grid min-w-0 overflow-hidden rounded-ki-3 border border-ki-nacht-linie bg-ki-nacht text-ki-auf-nacht"
  {onkeydown}
>
  <header class="flex min-w-0 flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 pt-3 pb-2">
    <h2 class="min-w-0 ki-titelschrift text-ki-titel-3 ki-umbruch">{title.title}</h2>
    <span class="ki-zahl min-w-0 text-ki-klein text-ki-auf-nacht-leise"><span class="whitespace-nowrap">Kapitel <b class="font-semibold text-ki-auf-nacht">{chapterIndex + 1}</b> von {chapters.length}</span> · {chapters[chapterIndex]?.title} · <span class="whitespace-nowrap">Länge {clock(duration)}</span></span>
  </header>
  <div class="ki-einpassen relative aspect-video w-full bg-ki-nacht">
    <Bild bild={imageOf(title.id)} eager alt={imageOf(title.id)?.alt} />
    {#if !player.playing}
      <button
        type="button"
        class="ki-taste absolute inset-0 m-auto grid size-16 cursor-pointer place-items-center rounded-full bg-ki-tinte text-ki-icon-gross text-ki-auf-tinte shadow-ki-tief hover:bg-ki-tinte-weich focus-visible:bg-ki-messing focus-visible:text-ki-auf-messing"
        aria-label="Abspielen"
        onclick={() => (player.playing = true)}
      ><Icon name="play" /></button>
    {/if}
    {#if player.subtitles && player.playing}
      <p class="absolute inset-x-4 bottom-3 m-0 text-center"><span class="rounded-ki-1 bg-ki-nacht/80 px-2 py-0.5 text-ki-klein text-ki-auf-nacht">{captionOf(chapterIndex)}</span></p>
    {/if}
  </div>
  <div class="grid gap-3 px-4 pt-3 pb-4">
    <Range
      min={0}
      max={duration}
      step={1}
      label="Stelle im Film"
      format={(v) => clock(v)}
      limits={false}
      bind:value={() => player.position, (v) => seek(v)}
    />
    <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
      <div class="flex items-center gap-1">
        <IconButton variant="bare" icon="rotate-left" label="10 Sekunden zurück" onclick={() => seek(player.position - 10)} />
        <IconButton icon={player.playing ? 'pause' : 'play'} label={player.playing ? 'Anhalten' : 'Abspielen'} pressed={player.playing} onclick={() => (player.playing = !player.playing)} />
        <IconButton variant="bare" icon="rotate-right" label="10 Sekunden vor" onclick={() => seek(player.position + 10)} />
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <Segmented options={RATES} value={String(player.rate)} label="Tempo" onchange={(v) => (player.rate = Number(v))} />
        <ToggleButton size="sm" pressed={player.subtitles} onchange={(on) => (player.subtitles = on)} icon="closed-captioning">Untertitel</ToggleButton>
      </div>
      <div class={['flex min-w-0 items-center gap-2', phone ? 'w-full' : 'w-[13rem]']}>
        <IconButton variant="bare" size="sm" icon={player.muted || player.volume === 0 ? 'volume-xmark' : 'volume-high'} label={player.muted ? 'Ton an' : 'Stumm'} pressed={player.muted} onclick={() => (player.muted = !player.muted)} />
        <Range class="min-w-0 flex-1" bind:value={player.volume} min={0} max={100} step={5} unit="%" label="Lautstärke" limits={false} disabled={player.muted} reason="Stumm geschaltet" />
      </div>
    </div>
  </div>
</section>
