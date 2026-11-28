<script>
  // Kopfbereich für Unterseiten (Vorgabe D9), zentriert.
  // mirage/page-hero - Icon-Kachel mit Verlauf (80 px, Rundung 16 px, Schatten), Titel 36 / 48 / 60 px aus
  //   normalem Teil, Akzentwort (hell #99ceb2, dunkel indigo-500) und fettem Teil, Lead 18 px, zwei Knöpfe
  //   (ab sm nebeneinander, je höchstens 224 px). Beim Hereinrollen: Titel von links, Lead von rechts
  //   (0.7 s, easeOut), Knöpfe steigen gestaffelt auf (0.7 s, backOut, 0.2 s).
  // mirage/page-hero-gradient - Verlaufstitel in zwei Zeilen (48 / 60 px, eng gesetzt), darunter Farbleiter
  //   und Lead; dahinter ein weicher Leuchtfleck. Titel fällt 10 px herein, Lead steigt auf (0.7 s, power2.out).
  import Icon from '../icons/Icon.svelte';
  import { reveal } from '../effects/reveal.js';
  import GlowBlob from '../effects/GlowBlob.svelte';
  import GradientText from '../effects/GradientText.svelte';
  import ColorLadder from '../effects/ColorLadder.svelte';
  import { ARROW } from './glyphs.js';

  /**
   * @typedef {{ label: string, href: string }} Action
   * @type {{
   *   variant?: 'default' | 'gradient',
   *   icon?: string,
   *   tile?: 'indigo' | 'amber',
   *   title?: string,
   *   accent?: string,
   *   strong?: string,
   *   lines?: [string, string],
   *   tone?: 'blue' | 'purple',
   *   lead?: string,
   *   primary?: Action,
   *   secondary?: Action,
   *   glow?: 'soft-blue' | 'soft-purple' | 'slate' | null,
   *   class?: string,
   *   children?: import('svelte').Snippet
   * }}
   */
  let {
    variant = 'default',
    icon = '',
    tile = 'indigo',
    title = '',
    accent = '',
    strong = '',
    lines = ['', ''],
    tone = 'blue',
    lead = '',
    primary,
    secondary,
    glow = null,
    class: className = '',
    children,
  } = $props();

  const tiles = {
    indigo: 'from-indigo-500 to-purple-600',
    amber: 'from-amber-400 to-orange-500',
  };
  const ladders = { blue: 'cool', purple: 'warm' };
  const glowBlur = { 'soft-blue': '3xl', 'soft-purple': '3xl', slate: 150 };
</script>

{#snippet backdrop()}
  {#if glow}
    <GlowBlob tone={glow} size={60} blur={glowBlur[glow]} class="top-0 right-1/2 -z-30 translate-x-1/2 md:w-80" />
  {/if}
{/snippet}

{#if variant === 'gradient'}
  <header data-el="mirage/page-hero-gradient" class={['relative z-10 grid grid-cols-1 place-items-center', className]}>
    {@render backdrop()}
    <h1 class="text-center font-bold" use:reveal={{ y: -10, duration: 0.7, ease: 'power2.out' }}>
      <div class="relative">
        <GradientText as="span" tone="ink" class="text-5xl tracking-tighter sm:text-6xl">{lines[0]}</GradientText>
      </div>
      <div class="flex items-center justify-center gap-2">
        <GradientText as="span" {tone} class="text-5xl tracking-tighter sm:text-6xl">{lines[1]}</GradientText>
      </div>
    </h1>
    <ColorLadder tone={ladders[tone]} class="mt-5" />
    {#if lead}
      <p
        class="mx-auto mt-5 max-w-2xl text-center text-base/relaxed text-gray-600 sm:text-lg/relaxed dark:text-gray-400"
        use:reveal={{ y: 10, duration: 0.7, ease: 'power2.out' }}
      >
        {lead}
      </p>
    {/if}
    {@render children?.()}
  </header>
{:else}
  <header data-el="mirage/page-hero" class={['relative isolate grid grid-cols-1 place-items-center text-center', className]}>
    {@render backdrop()}
    {#if icon}
      <div use:reveal={{ scale: 0.9, duration: 0.5, ease: 'easeOut' }}>
        <div class={['mx-auto grid size-20 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg', tiles[tile]]}>
          <Icon name={icon} class="text-4xl" />
        </div>
      </div>
    {/if}
    <h1 class="mt-6 text-4xl md:text-5xl lg:text-6xl" use:reveal={{ x: -10, duration: 0.7, ease: 'easeOut' }}>
      {title}
      {#if accent}<span class="-mx-1.5 text-[#99ceb2] dark:text-indigo-500">{accent}</span>{/if}
      {#if strong}<span class="font-bold">{strong}</span>{/if}
    </h1>
    {#if lead}
      <p class="mx-auto mt-6 max-w-3xl text-lg text-gray-600 dark:text-zinc-400" use:reveal={{ x: 10, duration: 0.7, ease: 'easeOut' }}>
        {lead}
      </p>
    {/if}
    {#if primary || secondary}
      <div
        class="mt-8 flex w-full flex-col items-center justify-center gap-4 sm:flex-row"
        use:reveal={{ targets: 'children', y: 10, duration: 0.7, ease: 'backOut', stagger: 0.2 }}
      >
        {#if primary}
          <div class="w-full max-w-56">
            <a
              href={primary.href}
              class="group flex items-center justify-center gap-2.5 rounded-xl bg-zinc-800 px-6 py-4 text-white transition duration-200 hover:bg-zinc-900 focus-visible:ring-2 focus-visible:ring-indigo-400/70 focus-visible:ring-offset-2 focus-visible:outline-none dark:bg-indigo-700/80 dark:hover:bg-indigo-900 dark:focus-visible:ring-offset-night"
            >
              {primary.label}
              <svg class="size-3.5 transition duration-200 will-change-transform group-hover:translate-x-1" viewBox={ARROW.viewBox} fill="none" aria-hidden="true">
                <path d={ARROW.d} stroke="currentColor" stroke-width={ARROW.stroke} stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
          </div>
        {/if}
        {#if secondary}
          <div class="w-full max-w-56">
            <a
              href={secondary.href}
              class="flex items-center justify-center gap-2.5 rounded-xl bg-gray-200 px-6 py-4 text-gray-800 transition duration-200 hover:bg-gray-300/80 focus-visible:ring-2 focus-visible:ring-indigo-400/70 focus-visible:ring-offset-2 focus-visible:outline-none dark:bg-slate-700/30 dark:text-white dark:hover:bg-slate-700/40 dark:focus-visible:ring-offset-night"
            >
              {secondary.label}
            </a>
          </div>
        {/if}
      </div>
    {/if}
    {@render children?.()}
  </header>
{/if}
