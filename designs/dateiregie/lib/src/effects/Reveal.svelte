<script>
  // dateiregie/reveal - Einblenden (Abschnitt 4, reveal: dem Stil fremd). Ersatz: Inhalt, der neu erscheint (show
  // wechselt auf true), blendet nur über die Deckkraft in 120 ms ein und ebenso aus, ohne Versatz und ohne Rollen:
  // nichts wartet darauf, in den sichtbaren Bereich gerollt zu werden (Lehre 7). Was beim Laden schon da ist, steht
  // sofort voll da. Bei reduzierter Bewegung wechselt es ohne Übergang.
  import { fade } from 'svelte/transition';

  /** @type {{ show?: boolean, as?: string, class?: string, children: import('svelte').Snippet }} */
  let { show = true, as = 'div', class: className = '', children } = $props();

  const DAUER_MS = 120;
  let reduced = $state(false);
  $effect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    reduced = query.matches;
    const change = (/** @type {MediaQueryListEvent} */ event) => (reduced = event.matches);
    query.addEventListener('change', change);
    return () => query.removeEventListener('change', change);
  });
</script>

{#if show}
  <svelte:element this={as} data-el="dateiregie/reveal" transition:fade={{ duration: reduced ? 0 : DAUER_MS }} class={['min-w-0', className]}>
    {@render children()}
  </svelte:element>
{/if}
