<script>
  // strukturblick/empty-state - Leerzustand (Vorgabe H4): nennt, was fehlt, und bietet den nächsten Schritt als Knopf
  // oder Verweis (Snippet actions). inline ist der Satz in einer Ansicht (.an-leer, 16 px Innenrand, --klein, --text-3),
  // center die Einladung mittig mit Symbol im Akzent, Titel und Text (Willkommen, leere Ablage).
  import Icon from '../foundations/Icon.svelte';
  import { EMPTY_LAYOUTS } from './classes.js';

  /**
   * @type {{ title?: string, icon?: string, variant?: 'inline' | 'center', class?: string,
   *   children: import('svelte').Snippet, actions?: import('svelte').Snippet }}
   */
  let { title, icon = 'folder-open', variant = 'inline', class: className = '', children, actions } = $props();
</script>

<div data-el="strukturblick/empty-state" class={[EMPTY_LAYOUTS[variant], className]}>
  {#if variant === 'center'}
    <Icon name={icon} class="text-sb-seitentitel text-sb-akzent sb-schein-symbol" />
    {#if title}<p class="m-0 text-sb-titel font-semibold text-sb-text-1">{title}</p>{/if}
    <p class="m-0 max-w-[56ch] text-sb-klein text-sb-text-2">{@render children()}</p>
    {#if actions}<div class="mt-1 flex flex-wrap justify-center gap-2">{@render actions()}</div>{/if}
  {:else}
    <p class="m-0">{#if title}<strong class="font-semibold text-sb-text-2">{title}</strong>{' '}{/if}{@render children()}</p>
    {#if actions}<div class="mt-2 flex flex-wrap gap-2">{@render actions()}</div>{/if}
  {/if}
</div>
