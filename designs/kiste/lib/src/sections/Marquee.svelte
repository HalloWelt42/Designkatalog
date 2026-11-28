<script>
  // kiste/marquee - Laufband (Abschnitt 4, ergänzt): eine Reihe von Pillen (display/chip) auf Papier weich mit 1 px
  // Papierlinie. Bewegung nur ohne verringerte Bewegung: linear in seconds (Vorschlag 40 s) nach links, Halt beim
  // Überfahren, beim Fokus darin und über den Knopf Anhalten (actions/icon-button, gedrückt solange es steht). Bei
  // verringerter Bewegung oder moving false steht die Reihe still und rollt von Hand, am Ende weich ausgeblendet
  // (effects/fade-mask). Die zweite Kopie für den nahtlosen Lauf ist für Vorleser verborgen. Eigene Teile je Eintrag
  // über das Snippet item.
  import Chip from '../display/Chip.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import FadeMask from '../effects/FadeMask.svelte';
  import { watchReducedMotion } from '../effects/motion.js';

  /**
   * @typedef {{ label: string, tone?: 'neutral' | 'messing' | 'moos' | 'ochsenblut', icon?: string, count?: number | string }} Item
   * @type {{ items: Item[], label: string, moving?: boolean, paused?: boolean, seconds?: number, class?: string,
   *   item?: import('svelte').Snippet<[Item, number]> }}
   */
  let { items, label, moving = true, paused = $bindable(false), seconds = 40, class: className = '', item } = $props();

  let reduced = $state(false);
  $effect(() => watchReducedMotion((value) => (reduced = value)));

  const animated = $derived(moving && !reduced);
</script>

{#snippet row(/** @type {boolean} */ hidden)}
  <ul class="m-0 flex shrink-0 list-none items-center gap-2 p-0 pr-2" aria-hidden={hidden ? 'true' : undefined}>
    {#each items as it, i (i)}
      <li class="shrink-0">{#if item}{@render item(it, i)}{:else}<Chip label={it.label} tone={it.tone} icon={it.icon} count={it.count} />{/if}</li>
    {/each}
  </ul>
{/snippet}

<div
  data-el="kiste/marquee"
  role="region"
  aria-label={label}
  class={['flex min-w-0 items-center gap-2 rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich py-2 pr-2 pl-3 shadow-ki-hub', className]}
>
  {#if animated}
    <div class="laufband min-w-0 flex-1 overflow-hidden" data-angehalten={paused ? '' : undefined}>
      <div class="spur flex w-max" style:animation-duration={`${seconds}s`}>
        {@render row(false)}
        {@render row(true)}
      </div>
    </div>
    <IconButton size="sm" variant="bare" label={paused ? 'Laufband fortsetzen' : 'Laufband anhalten'} icon={paused ? 'play' : 'pause'} pressed={paused} onclick={() => (paused = !paused)} />
  {:else}
    <FadeMask {label} class="flex-1">{@render row(false)}</FadeMask>
  {/if}
</div>

<style>
  .spur {
    animation-name: ki-laufband;
    animation-timing-function: linear;
    animation-iteration-count: infinite;
  }
  .laufband:hover .spur,
  .laufband:focus-within .spur,
  .laufband[data-angehalten] .spur {
    animation-play-state: paused;
  }
  @keyframes ki-laufband {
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
