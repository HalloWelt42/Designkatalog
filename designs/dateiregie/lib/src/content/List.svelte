<script>
  // dateiregie/list - Listen (Vorgabe F1 .eingaben, F3): punkte (Eingaben einer Vorlage, 14 px Nebentext, Lücke 1 px),
  // nummern (Ziffern in Chakra Petch), schlicht (ohne Zeichen) und symbole (je Zeile ein Symbol in Bedeutungsfarbe,
  // etwa Haken gut, Raute Fehler). Einträge als Texte oder als Objekte mit icon und tone.
  import Icon from '../foundations/Icon.svelte';
  import { TONE_TEXT } from '../foundations/classes.js';
  import { LIST_VARIANTS } from './classes.js';

  /**
   * @typedef {string | { text: string, icon?: string, tone?: 'akzent' | 'gut' | 'warn' | 'gefahr' | 'info' | 'ordner' | 'leise' }} Item
   * @type {{ items: Item[], variant?: 'punkte' | 'nummern' | 'schlicht' | 'symbole', icon?: string,
   *   tone?: 'akzent' | 'gut' | 'warn' | 'gefahr' | 'info' | 'ordner' | 'leise', class?: string }}
   */
  let { items, variant = 'punkte', icon = 'check', tone = 'gut', class: className = '' } = $props();

  const entries = $derived(items.map((item) => (typeof item === 'string' ? { text: item } : item)));
</script>

<svelte:element this={variant === 'nummern' ? 'ol' : 'ul'} data-el="dateiregie/list" class={[LIST_VARIANTS[variant], className]}>
  {#each entries as entry, i (i)}
    {#if variant === 'symbole'}
      <li class="grid grid-cols-[1rem_minmax(0,1fr)] items-baseline gap-2">
        <Icon name={entry.icon ?? icon} class={['text-center', TONE_TEXT[entry.tone ?? tone]]} /><span class="dr-umbruch">{entry.text}</span>
      </li>
    {:else}
      <li class="dr-umbruch">{entry.text}</li>
    {/if}
  {/each}
</svelte:element>
