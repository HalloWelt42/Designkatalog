<script>
  // mirage/hero-video-teaser - Video-Hinweis rechts oben am Startseiten-Titel (Vorgabe D3, ab lg).
  // Kette von links: Startpunkt (4 px mit 3 px Ring, federt beim Laden auf), gestrichelte Kurve (Muster 5 / 5,
  // die Striche wandern dauerhaft: stroke-dashoffset 0 -> 20 in 1.5 s linear), Glas-Abspielknopf, daneben
  // Überzeile, Titel und Vorschau. Gleitet beim Laden von rechts oben herein (1.5 s, circ.out).
  // Steht innerhalb eines relativ gesetzten Titels; Kurve und Punkt erben dessen Schriftfarbe.
  // Sichtbar ab lg und ab 57rem Breite des Startseiten-Kopfs (Behälter in mirage/hero-home, bei 100 % ab lg
  // immer erfüllt); bei großer Schrift fehlt sonst der Platz rechts neben dem Titel.
  import { reveal } from '../effects/reveal.js';
  import { loop } from '../effects/loop.js';
  import HeroPlayButton from './HeroPlayButton.svelte';
  import { CONNECTOR } from './glyphs.js';

  /** @type {{ href?: string, kicker?: string, title?: string, label?: string, class?: string }} */
  let { href = '#', kicker = '', title = '', label = 'Video abspielen', class: className = '' } = $props();

  const dashes = {
    keyframes: [{ strokeDashoffset: 0 }, { strokeDashoffset: 20 }],
    duration: 1.5,
    ease: 'linear',
    yoyo: false,
  };
</script>

<div
  data-el="mirage/hero-video-teaser"
  class={['group absolute -top-35 -right-65 hidden items-end gap-1 text-left lg:@min-[57rem]:flex 2xl:-top-39', className]}
  use:reveal={{ x: 10, y: -10, fade: false, duration: 1.5, ease: 'circ.out', trigger: 'load' }}
>
  <div class="relative top-0.5 -mr-6 flex items-end gap-1 2xl:-top-1">
    <div
      class="-mb-1.5 size-1 rounded-full bg-white ring-[3px] ring-black dark:bg-black/50 dark:ring-white"
      aria-hidden="true"
      use:reveal={{ scale: 0, fade: false, duration: 1, ease: 'back.out(1.4)', trigger: 'load' }}
    ></div>
    <svg width="94" height="41" viewBox={CONNECTOR.viewBox} fill="none" aria-hidden="true">
      <path d={CONNECTOR.d} stroke="currentColor" stroke-dasharray="5 5" use:loop={dashes} />
    </svg>
    <HeroPlayButton size="sm" {href} {label} class="relative -top-5" />
  </div>
  <div>
    {#if kicker}
      <div class="text-xs font-normal text-gray-600 2xl:text-sm dark:text-white/50">{kicker}</div>
    {/if}
    {#if title}
      <div class="text-sm font-medium">{title}</div>
    {/if}
    <a {href} tabindex="-1" aria-hidden="true" class="block">
      <div
        class="mt-2 aspect-[7/4] w-35 rounded-2xl bg-gradient-to-br from-cyan-200 via-slate-300 to-indigo-300 2xl:w-40 dark:from-cyan-900 dark:via-slate-800 dark:to-indigo-900"
      ></div>
    </a>
  </div>
</div>
