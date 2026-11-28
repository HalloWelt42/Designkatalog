<script>
  // strukturblick/mission-orbit - Bahnansicht: Erde, Mondbahn und Mond, die Transferellipse mit dem geflogenen Teil
  // im Akzent und die Sonde an ihrer Stelle. Die Lage folgt der Missionszeit. Darunter Legende mit Abständen in Mono.
  // Zeichnung auf dem Punktraster der Leinwand; Beschriftungen stehen in HTML, damit sie mit der Schrift wachsen.
  import { reading, currentPhase, metricById } from '../lib/control.svelte.js';

  /** @type {{ large?: boolean }} */
  let { large = false } = $props();

  const cx = 300;
  const cy = 160;
  const rx = 215;
  const ry = 105;
  const { share: rawShare } = $derived(currentPhase());
  const s = $derived(Math.min(1, Math.max(0, rawShare / 100)));
  const point = (t) => [cx - rx * Math.cos(Math.PI * t), cy - ry * Math.sin(Math.PI * t)];
  const path = (from, to) => {
    const pts = [];
    for (let i = 0; i <= 48; i++) pts.push(point(from + ((to - from) * i) / 48).map((v) => v.toFixed(1)).join(','));
    return `M${pts.join(' L')}`;
  };
  const craft = $derived(point(s));
  const alt = $derived(reading(metricById('alt')).current);
  const toMoon = $derived(384400 - alt);
  const km = (v) => `${Math.round(v).toLocaleString('de-DE')} km`;
</script>

<figure data-el="strukturblick/mission-orbit" class="m-0 flex flex-col gap-2">
  <div class={['bg-sb-eingabe sb-mulde sb-punktraster', large ? 'aspect-[2/1]' : 'aspect-[2/1] max-h-72']}>
    <svg viewBox="0 0 600 300" class="block h-full w-full" role="img" aria-label="Transferbahn von der Erde zum Mond, Sonde bei {Math.round(s * 100)} Prozent">
      <circle cx={cx - rx} cy={cy} r={2 * rx} fill="none" stroke="var(--sb-rand-2)" stroke-width="1" stroke-dasharray="3 6" />
      <path d={path(0, 1)} fill="none" stroke="var(--sb-rand-2)" stroke-width="2" stroke-dasharray="6 6" />
      <path d={path(0, s)} fill="none" stroke="var(--sb-akzent-flaeche)" stroke-width="3" />
      <circle cx={cx - rx} cy={cy} r="30" fill="var(--sb-typ-objekt)" />
      <circle cx={cx - rx - 8} cy={cy - 10} r="9" fill="var(--sb-typ-text)" opacity="0.8" />
      <circle cx={cx + rx} cy={cy} r="13" fill="var(--sb-text-3)" />
      <circle cx={craft[0]} cy={craft[1]} r="12" fill="var(--sb-akzent-flaeche)" opacity="0.25" />
      <rect x={craft[0] - 5} y={craft[1] - 5} width="10" height="10" fill="var(--sb-akzent)" />
    </svg>
  </div>
  <figcaption class="flex flex-wrap gap-x-4 gap-y-1 text-sb-klein text-sb-text-2">
    <span class="flex items-center gap-1.5"><span class="inline-block size-2.5 bg-sb-typ-objekt"></span> Erde <span class="font-sb-mono whitespace-nowrap text-sb-text-1">{km(alt)}</span></span>
    <span class="flex items-center gap-1.5"><span class="inline-block size-2.5 bg-sb-text-3"></span> Mond <span class="font-sb-mono whitespace-nowrap text-sb-text-1">{km(toMoon)}</span></span>
    <span class="flex items-center gap-1.5"><span class="inline-block size-2.5 bg-sb-akzent"></span> Sonde <span class="font-sb-mono whitespace-nowrap text-sb-text-1">{Math.round(s * 100)} %</span> der Transferbahn</span>
  </figcaption>
</figure>
