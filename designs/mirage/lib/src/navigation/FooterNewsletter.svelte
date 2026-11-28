<script>
  // mirage/footer-newsletter - Newsletter-Taste der Fußleiste (A12): hellblaue Kachel (dunkel Mirage) mit
  // Cyan-Leuchtfleck hinter dem Icon, links Icon mit Unterschrift, rechts Text, ganz rechts ein Pfeil,
  // der wie eine Feder hin und her pendelt. Beim Überfahren kräftiger Grund und Ring, Text rückt nach rechts.
  import Icon from '../icons/Icon.svelte';
  import { FOCUS_RING } from '../overlays/classes.js';
  import NavArrow from './NavArrow.svelte';

  /** @type {{ label?: string, icon?: string, onclick?: () => void, class?: string, children: import('svelte').Snippet }} */
  let { label = 'Newsletter', icon = 'envelope-open-text', onclick, class: className = '', children } = $props();
</script>

<button
  type="button"
  data-el="mirage/footer-newsletter"
  class={[
    'group relative z-0 flex max-w-105 items-center gap-6 overflow-hidden rounded-2xl bg-cyan-50/50 py-5 pr-7 pl-6 text-left ring-1 ring-black/5 transition duration-300 ease-in-out hover:bg-cyan-50 hover:ring-black/10 dark:bg-mirage dark:hover:bg-haiti dark:hover:ring-cloud',
    FOCUS_RING,
    className,
  ]}
  {onclick}
>
  <div class="absolute top-1/2 left-3 -z-10 size-16 -translate-y-1/2 rounded-full bg-cyan-400/60 blur-2xl" aria-hidden="true"></div>
  <div class="flex flex-wrap items-center gap-5 text-sm">
    <div class="flex flex-col items-center gap-2">
      <span class="grid size-7 place-items-center" aria-hidden="true"><Icon name={icon} class="text-[1.5rem]" /></span>
      <span class="transition duration-300 will-change-transform group-hover:scale-105">{label}</span>
    </div>
    <p class="grow basis-0 leading-relaxed opacity-70 transition duration-300 will-change-transform group-hover:translate-x-0.5">
      {@render children()}
    </p>
  </div>
  <span class="swing" aria-hidden="true"><NavArrow class="size-4" /></span>
</button>

<style>
  /* Feder (stiffness 100, damping 20): etwa 0.7 s je Richtung, ohne Überschwingen, endlos hin und her */
  .swing {
    display: inline-flex;
    flex-shrink: 0;
  }
  @media (prefers-reduced-motion: no-preference) {
    .swing {
      animation: mirage-footer-swing 0.7s cubic-bezier(0, 0, 0.58, 1) infinite alternate;
    }
  }
  @keyframes mirage-footer-swing {
    from {
      translate: 0 0;
    }
    to {
      translate: 10px 0;
    }
  }
</style>
