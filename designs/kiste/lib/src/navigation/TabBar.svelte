<script>
  // kiste/tab-bar - untere Leiste der Handy-Hülle (.h-leiste, 3.1): fünf gleich breite Ziele auf --ki-papier-weich,
  // Linie oben. Eintrag 60 hoch, Wort 12 px 500 leise, Symbol in einem Feld 56 x 30; aktiv (value, aria-current) 600
  // in Tinte mit Feld --ki-papier-tief; Fokus färbt das Feld Messing. In der Mitte der erhabene Scan-Knopf: 64 rund,
  // Tinte, ragt 40 % über die Leiste, 4 px Ausschnitt in Leistenfarbe, Schatten tief; Hover --ki-tinte-weich, Fokus
  // Messingfläche. items sind die vier Ziele (zwei vor, zwei hinter dem Knopf), scan der mittlere Knopf. Bei großer
  // Schrift (Leiste unter 18rem, ab etwa 140 %, 5.5) stehen nur Symbole, das Wort nur unter dem aktiven Ziel; jedes Ziel trägt sein
  // Wort als Beschriftung; das Wort bricht dann um statt gekürzt zu werden. count setzt die Zahl ungelesen als Marke
  // oben rechts an das Symbolfeld (Zahl in der Marke der Gruppe display, Wort für Vorleser countLabel, Vorgabe "neu").
  // Unten bleibt der sichere Bereich frei.
  import Icon from '../foundations/Icon.svelte';
  import Counter from '../display/Counter.svelte';
  import { TABBAR_ITEM, TABBAR_ICON } from './classes.js';

  /**
   * @typedef {{ id: string, label: string, icon: string, href?: string, count?: number, countLabel?: string }} Item
   * @type {{ items: Item[], value?: string, scan?: { label: string, icon?: string, href?: string, onclick?: () => void },
   *   label?: string, onselect?: (id: string) => void, class?: string }}
   */
  let { items, value = $bindable(), scan, label = 'Hauptbereiche', onselect, class: className = '' } = $props();

  const before = $derived(items.slice(0, 2));
  const after = $derived(items.slice(2, 4));

  /** @param {Item} item @param {MouseEvent} event */
  function choose(item, event) {
    if (!item.href || item.href.startsWith('#')) event.preventDefault();
    value = item.id;
    onselect?.(item.id);
  }

  /** Wort: einzeilig gekürzt; schmal (große Schrift) umbrechend und mittig, damit es nie abgeschnitten wird */
  const LABEL =
    'max-w-full truncate px-0.5 text-center leading-tight @max-[18rem]:overflow-visible @max-[18rem]:whitespace-normal @max-[18rem]:[overflow-wrap:break-word] @max-[18rem]:hyphens-auto';
  // schmal (große Schrift) 48 statt 64, damit der Knopf in seiner Spalte bleibt und keine Nachbarn verdeckt
  const SCAN =
    'ki-taste grid size-16 place-items-center self-start justify-self-center -mt-[1.6rem] @max-[18rem]:size-12 @max-[18rem]:-mt-[1.2rem] rounded-full border-4 border-ki-papier-weich bg-ki-tinte text-ki-icon-gross text-ki-auf-tinte no-underline shadow-ki-tief cursor-pointer hover:bg-ki-tinte-weich focus-visible:bg-ki-messing focus-visible:text-ki-auf-messing';
</script>

{#snippet target(/** @type {Item} */ item)}
  {@const active = item.id === value}
  <a
    href={item.href ?? '#'}
    aria-current={active ? 'page' : undefined}
    aria-label={item.count ? `${item.label}, ${item.count} ${item.countLabel ?? 'neu'}` : item.label}
    onclick={(e) => choose(item, e)}
    class={[TABBAR_ITEM, active && 'font-semibold text-ki-tinte', 'focus-visible:bg-transparent focus-visible:text-ki-tinte']}
  >
    <span class={[TABBAR_ICON, 'relative', active && 'bg-ki-papier-tief']}>
      <Icon name={item.icon} />
      {#if item.count}<Counter value={item.count > 99 ? '99+' : item.count} tone="marke" class="absolute -top-1 right-0.5" />{/if}
    </span>
    <span class={[LABEL, !active && '@max-[18rem]:hidden']} aria-hidden="true">{item.label}</span>
  </a>
{/snippet}

<nav
  data-el="kiste/tab-bar"
  aria-label={label}
  class={['@container grid grid-cols-5 items-end border-t border-ki-papier-linie bg-ki-papier-weich px-2 pt-1 pb-[calc(0.25rem+env(safe-area-inset-bottom,0px))]', className]}
>
  {#each before as item (item.id)}{@render target(item)}{/each}
  {#if scan}
    <!-- immer ein Verweis oder eine Taste -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <svelte:element
      this={scan.href ? 'a' : 'button'}
      href={scan.href}
      type={scan.href ? undefined : 'button'}
      aria-label={scan.label}
      title={scan.label}
      onclick={(/** @type {MouseEvent} */ e) => {
        if (scan.href?.startsWith('#')) e.preventDefault();
        scan.onclick?.();
      }}
      class={SCAN}
    >
      <Icon name={scan.icon ?? 'qrcode'} />
    </svelte:element>
  {:else}
    <span></span>
  {/if}
  {#each after as item (item.id)}{@render target(item)}{/each}
</nav>
