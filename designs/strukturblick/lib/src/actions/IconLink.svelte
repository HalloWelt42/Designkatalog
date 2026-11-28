<script>
  // strukturblick/icon-link - Verweis mit Symbol (Vorgabe E7 .ez-verweis): Akzentknopf aus weichem Akzent mit Symbol
  // und Text in Akzentschrift, Ecke 3 px, Knopfhöhe, ohne Linie; beim Überfahren wird die Schrift zu --sb-text-1.
  // Führt zu einem anderen Ort (Artikel, Ansicht), löst keine Aktion aus. size sm ist knapp in Zeilenhöhe.
  // Gesperrt reagiert nicht.
  import Icon from '../foundations/Icon.svelte';
  import { FOCUS_RING } from './classes.js';

  /**
   * @type {{
   *   href: string, icon: string, size?: 'sm' | 'md', disabled?: boolean, class?: string,
   *   children: import('svelte').Snippet, [key: string]: any
   * }}
   */
  let { href, icon, size = 'md', disabled = false, class: className = '', children, ...rest } = $props();

  const sizes = {
    sm: 'min-h-[calc(var(--sb-zeile)-0.375rem)] px-2 text-sb-klein',
    md: 'min-h-(--sb-knopf-hoehe) px-3 text-sb-gross',
  };
</script>

<a
  data-el="strukturblick/icon-link"
  href={disabled ? undefined : href}
  aria-disabled={disabled ? 'true' : undefined}
  class={[
    'inline-flex items-center gap-2 rounded-sb-knopf bg-sb-akzent-weich font-medium whitespace-nowrap text-sb-akzent no-underline',
    sizes[size],
    disabled ? 'pointer-events-none cursor-default opacity-45' : 'hover:text-sb-text-1',
    FOCUS_RING,
    className,
  ]}
  {...rest}
>
  <Icon name={icon} />
  {@render children()}
</a>
