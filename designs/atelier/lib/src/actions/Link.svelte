<script>
  // atelier/link - Verweis (G5 .at-verweis): Wort in --at-akzent ohne Unterstrich, beim Überfahren ein neutraler
  // Unterstrich (2 px Abstand, --at-text-3, nie in Akzentfarbe); Fokus mit Tastatur als Fläche --at-hover mit Schrift
  // --at-text. tone leise steht in --at-text-2 (Verweis in Listen und Fußzeilen), erbt nimmt die Umgebung (Zeichen der
  // App in der Menüleiste). external hängt fa-arrow-up-right-from-square 10 px an und öffnet in neuem Fenster.
  // current macht den Verweis zur aktuellen Seite (kein Verweis mehr, Schrift 600). Gesperrt nennt seinen Grund.
  // Verweis mit Symbol ist IconLink.
  import Icon from '../foundations/Icon.svelte';
  import Reason from '../helpers/Reason.svelte';
  import { sperre } from '../helpers/sperre.js';
  import { TIP_ANCHOR, VISUALLY_HIDDEN } from '../helpers/classes.js';
  import { LINK_TONES, LINK_BASE, LINK_CURRENT, DISABLED } from './classes.js';

  /**
   * @type {{
   *   href: string, tone?: 'akzent' | 'leise' | 'erbt', external?: boolean, current?: boolean, icon?: string,
   *   iconVariant?: 'solid' | 'regular', disabled?: boolean, reason?: string, onclick?: (event: MouseEvent) => void,
   *   class?: string, children: import('svelte').Snippet, [key: string]: any
   * }}
   */
  let {
    href,
    tone = 'akzent',
    external = false,
    current = false,
    icon,
    iconVariant = 'solid',
    disabled = false,
    reason,
    onclick,
    class: className = '',
    children,
    ...rest
  } = $props();

  const uid = $props.id();
  const lock = $derived(sperre(disabled, reason, `grund-${uid}`));
</script>

{#if current}
  <span data-el="atelier/link" aria-current="page" class={['inline-flex items-baseline gap-at-l4', LINK_CURRENT, className]} {...rest}>
    {#if icon}<Icon name={icon} variant={iconVariant} class="self-center" />{/if}{@render children()}
  </span>
{:else}
  <span class={[TIP_ANCHOR, 'inline']}><a
      data-el="atelier/link"
      href={lock.on ? undefined : href}
      role={lock.on ? 'link' : undefined}
      tabindex={lock.on ? 0 : undefined}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      {...lock.attrs}
      onclick={lock.guard(onclick)}
      class={[LINK_BASE, LINK_TONES[tone], icon && 'inline-flex items-baseline gap-at-l4', DISABLED, className]}
      {...rest}
      >{#if icon}<Icon name={icon} variant={iconVariant} class="self-center" />{/if}{@render children()}{#if external}<Icon
          name="arrow-up-right-from-square"
          class="ml-at-l4 inline-block self-center text-at-reiter"
        /><span class={VISUALLY_HIDDEN}> (öffnet ein neues Fenster)</span>{/if}</a
    >{#if lock.reason}<Reason id={lock.id} text={lock.reason} />{/if}</span
  >
{/if}
