<script>
  // mirage/glow-blob - Leuchtfleck: runde, stark weichgezeichnete Farbfläche hinter dem Inhalt (Vorgabe 6.1).
  // tone wählt die Farbe (hell und dunkel), size und blur die Größe und Unschärfe, class die Lage und Ebene.
  // drift lässt den Fleck endlos hin und her treiben (sine.inOut wie in der Vorlage).
  import { loop } from './loop.js';

  /**
   * @type {{
   *   tone?: 'emerald' | 'cyan' | 'violet' | 'fuchsia' | 'orange' | 'blue' | 'sky' | 'purple' | 'soft-blue' | 'soft-purple' | 'slate' | 'white',
   *   size?: 32 | 40 | 60 | 70 | 100,
   *   blur?: 'xl' | '2xl' | '3xl' | 40 | 50 | 60 | 80 | 100 | 150,
   *   drift?: { x?: number, y?: number, scale?: number, duration?: number } | null,
   *   class?: string
   * }}
   */
  let { tone = 'emerald', size = 60, blur = 100, drift = null, class: placement = '' } = $props();

  const tones = {
    emerald: 'bg-emerald-100 dark:bg-emerald-500/20',
    cyan: 'bg-cyan-100 dark:bg-cyan-500/20',
    violet: 'bg-violet-500/30',
    fuchsia: 'bg-fuchsia-500/30',
    orange: 'bg-orange-500/20',
    blue: 'bg-blue-500/20',
    sky: 'bg-sky-500/20',
    purple: 'bg-purple-500/15',
    'soft-blue': 'bg-blue-100/70 dark:bg-slate-500/30',
    'soft-purple': 'bg-purple-100/70 dark:bg-slate-500/30',
    slate: 'dark:bg-slate-500/50',
    white: 'bg-white dark:bg-white/15',
  };
  const sizes = { 32: 'size-32', 40: 'size-40', 60: 'size-60', 70: 'size-70', 100: 'size-100' };
  const blurs = {
    xl: 'blur-xl',
    '2xl': 'blur-2xl',
    '3xl': 'blur-3xl',
    40: 'blur-[40px]',
    50: 'blur-[50px]',
    60: 'blur-[60px]',
    80: 'blur-[80px]',
    100: 'blur-[100px]',
    150: 'blur-[150px]',
  };

  const motion = $derived(
    drift
      ? { to: { x: drift.x, y: drift.y, scale: drift.scale }, duration: drift.duration ?? 5, ease: 'sine.inOut', yoyo: true }
      : { enabled: false },
  );
</script>

<div
  data-el="mirage/glow-blob"
  class={['pointer-events-none absolute rounded-full', tones[tone], sizes[size], blurs[blur], placement]}
  aria-hidden="true"
  use:loop={motion}
></div>
