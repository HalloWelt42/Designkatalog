<script>
  // strukturblick/eyebrow - Überzeile und Etikett (1.13): --marke 600 in Großbuchstaben mit 0,06em, --text-3.
  // So sehen Karten-, Leisten- und Gruppentitel aus. Snippet after steht rechts in normaler Schreibung (Zahl, Abzeichen).
  import Icon from '../foundations/Icon.svelte';
  import { EYEBROW } from './classes.js';

  /** @type {{ as?: string, icon?: string, class?: string, children: import('svelte').Snippet, after?: import('svelte').Snippet }} */
  let { as = 'p', icon, class: className = '', children, after } = $props();
</script>

<svelte:element this={as} data-el="strukturblick/eyebrow" class={['m-0 flex items-center gap-2', EYEBROW, className]}>
  {#if icon}<Icon name={icon} />{/if}
  <span class="min-w-0">{@render children()}</span>
  {#if after}<span class="ml-auto flex items-center gap-2 tracking-normal normal-case">{@render after()}</span>{/if}
</svelte:element>
