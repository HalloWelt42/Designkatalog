<script>
  // strukturblick/card - Karte (Vorgabe B13, .karte): erhabene Fläche mit Lichtkante und ruhigem Schatten, Innenrand 12 px.
  // Titel als Etikett, rechts daneben ein Teil in normaler Schreibung (Snippet aside: Abzeichen, Zahl). cover setzt ein
  // Titelbild in eine Mulde über den Titel (Lehre 6). Fuß (footer) sitzt unten, damit Karten einer Reihe gleich hoch
  // enden. Mit href ist die ganze Karte ein Verweis (Hover Zweitfläche), mit selected trägt sie den Akzentrahmen.
  // titleSize titel setzt den Titel in --titel 600 mit Akzentsymbol (Galeriekarten, .g-karte), Vorgabe ist das Etikett.
  // el ist die Kennung an der Wurzel: Karten, die auf dieser Karte aufbauen, reichen ihre feste Kennung durch.
  import AspectRatio from '../layout/AspectRatio.svelte';
  import Icon from '../foundations/Icon.svelte';
  import { CARD, CARD_TITLE } from './classes.js';
  import { FOCUS_RING, STRETCHED_LINK } from '../helpers/classes.js';

  /**
   * @type {{ title?: string, icon?: string, href?: string, selected?: boolean, ratio?: 'video' | 'photo' | 'wide' | 'square',
   *   as?: string, class?: string, aside?: import('svelte').Snippet, cover?: import('svelte').Snippet,
   *   children?: import('svelte').Snippet, footer?: import('svelte').Snippet, coverLabel?: string,
   *   titleSize?: 'etikett' | 'titel',
   *   el?: 'strukturblick/card' | 'strukturblick/selected-card' | 'strukturblick/path-copy-card' | 'strukturblick/path-values-card'
   *     | 'strukturblick/testimonial' }}
   */
  let {
    title,
    icon,
    href,
    selected = false,
    ratio = 'video',
    as = 'section',
    class: className = '',
    aside,
    cover,
    children,
    footer,
    coverLabel,
    titleSize = 'etikett',
    el = 'strukturblick/card',
  } = $props();

  const titles = {
    etikett: CARD_TITLE,
    titel: 'm-0 mb-2 flex items-center gap-2.5 text-sb-titel leading-[1.25] font-semibold text-sb-text-1',
  };
</script>

<svelte:element
  this={as}
  data-el={el}
  class={[
    CARD,
    href && 'relative hover:bg-sb-panel-2 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-sb-akzent-flaeche',
    selected && 'shadow-[var(--sb-kante),0_0_0_2px_var(--sb-akzent-flaeche),0_0_calc(18px*var(--sb-leuchten))_var(--sb-akzent-flaeche),var(--sb-schatten-ruhig)]',
    className,
  ]}
>
  {#if cover || coverLabel}
    <AspectRatio {ratio} label={coverLabel} {cover} class="-mx-3 -mt-3 mb-3" />
  {/if}
  {#if title}
    <h3 class={titles[titleSize]}>
      {#if icon}<Icon name={icon} fixed={titleSize === 'titel'} class={titleSize === 'titel' ? 'text-sb-akzent' : ''} />{/if}
      {#if href}
        <a {href} class={['min-w-0 text-inherit no-underline focus-visible:outline-0', STRETCHED_LINK]}>{title}</a>
      {:else}
        <span class="min-w-0">{title}</span>
      {/if}
      {#if aside}<span class="ml-auto flex items-center gap-2 tracking-normal normal-case">{@render aside()}</span>{/if}
    </h3>
  {/if}
  {@render children?.()}
  {#if footer}<div class="mt-auto flex flex-wrap items-center gap-2 pt-3">{@render footer()}</div>{/if}
</svelte:element>
