<script>
  // atelier/card - Karte (E3 Projektkarte im Maß der Werkbank): Tafelfläche --at-flaeche mit 1 px Linie, Ecke 4 px.
  // Oben das Bild über das Snippet cover im Seitenverhältnis 16/10 (ohne cover ein Platzhalter), darunter Titel 600,
  // Marken (Snippet badges), leise Angaben (meta) und ein Fuß (Snippet footer, unten bündig). Mit href oder onclick ist
  // die ganze Karte klickbar: Überfahren tönt den Textteil --at-flaeche-2, Tastaturfokus --at-hover, gewählt --at-wahl
  // (Abweichung E3: kein Ring). variant neu ist die Leerkarte "Neues Projekt" mit neutraler gestrichelter Linie.
  // Karten einer Reihe sind gleich hoch (h-full, Fuß mt-auto).
  import Icon from '../foundations/Icon.svelte';
  import AspectRatio from '../layout/AspectRatio.svelte';
  import { STRETCHED_LINK } from '../helpers/classes.js';
  import { CARD_SURFACE, CARD_BODY } from './classes.js';

  /**
   * @type {{
   *   title: string, meta?: string, href?: string, onclick?: (event: MouseEvent) => void, selected?: boolean,
   *   variant?: 'standard' | 'neu', icon?: string, ratio?: 'leinwand' | 'video' | 'karte' | 'quadrat', coverLabel?: string,
   *   class?: string, cover?: import('svelte').Snippet, badges?: import('svelte').Snippet,
   *   footer?: import('svelte').Snippet, children?: import('svelte').Snippet
   * }}
   */
  let {
    title,
    meta,
    href,
    onclick,
    selected = false,
    variant = 'standard',
    icon = 'plus',
    ratio = 'karte',
    coverLabel = 'Kein Vorschaubild',
    class: className = '',
    cover,
    badges,
    footer,
    children,
  } = $props();

  const interactive = $derived(!!href || !!onclick);
  const bodyTone = $derived(
    selected
      ? 'bg-at-wahl'
      : interactive
        ? 'group-hover/karte:bg-at-flaeche-2 group-has-[:focus-visible]/karte:bg-at-hover'
        : '',
  );
</script>

{#snippet titel(cls)}
  {#if href}
    <a {href} aria-current={selected ? 'true' : undefined} class={[cls, STRETCHED_LINK, 'text-at-text no-underline focus-visible:bg-transparent']}>{title}</a>
  {:else if onclick}
    <button type="button" {onclick} aria-pressed={selected} class={[cls, STRETCHED_LINK, 'cursor-pointer border-0 bg-transparent p-0 text-left text-at-text']}>{title}</button>
  {:else}
    <span class={cls}>{title}</span>
  {/if}
{/snippet}

<article data-el="atelier/card" class={['group/karte h-full min-w-0', className]}>
  {#if variant === 'neu'}
    <div
      class={[
        'relative flex h-full min-h-[calc(12rem*var(--at-faktor))] flex-col items-center justify-center gap-at-l6 rounded-at-r3 border border-dashed border-at-rand-stark px-at-l12 py-at-l12 text-center text-at-text-2',
        interactive && 'group-hover/karte:bg-at-flaeche group-has-[:focus-visible]/karte:bg-at-hover',
      ]}
    >
      <Icon name={icon} class="text-[calc(1.375rem*var(--at-faktor))] text-at-akzent" />
      {@render titel('text-at-zeichen font-semibold')}
      {#if meta}<p class="text-at-status text-at-text-3">{meta}</p>{/if}
      {@render children?.()}
    </div>
  {:else}
    <div class={CARD_SURFACE}>
      <AspectRatio {ratio} label={coverLabel} {cover} class="shrink-0" />
      <div class={[CARD_BODY, bodyTone]}>
        {@render titel('min-w-0 text-at-zeichen font-semibold at-umbruch')}
        {#if badges}<div class="flex min-w-0 flex-wrap gap-at-l4">{@render badges()}</div>{/if}
        {#if meta}<p class="text-at-status text-at-text-3">{meta}</p>{/if}
        {@render children?.()}
        {#if footer}<div class="relative z-1 mt-auto flex flex-wrap items-center gap-at-l6 pt-at-l4">{@render footer()}</div>{/if}
      </div>
    </div>
  {/if}
</article>
