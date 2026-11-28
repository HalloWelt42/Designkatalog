<script>
  // strukturblick/marquee - Laufband (Abschnitt 4, ergänzt): Reihe von Abzeichen (oder eigenen Marken über das Snippet
  // item) in einer eingelassenen Schiene ohne Rollleiste. Bewegung nur, wo die Vorgabe sie vorsieht: linear in 40 s,
  // hält beim Überfahren und über den Umschalter (Symbolknopf aus actions) an; bei reduzierter Bewegung oder mit
  // moving false steht die Reihe still und rollt von Hand, am Ende weich ausgeblendet (FadeMask aus effects).
  // Die zweite Kopie für den nahtlosen Lauf ist für Vorleser verborgen.
  import Badge from '../display/Badge.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import FadeMask from '../effects/FadeMask.svelte';

  /**
   * @typedef {{ label: string, icon?: string, tone?: 'accent' | 'second' | 'good' | 'warn' | 'error' | 'null', mono?: boolean }} Item
   * @type {{ items: Item[], label: string, moving?: boolean, paused?: boolean, seconds?: number, class?: string,
   *   item?: import('svelte').Snippet<[Item, number]> }}
   */
  let { items, label, moving = true, paused = $bindable(false), seconds = 40, class: className = '', item } = $props();

  let reduced = $state(false);
  $effect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    reduced = query.matches;
    const change = (event) => (reduced = event.matches);
    query.addEventListener('change', change);
    return () => query.removeEventListener('change', change);
  });

  const animated = $derived(moving && !reduced);
</script>

{#snippet row(hidden)}
  <ul class="m-0 flex shrink-0 list-none items-center gap-2 p-0 pr-2" aria-hidden={hidden ? 'true' : undefined}>
    {#each items as it, i (i)}
      <li class="shrink-0">
        {#if item}{@render item(it, i)}{:else}<Badge tone={it.tone} icon={it.icon} font={it.mono ? 'mono' : 'inherit'}>{it.label}</Badge>{/if}
      </li>
    {/each}
  </ul>
{/snippet}

<div
  data-el="strukturblick/marquee"
  role="region"
  aria-label={label}
  class={['flex min-h-(--sb-zeile) min-w-0 items-center gap-1 bg-sb-mulde py-1 pr-1 pl-2 sb-mulde', className]}
>
  {#if animated}
    <div class="laufband min-w-0 flex-1 overflow-hidden sb-ausblenden-beide" data-angehalten={paused ? '' : undefined}>
      <div class="spur flex w-max" style:animation-duration={`${seconds}s`}>
        {@render row(false)}
        {@render row(true)}
      </div>
    </div>
    <IconButton size="sm" variant="quiet" label="Laufband anhalten" icon={paused ? 'play' : 'pause'} pressed={paused} onclick={() => (paused = !paused)} />
  {:else}
    <FadeMask class="flex-1">{@render row(false)}</FadeMask>
  {/if}
</div>

<style>
  .spur {
    animation-name: laufen;
    animation-timing-function: linear;
    animation-iteration-count: infinite;
  }
  .laufband:hover .spur,
  .laufband[data-angehalten] .spur {
    animation-play-state: paused;
  }
  @keyframes laufen {
    to {
      transform: translateX(-50%);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .spur {
      animation: none;
    }
  }
</style>
