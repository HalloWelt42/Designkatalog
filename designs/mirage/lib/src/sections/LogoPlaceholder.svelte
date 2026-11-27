<script>
  // mirage/logo-placeholder - neutrales Platzhalter-Logo: eigene abstrakte Bildmarke (24 px, currentColor)
  // mit Namenszug. Formen: orbit, stack, wave, hex, spark, bars. Hell schwarz, dunkel weiß.
  /** @type {{ name: string, shape?: 'orbit' | 'stack' | 'wave' | 'hex' | 'spark' | 'bars', class?: string }} */
  let { name, shape = 'orbit', class: className = '' } = $props();
</script>

<span data-el="mirage/logo-placeholder" class={['inline-flex h-6 items-center gap-2 text-black dark:text-white', className]}>
  <svg class="size-6 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    {#if shape === 'orbit'}
      <circle cx="12" cy="12" r="4" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="10.5" ry="5" stroke="currentColor" stroke-width="1.8" transform="rotate(-30 12 12)" />
    {:else if shape === 'stack'}
      <path d="M12 2.5 21.5 7.5 12 12.5 2.5 7.5 12 2.5Z" fill="currentColor" />
      <path d="M2.5 12 12 17l9.5-5M2.5 16.5 12 21.5l9.5-5" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
    {:else if shape === 'wave'}
      <path d="M2 15c3-6 6-6 8 0s5 6 8 0 3-4 4-4" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" />
      <path d="M2 8.5c3-4 6-4 8 0" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" opacity="0.5" />
    {:else if shape === 'hex'}
      <path d="M12 2 20.7 7v10L12 22l-8.7-5V7L12 2Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
      <path d="M12 7.5 16 9.8v4.4L12 16.5l-4-2.3V9.8l4-2.3Z" fill="currentColor" />
    {:else if shape === 'spark'}
      <path d="M12 2c.7 5.2 4.8 9.3 10 10-5.2.7-9.3 4.8-10 10-.7-5.2-4.8-9.3-10-10 5.2-.7 9.3-4.8 10-10Z" fill="currentColor" />
    {:else}
      <rect x="3" y="12" width="4" height="9" rx="1.5" fill="currentColor" />
      <rect x="10" y="7" width="4" height="14" rx="1.5" fill="currentColor" />
      <rect x="17" y="3" width="4" height="18" rx="1.5" fill="currentColor" />
    {/if}
  </svg>
  <span class="text-base font-semibold tracking-tight whitespace-nowrap">{name}</span>
</span>
