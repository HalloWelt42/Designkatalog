<script>
  // mirage/promo-spotlight - großer Werbeblock (Vorgabe C6): Rahmen 4 px mit Ring, innen Verlauf
  // #F9F9F9 / weiß (dunkel slate-950 / slate-900) mit 40 px Rastergrund, drei treibenden Leuchtflecken
  // (violett, fuchsia, orange) und Eckwinkeln. Mittig Verlaufsmarke mit pochendem Sternchen, Titel in zwei
  // Zeilen (zweite als Verlaufsschrift), Text und dunkle Pille mit Pfeil.
  // frame="gradient" zeichnet den Rahmen als bunten Verlauf (in der Vorlage fehlt die Verlaufsklasse, daher
  // ist "plain" die getreue Fassung). Beim Hereinrollen wächst der Block (0.8 s, back.out 1.2), die Marke
  // federt mit Drehung auf (0.3 s später), Titel, Text und Knopf steigen nacheinander auf.
  import { reveal } from '../effects/reveal.js';
  import { loop } from '../effects/loop.js';
  import GridBackdrop from '../effects/GridBackdrop.svelte';
  import GlowBlob from '../effects/GlowBlob.svelte';
  import CornerFrame from '../effects/CornerFrame.svelte';
  import GradientText from '../effects/GradientText.svelte';
  import SparkleTwinkle from '../effects/SparkleTwinkle.svelte';
  import { ARROW } from './glyphs.js';

  /**
   * @type {{
   *   badge?: string,
   *   title: string,
   *   accent?: string,
   *   text?: string,
   *   action?: { label: string, href: string } | null,
   *   frame?: 'plain' | 'gradient',
   *   class?: string
   * }}
   */
  let { badge = '', title, accent = '', text = '', action = null, frame = 'plain', class: className = '' } = $props();

  const uid = $props.id();
  const headingId = `${uid}-title`;
</script>

<section
  data-el="mirage/promo-spotlight"
  class={[
    'relative z-0 h-full overflow-hidden rounded-2xl from-violet-600 via-fuchsia-500 to-orange-400 p-1 ring-1 ring-zinc-200/50 dark:ring-white/20',
    frame === 'gradient' && 'bg-gradient-to-br',
    className,
  ]}
  aria-labelledby={headingId}
  use:reveal={{ scale: 0.95, duration: 0.8, ease: 'back.out(1.2)' }}
>
  <div
    class="relative z-0 flex h-full flex-col items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#F9F9F9] via-white to-[#F9F9F9] px-6 py-12 text-center md:px-12 md:py-16 lg:py-20 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950"
  >
    <GridBackdrop variant="spotlight" />
    <GlowBlob tone="violet" size={60} blur={80} drift={{ x: 50, y: -30, duration: 8 }} class="-top-20 -left-20 -z-5" />
    <GlowBlob tone="fuchsia" size={60} blur={80} drift={{ x: -40, y: 20, duration: 6 }} class="-right-20 -bottom-20 -z-5" />
    <GlowBlob
      tone="orange"
      size={40}
      blur={60}
      drift={{ scale: 1.2, duration: 4 }}
      class="top-1/2 left-1/2 -z-5 -translate-x-1/2 -translate-y-1/2"
    />

    {#if badge}
      <div
        class="mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-1.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25"
        use:reveal={{ scale: 0, rotate: -10, fade: false, duration: 0.6, delay: 0.3, ease: 'back.out(2)' }}
      >
        <span class="inline-block" use:loop={{ to: { scale: 1.2 }, duration: 0.5, ease: 'power1.inOut' }}>
          <SparkleTwinkle class="size-4 text-white" />
        </span>
        {badge}
      </div>
    {/if}
    <h2
      id={headingId}
      class="max-w-full text-2xl font-semibold tracking-tight text-gray-800 xs:text-3xl sm:text-4xl dark:text-white"
      use:reveal={{ y: 30, duration: 0.8, delay: 0.2, ease: 'power3.out' }}
    >
      <span class="block">{title}</span>
      {#if accent}<GradientText as="span" tone="spotlight" class="block pb-1">{accent}</GradientText>{/if}
    </h2>
    {#if text}
      <p
        class="mx-auto mt-4 max-w-[min(42rem,100%)] text-lg text-gray-600 sm:text-xl md:mt-6 md:text-2xl dark:text-slate-300"
        use:reveal={{ y: 20, duration: 0.8, delay: 0.4, ease: 'power2.out' }}
      >
        {text}
      </p>
    {/if}
    {#if action}
      <div class="mt-8 md:mt-10" use:reveal={{ y: 20, duration: 0.6, delay: 0.7, ease: 'power2.out' }}>
        <a
          href={action.href}
          class="group inline-flex items-center gap-2 rounded-full bg-gray-900 px-4 py-2 text-sm font-medium text-white transition duration-300 hover:bg-gray-800 focus-visible:ring-2 focus-visible:ring-violet-400/70 focus-visible:ring-offset-2 focus-visible:outline-none dark:bg-white dark:text-slate-900 dark:hover:bg-gray-100 dark:focus-visible:ring-offset-slate-900"
        >
          {action.label}
          <svg class="size-4 transition duration-300 group-hover:translate-x-1" viewBox={ARROW.viewBox} fill="none" aria-hidden="true">
            <path d={ARROW.d} stroke="currentColor" stroke-width={ARROW.stroke} stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </a>
      </div>
    {/if}
    <CornerFrame />
  </div>
</section>
