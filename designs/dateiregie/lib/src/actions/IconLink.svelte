<script>
  // dateiregie/icon-link - Verweis mit Symbol (Abschnitt 4 icon-link): Verweis wie dateiregie/link als Zeile mit 4 px
  // Lücke; das Symbol steht hinten (fa-arrow-right weiter, fa-arrow-up-right-from-square nach außen) oder mit
  // iconStart vorn (etwa fa-arrow-left zurück, fa-folder-open). Nur das Wort ist unterstrichen, das Symbol nicht.
  // Fokus als Fläche, gesperrt über aria-disabled, external öffnet in neuem Fenster. Das Wort bricht nicht um.
  import Icon from '../foundations/Icon.svelte';
  import { VISUALLY_HIDDEN } from '../helpers/classes.js';
  import { LINK_BASE, LINK_TONES, LINK_DISABLED, ICON_LINK } from './classes.js';

  /**
   * @type {{
   *   href: string, icon?: string, iconStart?: string, iconVariant?: 'solid' | 'regular', tone?: 'accent' | 'quiet',
   *   external?: boolean, disabled?: boolean, class?: string, children: import('svelte').Snippet, [key: string]: any
   * }}
   */
  let { href, icon, iconStart, iconVariant = 'solid', tone = 'accent', external = false, disabled = false, class: className = '', children, ...rest } = $props();

  const end = $derived(icon ?? (iconStart ? undefined : external ? 'arrow-up-right-from-square' : 'arrow-right'));
</script>

<a
  data-el="dateiregie/icon-link"
  href={disabled ? undefined : href}
  role={disabled ? 'link' : undefined}
  aria-disabled={disabled ? 'true' : undefined}
  target={external ? '_blank' : undefined}
  rel={external ? 'noopener noreferrer' : undefined}
  class={[LINK_BASE, ICON_LINK, disabled ? LINK_DISABLED : LINK_TONES[tone], className]}
  {...rest}
>
  {#if iconStart}<Icon name={iconStart} variant={iconVariant} class="text-[0.85em]" />{/if}
  <span class={disabled ? undefined : 'underline decoration-1 underline-offset-2 group-hover:decoration-2'}>{@render children()}</span>
  {#if end}<Icon name={end} variant={iconVariant} class="text-[0.85em]" />{/if}
  {#if external}<span class={VISUALLY_HIDDEN}>(öffnet in neuem Fenster)</span>{/if}
</a>
