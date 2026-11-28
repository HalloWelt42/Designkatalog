<script>
  // kiste/path-list - Pfad-Blatt "Wo liegt das" (B25 .h-pfadzeile, h09): je Vorfahr eine Zeile in Haupthöhe (56 / 48
  // / 34), eingerückt um 20 je Stufe, Symbol leise, Name gekürzt, Code-Stempel rechts. Der aktuelle Ort (letzter
  // Eintrag) steht in 600 mit Symbol in Messingschrift und aria-current="location". Jede Zeile ist ein Verweis oder
  // eine Taste (onselect); Hover eine Papierstufe tiefer, Fokus Messingfläche. Liegt im Blatt oder in einer Fläche.
  import Icon from '../foundations/Icon.svelte';
  import CodeStamp from '../display/CodeStamp.svelte';
  import { PATH_ROW } from './classes.js';

  /**
   * @type {{ items: { id: string, label: string, icon?: string, code?: string, href?: string }[], label?: string,
   *   onselect?: (id: string) => void, class?: string }}
   */
  let { items, label = 'Wo liegt das', onselect, class: className = '' } = $props();

  const last = $derived(items.length - 1);
</script>

<nav data-el="kiste/path-list" aria-label={label} class={['grid', className]}>
  {#each items as item, i (item.id)}
    {@const here = i === last}
    <!-- immer ein Verweis oder eine Taste -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <svelte:element
      this={item.href ? 'a' : 'button'}
      href={item.href}
      type={item.href ? undefined : 'button'}
      aria-current={here ? 'location' : undefined}
      style:--ki-stufe={i}
      onclick={(/** @type {MouseEvent} */ e) => {
        if (item.href?.startsWith('#')) e.preventDefault();
        onselect?.(item.id);
      }}
      class={['group/pfad', PATH_ROW, here && 'font-semibold']}
    >
      <Icon
        name={item.icon ?? 'box'}
        fixed
        class={[here ? 'text-ki-messing-schrift' : 'text-ki-tinte-leise', 'group-focus-visible/pfad:text-ki-auf-messing']}
      />
      <span class="min-w-0 truncate">{item.label}</span>
      {#if item.code}<CodeStamp code={item.code} />{:else}<span></span>{/if}
    </svelte:element>
  {/each}
</nav>
