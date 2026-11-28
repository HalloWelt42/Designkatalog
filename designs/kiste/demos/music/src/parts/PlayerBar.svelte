<script>
  // kiste/music-player-bar - Abspielleiste als Tintenband wie die Auswahlleiste der Vorlage (C27, Ersatz 1.15): links
  // das Titelbild im Erscheinungsbild und Titel mit Künstler, dann Zurück, Abspielen oder Anhalten (Messing) und
  // Weiter als Symbolknöpfe auf Tinte, rechts der Fortschritt auf Tinte (Bibliothek onInk) mit Zeiten. Steht im
  // haftenden Fuß der Hülle (Rechner, Tablet und Telefon). Nach der eigenen Breite:
  // breit eine Zeile, schmaler rückt der Fortschritt in eine eigene Zeile; Läuft gerade öffnet die Schublade mit Regler
  // und Warteschlange. compact (Telefon, über der unteren Leiste):
  // Titel öffnet das Blatt "Läuft gerade", Zurück und Weiter am Ende (bei großer Schrift nur im Blatt, damit der Titel
  // Platz behält); Abspielen trägt dort der erhabene Knopf der Leiste.
  import { Appearance, Button, IconButton, Progress } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { formatTime } from '@designkatalog/demo-content';
  import { coverOf } from '../data.js';
  import { player } from '../lib/player.svelte.js';
  import { ausgabe } from '../lib/output.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';

  /** @type {{ compact?: boolean, onopen?: () => void, class?: string }} */
  let { compact = false, onopen, class: className = '' } = $props();

  const track = $derived(player.track);
  const percent = $derived(Math.round(player.progress * 1000) / 10);
  const time = $derived(`${formatTime(player.position)} / ${formatTime(player.duration)}`);
  const BAND = 'rounded-ki-2 bg-ki-tinte text-ki-auf-tinte shadow-ki-tief';
  const NAME = 'min-w-0 truncate font-semibold';
  const SUB = 'min-w-0 truncate text-ki-klein text-ki-messing-auf-tinte';
</script>

{#snippet cover()}<Bild bild={coverOf(track.album.id)} alt="" eager />{/snippet}

{#if compact}
  <div data-el="kiste/music-player-bar" class={['@container grid gap-2 p-2', BAND, className]}>
    <div class="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-1">
      <button
        type="button"
        onclick={onopen}
        aria-haspopup="dialog"
        aria-label="Läuft gerade öffnen: {track.title} von {track.album.artist}"
        class="ki-taste ki-fokus-tinte grid min-h-ki-griff min-w-0 cursor-pointer grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-ki-2 px-1 text-left"
      >
        <Appearance image={cover} />
        <span class="grid min-w-0 leading-tight">
          <span class={NAME}>{track.title}</span>
          <span class={SUB}>{track.album.artist} · {time}</span>
        </span>
      </button>
      <IconButton onInk size="sm" icon="backward-step" label="Zurück" onclick={() => player.previous()} class="@max-[20rem]:hidden" />
      <IconButton onInk size="sm" icon="forward-step" label="Weiter" onclick={() => player.next()} class="@max-[20rem]:hidden" />
    </div>
    <Progress onInk value={percent} ariaLabel="Fortschritt im Titel: {time}" class="px-1" />
  </div>
{:else}
  <div data-el="kiste/music-player-bar" class={['@container min-w-0', className]}>
    <div class={['grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 py-2 pr-2 pl-3 @min-[46rem]:grid-cols-[minmax(0,16rem)_auto_minmax(0,1fr)_auto]', BAND]}>
      <a href={hrefFor('album', track.album.id)} class="ki-taste ki-fokus-tinte grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-ki-2 p-1 text-inherit no-underline">
        <Appearance image={cover} />
        <span class="grid min-w-0 leading-tight">
          <span class={NAME}>{track.title}</span>
          <span class={SUB}>{track.album.artist}</span>
        </span>
      </a>
      <div class="flex items-center gap-1" role="group" aria-label="Bedienung">
        <IconButton onInk icon="backward-step" label="Zurück" onclick={() => player.previous()} />
        <Button variant="brass" icon={player.playing ? 'pause' : 'play'} aria-label={player.playing ? 'Anhalten' : 'Abspielen'} onclick={() => player.toggle()}>
          <span class="hidden @min-[30rem]:inline">{player.playing ? 'Anhalten' : 'Abspielen'}</span>
        </Button>
        <IconButton onInk icon="forward-step" label="Weiter" onclick={() => player.next()} />
      </div>
      <div class="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-1 pb-1 @min-[46rem]:pb-0">
        <Progress onInk value={percent} ariaLabel="Fortschritt im Titel: {time}" />
        <span class="font-ki-code text-ki-klein whitespace-nowrap ki-zahl" aria-hidden="true">
          {time}{#if ausgabe.stoerung}<span class="text-ki-messing-auf-tinte"> · ohne Ton</span>{/if}
        </span>
      </div>
      <Button onInk icon="list-ol" aria-label="Läuft gerade und Warteschlange" aria-haspopup="dialog" onclick={onopen}>
        <span class="hidden @min-[56rem]:inline">Läuft gerade</span>
      </Button>
    </div>
  </div>
{/if}
