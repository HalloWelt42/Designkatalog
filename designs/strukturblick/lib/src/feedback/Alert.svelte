<script>
  // strukturblick/alert - Hinweisband (Vorgabe B16): waagrechter Hinweis innerhalb einer Fläche, ohne Ecken, Symbol vorn,
  // Aktion rechts (Snippet actions), optional Schließen. Töne: highlight (Ausschnitt im Graph, Creme), info (älterer
  // Stand, weicher Akzent), panel (erhaben bündig, Symbol gut), warn, error, good (Urteil 600), note (Fußnote ohne Grund).
  // Mit href ist das ganze Band ein Verweis (.br-hinweis). Text bricht um, Aktionen rutschen bei Platzmangel darunter.
  // Das Schließen ist klein (Zeile minus 6 px), auf Tippgeräten 44 px.
  import Icon from '../foundations/Icon.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import { ALERT_TONES } from './classes.js';
  import { FOCUS_RING } from '../helpers/classes.js';
  import { ICON_BUTTON_TOUCH } from '../actions/classes.js';

  /**
   * @type {{ tone?: keyof typeof ALERT_TONES, icon?: string | null, title?: string, href?: string, onclose?: () => void,
   *   closeLabel?: string, live?: boolean, class?: string, children: import('svelte').Snippet, actions?: import('svelte').Snippet }}
   */
  let { tone = 'info', icon, title, href, onclose, closeLabel = 'Hinweis schließen', live = false, class: className = '', children, actions } = $props();

  const look = $derived(ALERT_TONES[tone]);
  const symbol = $derived(icon === null ? null : (icon ?? look.symbol));
</script>

<svelte:element
  this={href ? 'a' : 'div'}
  {href}
  data-el="strukturblick/alert"
  role={live ? (tone === 'error' ? 'alert' : 'status') : undefined}
  class={[
    'flex flex-wrap items-center gap-x-3 gap-y-2 text-sb-klein no-underline',
    tone === 'note' ? 'py-0' : 'px-3 py-2',
    look.box,
    href && ['hover:underline', FOCUS_RING],
    className,
  ]}
>
  <span class="flex min-w-0 flex-[1_1_20rem] items-baseline gap-2">
    {#if symbol}<Icon name={symbol} class={['shrink-0', look.icon]} />{/if}
    <span class="min-w-0">
      {#if title}<strong class="font-semibold text-sb-text-1">{title}</strong>{' '}{/if}{@render children()}
    </span>
  </span>
  {#if actions || onclose}
    <span class="ml-auto flex shrink-0 items-center gap-2">
      {@render actions?.()}
      {#if onclose}<CloseButton size="sm" label={closeLabel} onclick={onclose} class={ICON_BUTTON_TOUCH} />{/if}
    </span>
  {/if}
</svelte:element>
