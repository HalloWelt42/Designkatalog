<script>
  // kiste/reveal - Einblenden (Abschnitt 4: dem Stil fremd). Ersatz: Inhalt, der neu erscheint (show wird true),
  // blendet nur über die Deckkraft in der Grunddauer 0,15 s ein und ebenso aus, ohne Versatz und ohne Rollen; nichts
  // wartet darauf, in den sichtbaren Bereich gerollt zu werden. Was beim Laden schon da ist, steht sofort voll da.
  // Bei verringerter Bewegung wechselt es ohne Übergang. duration in ms ist einstellbar.
  import { fade } from 'svelte/transition';
  import { watchReducedMotion } from './motion.js';

  /** @type {{ show?: boolean, duration?: number, as?: string, class?: string, children: import('svelte').Snippet }} */
  let { show = true, duration = 150, as = 'div', class: className = '', children } = $props();

  let reduced = $state(false);
  $effect(() => watchReducedMotion((value) => (reduced = value)));
</script>

{#if show}
  <svelte:element this={as} data-el="kiste/reveal" transition:fade={{ duration: reduced ? 0 : duration }} class={['min-w-0', className]}>
    {@render children()}
  </svelte:element>
{/if}
