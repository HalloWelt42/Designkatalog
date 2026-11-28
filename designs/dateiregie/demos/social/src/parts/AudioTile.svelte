<script>
  // dateiregie/social-audio - Tonstück im Beitrag: Abspieltaste, Balken mit dem gespielten Anteil, laufende Zeit und
  // Länge in Chakra Petch. Spielt die gemeinsame Musikaufnahme an der Stelle dieses Beitrags. Lässt sich der Ton nicht
  // abspielen, läuft die Zeit weiter und ein Hinweis nennt den Grund. Zurück springt an den Anfang.
  import { IconButton, Progress, Alert, Tooltip } from '@designkatalog/dateiregie';
  import { formatTime, tonFuer, stelleImTon } from '@designkatalog/demo-content';

  /** @type {{ id: string, length?: number, phone?: boolean }} */
  let { id, length = 200, phone = false } = $props();

  let playing = $state(false);
  let position = $state(0);
  let note = $state('');
  /** @type {HTMLAudioElement | null} */
  let audio = null;

  $effect(() => {
    if (!playing) return;
    const ton = tonFuer('musik');
    let silent = !ton;
    if (ton) {
      audio ??= new Audio(ton.url);
      audio.currentTime = stelleImTon(id, position, ton.dauer);
      audio.play().catch((e) => {
        if (e?.name === 'AbortError') return;
        silent = true;
        note = 'Der Browser hat den Ton nicht freigegeben. Die Zeit läuft ohne Ton weiter.';
      });
    } else note = 'Für dieses Stück ist kein Ton hinterlegt. Die Zeit läuft ohne Ton weiter.';
    const timer = setInterval(() => {
      position = Math.min(length, position + 1);
      if (position >= length) {
        playing = false;
        position = 0;
      }
    }, 1000);
    return () => {
      clearInterval(timer);
      if (!silent) audio?.pause();
    };
  });

  $effect(() => () => audio?.pause());

  const size = $derived(phone ? 'lg' : 'md');
</script>

<div data-el="dateiregie/social-audio" class="grid gap-2 rounded-dr-r2 border border-dr-rand bg-dr-bereich p-2">
  <div class="grid grid-cols-[auto_auto_minmax(0,1fr)] items-center gap-2">
    <IconButton icon={playing ? 'pause' : 'play'} label={playing ? 'Anhalten' : 'Abspielen'} variant="primary" {size} onclick={() => (playing = !playing)} />
    <Tooltip text={position === 0 ? 'Steht schon am Anfang.' : 'An den Anfang'} reason={position === 0}>
      {#snippet children(attrs)}
        <IconButton icon="backward-step" label="An den Anfang" variant="quiet" {size} disabled={position === 0} onclick={() => (position = 0)} {...attrs} />
      {/snippet}
    </Tooltip>
    <div class="grid min-w-0 gap-1.5 pl-1">
      <div class="flex flex-wrap items-baseline justify-between gap-x-3">
        <span class="dr-klein dr-umbruch">Regentag, Hörprobe</span>
        <span class="dr-zahl text-dr-marke whitespace-nowrap text-dr-text-2">{formatTime(position)} / {formatTime(length)}</span>
      </div>
      <Progress value={(position / length) * 100} label="Gespielter Anteil" />
    </div>
  </div>
  {#if note}<Alert tone="warn" icon="triangle-exclamation">{note}</Alert>{/if}
</div>
