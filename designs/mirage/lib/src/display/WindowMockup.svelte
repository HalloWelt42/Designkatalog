<script>
  // mirage/window-mockup - Fensterattrappe (C30): Ring #333333 (dunkel gray-500), Titelleiste 32 px mit drei
  // Ampelpunkten und mittigem Titel, Inhalt weiß 50 % (dunkel slate-950 80 %), Schrift 12 px.
  /** @type {{ title?: string, class?: string, children?: import('svelte').Snippet }} */
  let { title = '', class: className = '', children } = $props();
</script>

<div data-el="mirage/window-mockup" class={['mx-auto w-full max-w-125 overflow-hidden rounded-xl ring-1 ring-ink-line dark:ring-gray-500', className]}>
  <div class="relative flex h-8 items-center gap-1.5 bg-gray-300/70 px-3 dark:bg-gray-700">
    <span class="size-2 rounded-full bg-red-400"></span>
    <span class="size-2 rounded-full bg-amber-400"></span>
    <span class="size-2 rounded-full bg-green-400"></span>
    {#if title}<span class="absolute inset-x-0 text-center text-xs text-gray-600 dark:text-zinc-300">{title}</span>{/if}
  </div>
  <div class="flex flex-col gap-3 bg-white/50 p-4 text-xs dark:bg-slate-950/80">
    {@render children?.()}
  </div>
</div>
