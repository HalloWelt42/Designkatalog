<script>
  // mirage/pricing-section - Preisabschnitt (Vorgabe 5.5, F): Überzeile in Großbuchstaben, Titel 30 px,
  // Untertitel, Umschalter Monat/Jahr (nur wenn ein Preis je Zeitraum angegeben ist) und darunter die Karten:
  // eine Abo-Stufe allein (höchstens 672 px, steigt 10 px auf, 0.7 s, circOut) oder mehrere Stufen im Raster
  // (ab sm zwei, ab lg drei Spalten; wachsen gestaffelt ein, 0.7 s, backOut, 0.12 s). Titel kommt von links,
  // Untertitel von rechts (0.7 s, easeOut).
  import { reveal } from '../effects/reveal.js';
  import PricingInterval from './PricingInterval.svelte';
  import PricingCard from './PricingCard.svelte';

  /**
   * @type {{
   *   kicker?: string,
   *   title: string,
   *   subtitle?: string,
   *   tiers: Array<Record<string, any>>,
   *   interval?: 'month' | 'year',
   *   saving?: string,
   *   class?: string
   * }}
   */
  let { kicker = '', title, subtitle = '', tiers, interval = $bindable('month'), saving = '', class: className = '' } = $props();

  const uid = $props.id();
  const headingId = `${uid}-title`;
  const periodic = $derived(tiers.some((tier) => typeof tier.price === 'object'));
  const single = $derived(tiers.length === 1);
  const grids = {
    2: 'mx-auto grid grid-cols-1 max-w-3xl gap-6 sm:grid-cols-2',
    3: 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3',
  };
</script>

<section data-el="mirage/pricing-section" class={['scroll-mt-24', className]} aria-labelledby={headingId}>
  <header class="text-center">
    {#if kicker}
      <p class="text-sm font-medium tracking-wider text-[#5b9e7c] uppercase dark:text-indigo-400">{kicker}</p>
    {/if}
    <h2 id={headingId} class="text-3xl font-semibold" use:reveal={{ x: -10, duration: 0.7, ease: 'easeOut' }}>{title}</h2>
    {#if subtitle}
      <p class="mx-auto max-w-xl pt-2 text-base/relaxed text-gray-600 dark:text-gray-400" use:reveal={{ x: 10, duration: 0.7, ease: 'easeOut' }}>
        {subtitle}
      </p>
    {/if}
  </header>
  <div class="mt-8 flex flex-col items-center gap-6">
    {#if periodic}
      <PricingInterval bind:value={interval} {saving} />
    {/if}
    {#if single}
      <div class="w-full max-w-2xl">
        <PricingCard {...tiers[0]} {interval} reveal={{ y: 10, duration: 0.7, ease: 'circOut' }} />
      </div>
    {:else}
      <div
        class={['w-full', grids[Math.min(tiers.length, 3)]]}
        use:reveal={{ targets: 'children', scale: 0.95, duration: 0.7, ease: 'backOut', stagger: 0.12 }}
      >
        {#each tiers as tier (tier.name)}
          <PricingCard {...tier} {interval} />
        {/each}
      </div>
    {/if}
  </div>
</section>
