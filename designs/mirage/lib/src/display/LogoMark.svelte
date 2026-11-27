<script>
  // mirage/logo-mark - neutrales Logo-Feld als Platzhalter (keine fremden Marken): Bildmarke als Rundquadrat mit Kürzel und
  // Wortbalken in currentColor. Für Partner-, Sponsor- und Markenkacheln.
  /** @type {{ label?: string, class?: string }} */
  let { label = 'Logo', class: className = '' } = $props();
  const short = $derived(label.slice(0, 1).toUpperCase());
</script>

<span data-el="mirage/logo-mark" role="img" aria-label={label} class={['inline-flex items-center gap-2', className]}>
  <span class="grid size-7 place-items-center rounded-lg bg-current" aria-hidden="true">
    <span class="text-sm font-bold text-white dark:text-night">{short}</span>
  </span>
  <span class="flex flex-col gap-1" aria-hidden="true">
    <span class="h-2 w-16 rounded-full bg-current opacity-80"></span>
    <span class="h-1.5 w-10 rounded-full bg-current opacity-40"></span>
  </span>
</span>
