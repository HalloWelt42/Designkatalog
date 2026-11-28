<script>
  // dateiregie/mission-orbit - Bahnansicht: Erde, Mond und Transferellipse auf einem feinen Punktraster; der geflogene
  // Teil in Akzent, der Rest gestrichelt, die Sonde als Quadrat an ihrer Stelle. Darunter eine Legende mit Abständen.
  // Reines SVG mit Marken als Farben; die Lage folgt dem Abstand zur Erde.
  import { StatusLight } from '@designkatalog/dateiregie';
  import { reading, metricById } from '../lib/control.svelte.js';

  const W = 600;
  const H = 260;
  const cx = 300;
  const cy = 130;
  const a = 250;
  const b = 92;
  const earthX = cx - Math.sqrt(a * a - b * b);

  const point = (s) => {
    const t = Math.PI * (1 - s);
    return [cx + a * Math.cos(t), cy - b * Math.sin(t)];
  };
  const flown = $derived(
    Array.from({ length: 41 }, (_, i) => point((i / 40) * share))
      .map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`)
      .join(' '),
  );
  const probe = $derived(point(share));
  const alt = $derived(reading(metricById('alt')));
  // Lage auf der Bahn aus dem Abstand zur Erde, damit Bild und Legende dieselben Zahlen zeigen
  const share = $derived(Math.min(1, Math.max(0, alt.current / 384400)));
  const toMoon = $derived(Math.max(0, 384400 - alt.current));
</script>

<figure data-el="dateiregie/mission-orbit" class="m-0 grid min-w-0 gap-3">
  <svg viewBox="0 0 {W} {H}" role="img" aria-label="Transferbahn von der Erde zum Mond, Sonde bei {Math.round(share * 100)} Prozent" class="block h-auto w-full rounded-dr-r2 bg-dr-bereich">
    <defs>
      <pattern id="mission-raster" width="20" height="20" patternUnits="userSpaceOnUse">
        <circle cx="1" cy="1" r="1" fill="var(--dr-rand)" />
      </pattern>
    </defs>
    <rect width={W} height={H} fill="url(#mission-raster)" />
    <ellipse {cx} {cy} rx={a} ry={b} fill="none" stroke="var(--dr-rand-stark)" stroke-width="1.5" stroke-dasharray="5 6" />
    <path d={flown} fill="none" stroke="var(--dr-akzent)" stroke-width="3" stroke-linecap="round" />
    <circle cx={earthX} cy={cy} r="24" fill="var(--dr-info-weich)" stroke="var(--dr-info)" stroke-width="2" />
    <text x={earthX} y={cy + 52} text-anchor="middle" class="fill-dr-text-2 text-[18px] font-semibold">Erde</text>
    <circle cx={cx + a} cy={cy} r="11" fill="var(--dr-flaeche-2)" stroke="var(--dr-text-3)" stroke-width="2" />
    <text x={cx + a} y={cy + 38} text-anchor="middle" class="fill-dr-text-2 text-[18px] font-semibold">Mond</text>
    <rect x={probe[0] - 6} y={probe[1] - 6} width="12" height="12" rx="2" fill="var(--dr-akzent)" stroke="var(--dr-flaeche)" stroke-width="2" />
    <text x={probe[0] + 12} y={probe[1] - 14} text-anchor="start" class="fill-dr-akzent text-[18px] font-semibold">Lumen-3</text>
  </svg>
  <figcaption class="flex flex-wrap gap-x-5 gap-y-1 text-dr-marke text-dr-text-2">
    <StatusLight tone="info">Erde <span class="dr-zahl whitespace-nowrap text-dr-text">{alt.text} km</span></StatusLight>
    <StatusLight tone="aus">Mond <span class="dr-zahl whitespace-nowrap text-dr-text">{toMoon.toLocaleString('de-DE')} km</span></StatusLight>
    <StatusLight tone="gut">Weg zum Mond <span class="dr-zahl whitespace-nowrap text-dr-text">{Math.round(share * 100)} %</span></StatusLight>
  </figcaption>
</figure>
