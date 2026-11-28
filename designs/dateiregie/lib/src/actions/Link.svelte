<script>
  // dateiregie/link - Verweis (Abschnitt 4 link): Schrift --dr-akzent 600, Unterstrich 1 px mit 2 px Abstand,
  // beim Überfahren 2 px. tone quiet nimmt die Nebenschrift (--dr-text-2) für Verweise in leisen Zeilen.
  // Fokus als Fläche (weicher Akzent, Ecke 3 px), nie als Ring. Gesperrt über aria-disabled: leise, ohne Unterstrich,
  // ohne Zeiger, nicht in der Tab-Folge. external öffnet in neuem Fenster und sagt es dem Vorleser.
  import { VISUALLY_HIDDEN } from '../helpers/classes.js';
  import { LINK_BASE, LINK_UNDERLINE, LINK_TONES, LINK_DISABLED } from './classes.js';

  /**
   * @type {{
   *   href: string, tone?: 'accent' | 'quiet', external?: boolean, disabled?: boolean, current?: boolean,
   *   class?: string, children: import('svelte').Snippet, [key: string]: any
   * }}
   */
  let { href, tone = 'accent', external = false, disabled = false, current = false, class: className = '', children, ...rest } = $props();
</script>

<a
  data-el="dateiregie/link"
  href={disabled ? undefined : href}
  role={disabled ? 'link' : undefined}
  aria-disabled={disabled ? 'true' : undefined}
  aria-current={current ? 'page' : undefined}
  target={external ? '_blank' : undefined}
  rel={external ? 'noopener noreferrer' : undefined}
  class={[LINK_BASE, disabled ? LINK_DISABLED : [LINK_UNDERLINE, LINK_TONES[tone]], className]}
  {...rest}
>
  {@render children()}{#if external}<span class={VISUALLY_HIDDEN}> (öffnet in neuem Fenster)</span>{/if}
</a>
