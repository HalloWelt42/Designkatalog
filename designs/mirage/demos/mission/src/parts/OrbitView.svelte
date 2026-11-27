<script>
  // Bahn-Grafik als eigene SVG: Erde im Brennpunkt der Transferellipse, Mondbahn als Strichelbogen, Mond am
  // Apogäum, Markierung der nächsten Bahnkorrektur und die Sonde als leuchtender Punkt mit Schweif. Die Sonde
  // läuft zeitgerafft nach dem Keplerschen Gesetz (nahe der Erde schnell, am Apogäum langsam). Bei reduzierter
  // Bewegung springt sie nur einmal je Sekunde weiter und der Puls ruht.
  import { Badge, Icon } from '@designkatalog/mirage';
  import { seeded } from '@designkatalog/demo-content';
  import { missionState } from '../lib/mission.svelte.js';
  import { theme, motion } from '../lib/theme.svelte.js';
  import { formatValue } from '../data.js';

  /** @type {{ id?: string, class?: string }} */
  let { id = 'bahn', class: className = '' } = $props();

  // Geometrie (Einheiten der viewBox 640 x 360)
  const earth = { x: 150, y: 190, r: 28 };
  const a = 232;
  const b = 118;
  const c = Math.sqrt(a * a - b * b);
  const e = c / a;
  const center = { x: earth.x + c, y: earth.y };
  const moon = { x: center.x + a + 14, y: earth.y - 16, r: 12 };
  const moonOrbit = Math.hypot(moon.x - earth.x, moon.y - earth.y);
  const PERIOD = 90; // Sekunden je Umlauf in der Raffung
  const EVENT_E = 2.25; // Lage der Bahnkorrektur auf der Ellipse

  /** Exzentrische Anomalie aus der mittleren (Newton-Verfahren) */
  function eccentric(mean) {
    let E = mean;
    for (let i = 0; i < 6; i++) E -= (E - e * Math.sin(E) - mean) / (1 - e * Math.cos(E));
    return E;
  }
  // E = 0 ist das Perigäum links an der Erde, die Sonde läuft oben herum zum Mond
  const pointAt = (E) => ({ x: center.x - a * Math.cos(E), y: center.y - b * Math.sin(E) });

  let seconds = $state(0);
  $effect(() => {
    const started = performance.now();
    if (motion.reduced) {
      const timer = setInterval(() => (seconds = (performance.now() - started) / 1000), 1000);
      return () => clearInterval(timer);
    }
    let frame = requestAnimationFrame(function tick(now) {
      seconds = (now - started) / 1000;
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  });

  const mean = $derived((((seconds + PERIOD * 0.08) % PERIOD) / PERIOD) * 2 * Math.PI);
  const craft = $derived(pointAt(eccentric(mean)));
  const trail = $derived(
    Array.from({ length: 28 }, (_, i) => {
      const back = (mean - (i + 1) * 0.035 + 2 * Math.PI) % (2 * Math.PI);
      return pointAt(eccentric(back));
    }),
  );
  const orbitShare = $derived(Math.round((mean / (2 * Math.PI)) * 100));
  const eventPoint = pointAt(EVENT_E);

  // Sternfeld fest aus einer Kennung
  const rnd = seeded('lumen-3-sterne');
  const stars = Array.from({ length: 70 }, () => ({ x: rnd() * 640, y: rnd() * 360, r: rnd() * 1.1 + 0.3, o: rnd() * 0.6 + 0.2 }));

  const colors = $derived(
    theme.dark
      ? { earthIn: '#53eafd', earthOut: '#155dfc', moonIn: '#e5e7eb', moonOut: '#6a7282', craft: '#a2fd00', glow: '#a2fd00' }
      : { earthIn: '#74d4ff', earthOut: '#2b7fff', moonIn: '#f3f4f6', moonOut: '#99a1af', craft: '#7f22fe', glow: '#a684ff' },
  );

  const alt = $derived(missionState.reading('alt'));
  const vel = $derived(missionState.reading('vel'));
  const uid = $props.id();
</script>

<section
  data-el="mirage/mission-orbit"
  {id}
  aria-labelledby="{uid}-title"
  class={['relative flex scroll-mt-24 flex-col overflow-hidden rounded-2xl bg-gray-100 ring-1 ring-black/5 dark:bg-[#070a1c] dark:ring-white/10', className]}
>
  <div class="flex flex-wrap items-center justify-between gap-2 px-5 pt-5">
    <h2 id="{uid}-title" class="flex items-center gap-2 font-semibold text-gray-900 dark:text-white">
      <Icon name="route" class="text-[0.85rem] text-cyan-600 dark:text-cyan-400" /> Bahn
    </h2>
    <Badge variant="neutral">Darstellung zeitgerafft</Badge>
  </div>

  <div class="relative min-h-0 grow px-2">
    <svg viewBox="0 0 640 360" class="block h-full w-full" role="img" aria-label="Transferbahn von der Erde zum Mond, Sonde bei {orbitShare} Prozent des Umlaufs">
      <defs>
        <radialGradient id="{uid}-earth" cx="35%" cy="35%" r="75%">
          <stop offset="0%" stop-color={colors.earthIn} />
          <stop offset="100%" stop-color={colors.earthOut} />
        </radialGradient>
        <radialGradient id="{uid}-moon" cx="35%" cy="35%" r="75%">
          <stop offset="0%" stop-color={colors.moonIn} />
          <stop offset="100%" stop-color={colors.moonOut} />
        </radialGradient>
        <filter id="{uid}-blur" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="6" /></filter>
        <pattern id="{uid}-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" class="stroke-black/[0.06] dark:stroke-white/[0.05]" stroke-width="1" />
        </pattern>
      </defs>

      <rect width="640" height="360" fill="url(#{uid}-grid)" />
      <g class="hidden dark:block">
        {#each stars as star, i (i)}
          <circle cx={star.x} cy={star.y} r={star.r} fill="white" opacity={star.o} />
        {/each}
      </g>

      <!-- Mondbahn -->
      <circle cx={earth.x} cy={earth.y} r={moonOrbit} fill="none" stroke-width="1" stroke-dasharray="2 6" class="stroke-gray-400/70 dark:stroke-white/20" />
      <!-- Transferellipse -->
      <ellipse cx={center.x} cy={center.y} rx={a} ry={b} fill="none" stroke-width="1.5" stroke-dasharray="6 6" class="stroke-cyan-600/40 dark:stroke-cyan-400/35" />

      <!-- Schweif -->
      {#each trail as point, i (i)}
        {@const prev = i === 0 ? craft : trail[i - 1]}
        <line x1={prev.x} y1={prev.y} x2={point.x} y2={point.y} stroke={colors.craft} stroke-width="2.5" stroke-linecap="round" opacity={0.75 * (1 - i / trail.length)} />
      {/each}

      <!-- Erde mit Atmosphäre -->
      <circle cx={earth.x} cy={earth.y} r={earth.r + 9} class="fill-cyan-400/15 dark:fill-cyan-400/10" />
      <circle cx={earth.x} cy={earth.y} r={earth.r} fill="url(#{uid}-earth)" />
      <text x={earth.x} y={earth.y + earth.r + 24} text-anchor="middle" class="fill-gray-600 text-[12px] font-medium dark:fill-zinc-400">Erde</text>

      <!-- Mond -->
      <circle cx={moon.x} cy={moon.y} r={moon.r} fill="url(#{uid}-moon)" />
      <text x={moon.x} y={moon.y - moon.r - 10} text-anchor="middle" class="fill-gray-600 text-[12px] font-medium dark:fill-zinc-400">Mond</text>

      <!-- Bahnpunkte -->
      <text x={center.x - a - 6} y={earth.y - 44} text-anchor="middle" class="fill-gray-500 text-[10px] dark:fill-gray-500">Perigäum</text>
      <text x={center.x + a - 30} y={earth.y + 30} text-anchor="middle" class="fill-gray-500 text-[10px] dark:fill-gray-500">Apogäum</text>

      <!-- nächste Bahnkorrektur -->
      <g transform="translate({eventPoint.x} {eventPoint.y})">
        <rect x="-5" y="-5" width="10" height="10" transform="rotate(45)" class="fill-amber-400 stroke-white dark:stroke-night" stroke-width="2" />
        <text y="-14" text-anchor="middle" class="fill-amber-700 text-[11px] font-medium dark:fill-amber-300">{missionState.upcoming.find((e) => e.id === 'e3')?.title ?? 'Bahnkorrektur'}</text>
      </g>

      <!-- Sonde -->
      <circle cx={craft.x} cy={craft.y} r="11" fill={colors.glow} opacity="0.55" filter="url(#{uid}-blur)" />
      {#if !motion.reduced}
        <circle cx={craft.x} cy={craft.y} r="6" fill="none" stroke={colors.craft} stroke-width="1.5" class="pulse" />
      {/if}
      <circle cx={craft.x} cy={craft.y} r="4.5" fill={colors.craft} class="stroke-white dark:stroke-night" stroke-width="1.5" />
    </svg>
  </div>

  <dl class="grid grid-cols-3 gap-2 border-t border-black/5 px-5 py-4 text-sm dark:border-white/10">
    <div>
      <dt class="text-xs text-gray-500 dark:text-gray-400">Höhe</dt>
      <dd class="font-mono font-semibold text-gray-900 tabular-nums dark:text-white">{formatValue(alt, alt.current)} km</dd>
    </div>
    <div>
      <dt class="text-xs text-gray-500 dark:text-gray-400">Geschwindigkeit</dt>
      <dd class="font-mono font-semibold text-gray-900 tabular-nums dark:text-white">{formatValue(vel, vel.current)} km/s</dd>
    </div>
    <div>
      <dt class="text-xs text-gray-500 dark:text-gray-400">Umlauf im Bild</dt>
      <dd class="font-mono font-semibold text-gray-900 tabular-nums dark:text-white">{orbitShare} %</dd>
    </div>
  </dl>
</section>

<style>
  /* Puls um die Sonde: Ring wächst und blendet aus */
  .pulse {
    transform-box: fill-box;
    transform-origin: center;
    animation: orbit-pulse 1.8s cubic-bezier(0, 0, 0.2, 1) infinite;
  }
  @keyframes orbit-pulse {
    from {
      transform: scale(1);
      opacity: 0.9;
    }
    to {
      transform: scale(3);
      opacity: 0;
    }
  }
</style>
