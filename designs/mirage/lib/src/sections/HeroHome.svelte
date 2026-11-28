<script>
  // mirage/hero-home - Startseiten-Kopf (Vorgabe D1): eine große Karte mit Verlauf (hell #E0E5EB unten zu
  // #F9F9F9 oben, dunkel slate-950 zu slate-900) und feinem Ring. Oben die Bühne mit Geräte-Attrappe und
  // Funktions-Laufband (ab lg senkrecht links oben, darunter waagrecht über den Geräten), darunter Titel mit
  // Hervorhebungspille, Sternchen und Video-Hinweis (ab lg) sowie der Lead und die Video-Vorschau (unter lg).
  // Hinter allem: gedrehter Lichtkegel, zwei Lichtstrahlen-Bündel und zwei Leuchtflecken (smaragd, cyan).
  // Beim Laden: Titel gleitet 10 px von links ein (1 s, power1.out), Sternchen federt auf (back.out 1.4) und
  // dreht dauerhaft, Lead steigt 10 px auf (1 s, power2.out).
  import { reveal } from '../effects/reveal.js';
  import LightBeams from '../effects/LightBeams.svelte';
  import LightCone from '../effects/LightCone.svelte';
  import GlowBlob from '../effects/GlowBlob.svelte';
  import SparkleTwinkle from '../effects/SparkleTwinkle.svelte';
  import FeatureMarquee from './FeatureMarquee.svelte';
  import HeroDeviceStage from './HeroDeviceStage.svelte';
  import HeroVideoTeaser from './HeroVideoTeaser.svelte';
  import HeroVideoPreview from './HeroVideoPreview.svelte';

  /**
   * @type {{
   *   title: import('svelte').Snippet,
   *   lead?: import('svelte').Snippet,
   *   features?: Array<{ icon: string, label: string }>,
   *   windowTitle?: string,
   *   screen?: import('svelte').Snippet,
   *   video?: { href: string, kicker?: string, title?: string, label?: string } | null,
   *   class?: string
   * }}
   */
  let { title, lead, features = [], windowTitle, screen, video = null, class: className = '' } = $props();

  const uid = $props.id();
  const titleId = `${uid}-title`;
</script>

<section data-el="mirage/hero-home" class={className} aria-labelledby={titleId}>
  <div
    class="@container relative z-0 flex flex-col overflow-hidden rounded-2xl bg-gradient-to-t from-[#E0E5EB] to-[#F9F9F9] px-5 pt-8 pb-10 ring-1 ring-zinc-200/50 lg:px-10 lg:pt-10 lg:pb-17 xl:pt-13 2xl:px-15 dark:from-slate-950 dark:to-slate-900 dark:ring-slate-800"
  >
    <div class="relative -z-16 flex flex-col-reverse gap-7">
      <HeroDeviceStage {windowTitle} {screen} />
      {#if features.length}
        <!-- senkrecht nur, wenn die Kopfkarte selbst breit genug ist (Containerbreite statt Fensterbreite),
             sonst liegt das Laufband unter dem Laptop; darunter das waagrechte Laufband über den Geräten -->
        <FeatureMarquee
          items={features}
          orientation="vertical"
          class="absolute top-0 left-5 hidden @6xl:block @7xl:left-1/7"
        />
        <FeatureMarquee items={features} orientation="horizontal" class="z-1 block @6xl:hidden" />
      {/if}
    </div>

    <div class="mt-12 grid grid-cols-1 place-items-center text-center text-pretty">
      <div
        data-el="mirage/hero-title"
        class="relative text-xl font-bold text-gray-700 2xs:text-2xl xs:text-3xl lg:text-4xl 2xl:text-5xl dark:text-white"
        use:reveal={{ x: -10, duration: 1, ease: 'power1.out', trigger: 'load' }}
      >
        <h1 id={titleId}>{@render title()}</h1>
        <div class="absolute -top-4 -left-4" use:reveal={{ scale: 0, duration: 1, ease: 'back.out(1.4)', trigger: 'load' }}>
          <SparkleTwinkle motion="turn" class="size-4 text-gray-500" />
        </div>
        {#if video}
          <HeroVideoTeaser href={video.href} kicker={video.kicker} title={video.title} label={video.label} />
        {/if}
      </div>
      {#if lead}
        <p
          data-el="mirage/hero-lead"
          class="mx-auto mt-4 max-w-4xl text-center leading-relaxed text-gray-600 xs:mt-5 xs:text-lg 2xl:text-xl dark:text-zinc-400"
          use:reveal={{ y: 10, duration: 1, ease: 'power2.out', trigger: 'load' }}
        >
          {@render lead()}
        </p>
      {/if}
      {#if video}
        <HeroVideoPreview href={video.href} label={video.label} />
      {/if}
    </div>

    <LightCone />
    <LightBeams corner="top-right" />
    <LightBeams corner="bottom-left" />
    <GlowBlob tone="emerald" size={70} blur={100} class="-top-20 -right-20 -z-19" />
    <GlowBlob tone="cyan" size={100} blur={100} class="-bottom-50 -left-20 -z-20" />
  </div>
</section>
