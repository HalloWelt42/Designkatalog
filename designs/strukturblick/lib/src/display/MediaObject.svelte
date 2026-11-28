<script>
  // strukturblick/media-object - Medienzeile (.an-muster-eintrag, .t-zeile): Symbol oder Snippet lead links (Avatar, Bild),
  // Titel 600 und Text in --klein und --text-2 rechts daneben, ganz rechts ein Teil (Snippet aside: Abzeichen, Pfeil).
  // raised ist der erhabene Eintrag der Statistik (Hover weicher Akzent), plain die Zeile mit Haarlinie (Telefon).
  // Mit href ist die ganze Zeile ein Verweis. Lange Texte brechen sauber um, lange Wörter mit Silbentrennung.
  import Icon from '../foundations/Icon.svelte';
  import { FOCUS_RING, WRAP_WORDS } from '../helpers/classes.js';

  /**
   * @type {{ title: string, text?: string, icon?: string, href?: string, variant?: 'raised' | 'plain', class?: string,
   *   lead?: import('svelte').Snippet, aside?: import('svelte').Snippet, children?: import('svelte').Snippet }}
   */
  let { title, text, icon, href, variant = 'raised', class: className = '', lead, aside, children } = $props();

  const looks = {
    raised: 'bg-sb-panel-2 px-3 py-2 sb-erhaben-flach',
    plain: 'min-h-[3.625rem] px-3 py-2 sb-linie-unten',
  };
</script>

<svelte:element
  this={href ? 'a' : 'div'}
  {href}
  data-el="strukturblick/media-object"
  class={[
    'grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-3 gap-y-1 text-sb-text-1 no-underline',
    looks[variant],
    href && ['cursor-pointer hover:bg-sb-akzent-weich', FOCUS_RING],
    className,
  ]}
>
  <span class="flex min-w-[1.4em] justify-center pt-[0.15em] text-sb-akzent">
    {#if lead}{@render lead()}{:else if icon}<Icon name={icon} fixed />{/if}
  </span>
  <span class="flex min-w-0 flex-col gap-0.5">
    <span class={['font-semibold', WRAP_WORDS]}>{title}</span>
    {#if text}<span class="text-sb-klein break-words text-sb-text-2">{text}</span>{/if}
    {@render children?.()}
  </span>
  <span class="flex items-center gap-2 self-center">{@render aside?.()}</span>
</svelte:element>
