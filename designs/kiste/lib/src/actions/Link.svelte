<script>
  // kiste/link, kiste/icon-link - Verweis (B9, C9). Allein stehend (Vorgabe) als Textknopf in Messingschrift 600:
  // am Telefon mindestens 44 hoch in Grundschrift, am Rechner 13 px, beim Überfahren unterstrichen. inline für den
  // Fließtext: erbt die Größe und bleibt unterstrichen. Mit icon (davor, etwa fa-chevron-left für Zurück) oder
  // iconRight (dahinter, fa-chevron-right für "Alle ansehen") ist es der Verweis mit Symbol. Töne messing, tinte,
  // leise und aufTinte (Meldung, Scanner). Fokus als Messingfläche, nie Ring. Gesperrt ohne Ziel, Grund sichtbar.
  import Icon from '../foundations/Icon.svelte';
  import DisabledReason from './DisabledReason.svelte';
  import { LINK_CORE, LINK_STANDALONE, LINK_INLINE, LINK_TONES, LINK_DISABLED } from './classes.js';

  /**
   * @type {{
   *   href?: string, tone?: 'messing' | 'tinte' | 'leise' | 'aufTinte', inline?: boolean, icon?: string,
   *   iconRight?: string, disabled?: boolean, reason?: string, class?: string,
   *   children?: import('svelte').Snippet, [key: string]: any
   * }}
   */
  let {
    href,
    tone = 'messing',
    inline = false,
    icon,
    iconRight,
    disabled = false,
    reason,
    class: className = '',
    children,
    ...rest
  } = $props();

  const uid = $props.id();
  const withIcon = $derived(!!(icon || iconRight));
  const showReason = $derived(disabled && !!reason);
</script>

<a
  data-el={withIcon ? 'kiste/icon-link' : 'kiste/link'}
  href={disabled ? undefined : href}
  aria-disabled={disabled ? 'true' : undefined}
  aria-describedby={showReason ? `grund-${uid}` : undefined}
  title={showReason ? reason : undefined}
  class={[LINK_CORE, inline ? LINK_INLINE : LINK_STANDALONE, LINK_TONES[tone], disabled && LINK_DISABLED, className]}
  {...rest}
>
  {#if icon}<Icon name={icon} class="text-ki-icon-klein" />{/if}{@render children?.()}{#if iconRight}<Icon name={iconRight} class="text-ki-icon-klein" />{/if}</a
>{#if showReason}<DisabledReason id="grund-{uid}" text={reason} />{/if}
