<script>
  // strukturblick/link - Verweis im Text (Vorgabe .wz-befund-fuss a, .ez-hinweis a): Akzentschrift 600 ohne Linie,
  // beim Überfahren unterstrichen. tone inherit übernimmt die Farbe der Umgebung (Verweis in einem Band, .tz-hinweis).
  // Symbol vorn oder hinten (etwa arrow-right für "weiter"), external öffnet ein neues Fenster und sagt das an.
  // Gesperrt: leise, ohne Zeiger und ohne Ziel. Bricht als Text mit um, das Symbol hängt am letzten Wort.
  import Icon from '../foundations/Icon.svelte';
  import { FOCUS_RING } from './classes.js';

  /**
   * @type {{
   *   href: string, tone?: 'accent' | 'inherit', icon?: string, iconRight?: string, external?: boolean,
   *   disabled?: boolean, class?: string, children: import('svelte').Snippet, [key: string]: any
   * }}
   */
  let { href, tone = 'accent', icon, iconRight, external = false, disabled = false, class: className = '', children, ...rest } = $props();

  const tones = { accent: 'text-sb-akzent', inherit: 'text-inherit' };
</script>

<a
  data-el="strukturblick/link"
  href={disabled ? undefined : href}
  target={external && !disabled ? '_blank' : undefined}
  rel={external ? 'noopener noreferrer' : undefined}
  aria-disabled={disabled ? 'true' : undefined}
  class={[
    'font-semibold no-underline decoration-2 underline-offset-[3px] hover:underline',
    tones[tone],
    FOCUS_RING,
    disabled && 'pointer-events-none cursor-default opacity-45',
    className,
  ]}
  {...rest}
>
  {#if icon}<Icon name={icon} class="mr-1" />{/if}{@render children()}{#if iconRight || external}<span class="whitespace-nowrap"
      >&#8288;<Icon name={iconRight ?? 'arrow-up-right-from-square'} class="ml-1 text-[0.8em]" /></span
    >{/if}{#if external}<span class="sb-nur-vorleser"> (öffnet ein neues Fenster)</span>{/if}
</a>
