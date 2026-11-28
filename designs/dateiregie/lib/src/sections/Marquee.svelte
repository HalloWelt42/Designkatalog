<script>
  // dateiregie/marquee - Laufband (Abschnitt 4, ergänzt): Reihe von Art-Schildchen (A9, je Endung) in einem Rollfeld
  // ohne Leiste auf --dr-bereich mit 1 px Rand. Bewegung nur ohne reduzierte Bewegung: linear in 40 s nach links,
  // Halt beim Überfahren, beim Fokus darin und über den Knopf Anhalten (stiller Symbolknopf, gedrückt solange es
  // steht). Bei reduzierter Bewegung oder moving false steht die Reihe still und rollt von Hand, am Ende weich
  // ausgeblendet (FadeMask). Die zweite Kopie für den nahtlosen Lauf ist für Vorleser verborgen. Eigene Teile je
  // Eintrag über das Snippet item.
  import FileKindBadge from '../display/FileKindBadge.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import FadeMask from '../effects/FadeMask.svelte';

  /**
   * @type {{ items: string[], label: string, moving?: boolean, paused?: boolean, seconds?: number, class?: string,
   *   item?: import('svelte').Snippet<[string, number]> }}
   */
  let { items, label, moving = true, paused = $bindable(false), seconds = 40, class: className = '', item } = $props();

  let reduced = $state(false);
  $effect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    reduced = query.matches;
    const change = (/** @type {MediaQueryListEvent} */ event) => (reduced = event.matches);
    query.addEventListener('change', change);
    return () => query.removeEventListener('change', change);
  });

  const animated = $derived(moving && !reduced);
</script>

{#snippet row(/** @type {boolean} */ hidden)}
  <ul class="m-0 flex shrink-0 list-none items-center gap-1.5 p-0 pr-1.5" aria-hidden={hidden ? 'true' : undefined}>
    {#each items as it, i (i)}
      <li class="shrink-0">{#if item}{@render item(it, i)}{:else}<FileKindBadge ending={it} />{/if}</li>
    {/each}
  </ul>
{/snippet}

<div
  data-el="dateiregie/marquee"
  role="region"
  aria-label={label}
  class={['flex min-h-dr-h2 min-w-0 items-center gap-1 rounded-dr-r2 border border-dr-rand bg-dr-bereich py-0.5 pr-0.5 pl-1.5', className]}
>
  {#if animated}
    <div class="laufband min-w-0 flex-1 overflow-hidden" data-angehalten={paused ? '' : undefined}>
      <div class="spur flex w-max" style:animation-duration={`${seconds}s`}>
        {@render row(false)}
        {@render row(true)}
      </div>
    </div>
    <IconButton size="sm" variant="quiet" label={paused ? 'Laufband fortsetzen' : 'Laufband anhalten'} icon={paused ? 'play' : 'pause'} pressed={paused} onclick={() => (paused = !paused)} />
  {:else}
    <FadeMask {label} class="flex-1 py-0.5">{@render row(false)}</FadeMask>
  {/if}
</div>

<style>
  .spur {
    animation-name: dr-band;
    animation-timing-function: linear;
    animation-iteration-count: infinite;
  }
  .laufband:hover .spur,
  .laufband:focus-within .spur,
  .laufband[data-angehalten] .spur {
    animation-play-state: paused;
  }
  @keyframes dr-band {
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
