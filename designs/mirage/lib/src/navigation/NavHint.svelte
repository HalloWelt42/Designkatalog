<script>
  // mirage/nav-hint - Hinweis in der Kopfleiste (A6): grauer Text mit Pfeil, der einmal pro Sekunde
  // nach rechts stupst (bounce-x, nur ohne Wunsch nach reduzierter Bewegung). desktopOnly zeigt ihn erst ab lg.
  import NavArrow from './NavArrow.svelte';

  /** @type {{ desktopOnly?: boolean, class?: string, children: import('svelte').Snippet }} */
  let { desktopOnly = false, class: className = '', children } = $props();
</script>

<span
  data-el="mirage/nav-hint"
  class={[
    'items-center gap-1.5 text-sm font-medium text-gray-600 motion-safe:animate-bounce-x dark:text-zinc-400',
    desktopOnly ? 'hidden lg:inline-flex' : 'inline-flex',
    className,
  ]}
>
  {@render children()}
  <NavArrow class="size-3" />
</span>
