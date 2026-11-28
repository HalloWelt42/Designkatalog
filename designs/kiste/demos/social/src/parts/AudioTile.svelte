<script>
  // kiste/social-audio - Tonstück im Beitrag: Abspielen und Anhalten spielen echten Ton (tonFuer), An den Anfang
  // springt zurück, der Balken zeigt den gespielten Anteil, die Zeit steht in Tabellenziffern. Lässt der Browser den
  // Ton nicht zu, läuft die Zeit trotzdem weiter und ein Satz nennt den Grund. Beim Verlassen hält der Ton an.
  import { Surface, IconButton, Progress, Icon } from '@designkatalog/kiste';
  import { tonFuer, stelleImTon, formatTime } from '@designkatalog/demo-content';

  /** @type {{ id: string, title: string, length: number, author: string }} */
  let { id, title, length, author } = $props();

  const ton = tonFuer('musik');
  let playing = $state(false);
  let position = $state(0);
  let silent = $state(/** @type {string} */ (''));
  /** @type {HTMLAudioElement | null} */
  let audio = null;

  function ensureAudio() {
    if (audio || !ton) return audio;
    audio = new Audio(ton.url);
    audio.preload = 'none';
    return audio;
  }

  async function toggle() {
    if (playing) {
      playing = false;
      audio?.pause();
      return;
    }
    if (position >= length) position = 0;
    playing = true;
    const a = ensureAudio();
    if (!a) {
      silent = 'Kein Ton hinterlegt. Die Zeit läuft ohne Ton weiter.';
      return;
    }
    try {
      a.currentTime = stelleImTon(id, position, ton.dauer);
      await a.play();
      silent = '';
    } catch {
      silent = 'Der Browser spielt hier keinen Ton ab. Die Zeit läuft ohne Ton weiter.';
    }
  }

  function restart() {
    position = 0;
    if (audio && playing) audio.currentTime = stelleImTon(id, 0, ton.dauer);
  }

  // Sekundentakt der Anzeige; der Ton läuft für sich, die Uhr bleibt die Wahrheit der Anzeige
  $effect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      position = Math.min(length, position + 1);
      if (position >= length) {
        playing = false;
        audio?.pause();
      }
    }, 1000);
    return () => clearInterval(timer);
  });

  $effect(() => () => audio?.pause());

  const share = $derived(Math.round((position / length) * 100));
</script>

<Surface recipe="tief" class="p-3">
  <div data-el="kiste/social-audio" class="@container grid gap-3">
    <div class="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
      <IconButton icon={playing ? 'pause' : 'play'} label={playing ? `${title} anhalten` : `${title} abspielen`} pressed={playing} onclick={toggle} />
      <span class="grid min-w-0 leading-tight">
        <strong class="truncate font-semibold">{title}</strong>
        <small class="truncate text-ki-klein text-ki-tinte-leise">{author} · Tonstück</small>
      </span>
    </div>
    <Progress value={share} ariaLabel="Gespielt: {formatTime(position)} von {formatTime(length)}" />
    <div class="flex flex-wrap items-center justify-between gap-2">
      <span class="ki-zahl font-ki-code text-ki-klein whitespace-nowrap text-ki-tinte-weich">{formatTime(position)} / {formatTime(length)}</span>
      <IconButton variant="bare" size="sm" icon="backward-step" label="An den Anfang" disabled={position === 0} onclick={restart} />
    </div>
    {#if silent}
      <p class="flex items-start gap-2 text-ki-klein text-ki-tinte-leise" role="status"><Icon name="volume-xmark" class="mt-0.5" />{silent}</p>
    {/if}
  </div>
</Surface>
