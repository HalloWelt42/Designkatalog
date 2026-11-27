<script>
  // mirage/hero-play-button - Glas-Abspielknopf (Vorgabe B13): runde Glasfläche mit feinem Ring und
  // Hintergrund-Unschärfe, darin ein Dreieck, das dauerhaft pendelt (0.6 s, power1.inOut, hin und her).
  // size="sm" 40 px am Video-Hinweis (Hover der Gruppe: größer, Dreieck limettengrün, dunkel violett),
  // size="lg" 64 px mittig auf der Vorschau am Telefon (Hover: Dreieck hellcyan).
  // Mit href ist der Knopf selbst ein Link, sonst Zierde innerhalb eines Links.
  import { loop } from '../effects/loop.js';
  import { PLAY } from './glyphs.js';

  /** @type {{ size?: 'sm' | 'lg', href?: string, label?: string, class?: string }} */
  let { size = 'sm', href, label = 'Video abspielen', class: className = '' } = $props();

  const looks = {
    sm: 'grid size-10 place-items-center rounded-full bg-black/20 text-white ring-1 ring-white/10 backdrop-blur-sm transition duration-300 ease-in-out will-change-transform group-hover:scale-110 group-hover:text-[#d4fd7d] dark:bg-slate-500/20 dark:group-hover:text-[#9c90f0]',
    lg: 'absolute top-1/2 right-1/2 grid size-16 translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/10 backdrop-blur-sm transition duration-300 ease-in-out will-change-transform group-hover:scale-110 group-hover:text-cyan-200',
  };
  const triangle = { sm: 'size-4', lg: 'size-7' };
  const swing = $derived({ to: { x: size === 'sm' ? 1 : 3 }, duration: 0.6, ease: 'power1.inOut', yoyo: true });
</script>

<svelte:element
  this={href ? 'a' : 'span'}
  {href}
  data-el="mirage/hero-play-button"
  class={[looks[size], href && 'focus-visible:ring-2 focus-visible:ring-cyan-400/70 focus-visible:outline-none', className]}
  aria-label={href ? label : undefined}
  aria-hidden={href ? undefined : 'true'}
>
  <svg class={triangle[size]} viewBox={PLAY.viewBox} fill="none" aria-hidden="true" use:loop={swing}>
    <path d={PLAY.d} fill="currentColor" />
  </svg>
</svelte:element>
