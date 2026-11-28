<script>
  // mirage/hero-video-preview - Video-Vorschau unter dem Lead auf schmalen Breiten (Vorgabe D5, unter lg):
  // Vorschaufläche 350 px mit 16 px Rundung, mittig der große Glas-Abspielknopf. Das Bild ist eine Verlaufsfläche.
  import HeroPlayButton from './HeroPlayButton.svelte';

  /** @type {{ href?: string, label?: string, class?: string }} */
  let { href = '#', label = 'Video abspielen', class: className = '' } = $props();
</script>

<div data-el="mirage/hero-video-preview" class={['mt-6 grid grid-cols-1 place-items-center lg:hidden', className]}>
  <a
    {href}
    class="group relative max-w-full rounded-2xl focus-visible:ring-2 focus-visible:ring-cyan-400/70 focus-visible:outline-none"
    aria-label={label}
  >
    <HeroPlayButton size="lg" />
    <div
      class="aspect-[7/4] w-87.5 max-w-full rounded-2xl bg-gradient-to-br from-cyan-200 via-slate-300 to-indigo-300 dark:from-cyan-900 dark:via-slate-800 dark:to-indigo-900"
    ></div>
  </a>
</div>
