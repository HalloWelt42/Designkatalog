<script>
  // strukturblick/social-audio - Tonstück im Beitrag: Abspieltaste, Wellenform als Säulen (gespielter Teil im Akzent),
  // laufende Zeit und Länge in Mono. Spielt die gemeinsame Musikdemo an der Stelle dieses Beitrags; lässt sich der Ton
  // nicht abspielen, läuft die Zeit weiter und ein Hinweis nennt den Grund.
  import { IconButton, ColumnBars } from '@designkatalog/strukturblick';
  import { waveform, formatTime, tonFuer, stelleImTon } from '@designkatalog/demo-content';

  /** @type {{ id: string, length?: number }} */
  let { id, length = 238 } = $props();

  const bars = $derived(waveform(id, 48));
  let playing = $state(false);
  let position = $state(0);
  let note = $state('');
  /** @type {HTMLAudioElement | null} */
  let audio = null;

  const played = $derived(Math.floor((position / length) * bars.length));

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
        note = 'Der Browser hat den Ton nicht freigegeben, die Zeit läuft ohne Ton.';
      });
    } else note = 'Kein Ton vorhanden, die Zeit läuft ohne Ton.';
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
</script>

<div data-el="strukturblick/social-audio" class="flex items-center gap-3 bg-sb-panel-2 p-2 sb-erhaben-flach">
  <IconButton icon={playing ? 'pause' : 'play'} label={playing ? 'Anhalten' : 'Abspielen'} variant="primary" size="lg" onclick={() => (playing = !playing)} />
  <div class="flex min-w-0 flex-1 flex-col gap-1">
    <ColumnBars values={bars} active={played > 0 ? [0, played - 1] : [-1, -1]} size="lg" label="Wellenform" />
    <div class="flex justify-between font-sb-mono text-sb-marke whitespace-nowrap text-sb-text-3">
      <span>{formatTime(position)}</span><span>{formatTime(length)}</span>
    </div>
    {#if note}<p class="m-0 text-sb-marke text-sb-warn">{note}</p>{/if}
  </div>
</div>
