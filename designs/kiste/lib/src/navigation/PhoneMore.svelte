<script>
  // kiste/phone-more - "Mehr" am Telefon (h48): alle Bereiche, die nicht in der unteren Leiste stehen, als Zeilen in
  // Haupthöhe (56) auf --ki-papier-weich mit Rand --ki-papier-linie und ruhendem Schatten, je mit Symbol (28 breit,
  // leise), Name 500, Zahl in Mono und fa-chevron-right blass. Gruppen als Mono-Beschriftung ({ heading }).
  // Hover eine Papierstufe tiefer, Fokus Messingfläche mit allen Teilen in --ki-auf-messing. Gesperrte Ziele nennen
  // ihren Grund in der Unterzeile.
  import Icon from '../foundations/Icon.svelte';
  import Counter from '../display/Counter.svelte';
  import { NAV_GROUP } from './classes.js';

  /**
   * @typedef {{ id: string, label: string, icon: string, count?: number | string, countLabel?: string, detail?: string,
   *   href?: string, disabled?: boolean, reason?: string }} Item
   * @type {{ items: (Item | { heading: string })[], label?: string, onselect?: (id: string) => void, class?: string }}
   */
  let { items, label = 'Mehr', onselect, class: className = '' } = $props();

  const ROW =
    'ki-taste group/mehr grid min-h-ki-haupt w-full grid-cols-[1.75rem_minmax(0,1fr)_auto_auto] items-center gap-3 rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich px-3 py-2 text-left text-ki-tinte no-underline shadow-ki-hub cursor-pointer hover:not-aria-disabled:bg-ki-papier-tief focus-visible:bg-ki-messing focus-visible:text-ki-auf-messing';
  const LEISE = 'text-ki-tinte-leise group-focus-visible/mehr:text-ki-auf-messing';
</script>

<nav data-el="kiste/phone-more" aria-label={label} class={['grid gap-2', className]}>
  {#each items as item, i ('heading' in item ? `h-${i}` : item.id)}
    {#if 'heading' in item}
      <span class={[NAV_GROUP, 'px-1', i === 0 ? 'pt-0' : 'pt-3']}>{item.heading}</span>
    {:else}
      <!-- immer ein Verweis oder eine Taste -->
      <!-- svelte-ignore a11y_no_static_element_interactions -->
      <svelte:element
        this={item.href && !item.disabled ? 'a' : 'button'}
        href={item.href && !item.disabled ? item.href : undefined}
        type={item.href && !item.disabled ? undefined : 'button'}
        disabled={item.href && !item.disabled ? undefined : item.disabled}
        aria-disabled={item.disabled ? 'true' : undefined}
        title={item.disabled && item.reason ? `${item.label}: ${item.reason}` : undefined}
        onclick={(/** @type {MouseEvent} */ e) => {
          if (item.href?.startsWith('#')) e.preventDefault();
          onselect?.(item.id);
        }}
        class={ROW}
      >
        <Icon name={item.icon} class={['text-center text-ki-icon', LEISE]} />
        <span class="grid min-w-0">
          <span class="truncate font-medium">{item.label}</span>
          {#if item.disabled && item.reason}
            <small class={['flex items-center gap-1.5 text-ki-klein', LEISE]}><Icon name="lock" />{item.reason}</small>
          {:else if item.detail}
            <small class={['truncate text-ki-klein', LEISE]}>{item.detail}</small>
          {/if}
        </span>
        {#if item.count !== undefined}
          <Counter value={item.count} label={item.countLabel} class={['font-ki-code text-ki-klein', LEISE]} />
        {:else}<span></span>{/if}
        <Icon name="chevron-right" class="text-ki-icon-klein text-ki-tinte-blass group-focus-visible/mehr:text-ki-auf-messing" />
      </svelte:element>
    {/if}
  {/each}
</nav>
