<script>
  // mirage/spinner - Ladekreis wie im Anmeldeknopf (animate-spin, 1 s linear): Ring mit 25 % Deckkraft, Bogen in voller
  // Farbe, erbt currentColor. Größen sm 16 px, md 20 px, lg 32 px.
  // mirage/spinner-sparkle - drehendes Sternchen (Eigenform), eine halbe Umdrehung in 3 s wie in der Vorlage.
  // Bei reduzierter Bewegung drehen beide deutlich langsamer, damit der Ladezustand erkennbar bleibt.
  import SparkleStar from '../display/SparkleStar.svelte';

  /** @type {{ variant?: 'ring' | 'sparkle', size?: 'sm' | 'md' | 'lg', label?: string, class?: string }} */
  let { variant = 'ring', size = 'md', label = 'Lädt', class: className = '' } = $props();

  const sizes = { sm: 'size-4', md: 'size-5', lg: 'size-8' };
</script>

{#if variant === 'sparkle'}
  <span data-el="mirage/spinner-sparkle" role="status" aria-label={label} class={['inline-grid place-items-center text-gray-500 dark:text-gray-400', className]}>
    <SparkleStar class={[sizes[size], 'animate-[spin_6s_linear_infinite] motion-reduce:animate-[spin_18s_linear_infinite]'].join(' ')} />
  </span>
{:else}
  <span data-el="mirage/spinner" role="status" aria-label={label} class={['inline-grid place-items-center', className]}>
    <svg class={[sizes[size], 'animate-spin motion-reduce:animate-[spin_3s_linear_infinite]']} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" stroke-width="3" opacity="0.25" />
      <path d="M21.5 12A9.5 9.5 0 0 0 12 2.5" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
    </svg>
  </span>
{/if}
