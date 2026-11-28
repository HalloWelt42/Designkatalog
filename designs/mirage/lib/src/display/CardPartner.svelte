<script>
  // mirage/card-partner - Partnerkarte mit Logo-Feld (C10): weiß 50 % (dunkel slate-950 30 %), hebt sich beim Überfahren
  // 2 px an, wird heller, Schatten gray-200 70 % und feiner Ring; dunkel Ring cloud 70 % ohne Schatten.
  // Ab lg Logo links und Text rechts. Tastaturfokus wie in der Vorlage (ring-2 blue-500 60 %).
  import LogoMark from './LogoMark.svelte';

  /**
   * @type {{ href?: string, title: string, logo?: import('svelte').Snippet, class?: string, children?: import('svelte').Snippet }}
   */
  let { href = '#', title, logo, class: className = '', children } = $props();
</script>

<a
  {href}
  data-el="mirage/card-partner"
  class={['h-full',
    'flex flex-col gap-x-6 gap-y-2 rounded-2xl bg-white/50 p-7 text-pretty transition duration-200 will-change-transform hover:bg-white/70 hover:shadow-lg hover:ring-1 hover:shadow-gray-200/70 hover:ring-black/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 motion-safe:hover:-translate-y-0.5 lg:flex-row lg:items-center lg:py-5 dark:bg-slate-950/30 dark:hover:bg-slate-950/80 dark:hover:shadow-transparent dark:hover:ring-cloud/70',
    className,
  ]}
>
  <div class="grid h-15 w-35 shrink-0 place-items-center text-gray-700 dark:text-gray-300">
    {#if logo}{@render logo()}{:else}<LogoMark label={title} />{/if}
  </div>
  <div class="flex flex-col gap-1 lg:flex-1">
    <div class="font-medium text-gray-800 dark:text-white">{title}</div>
    {#if children}<div class="text-sm text-gray-600 dark:text-zinc-400">{@render children()}</div>{/if}
  </div>
</a>
