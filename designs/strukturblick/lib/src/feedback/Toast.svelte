<script>
  // strukturblick/toast - Meldung mit Rückgängig (Vorgabe B15): schwebende Fläche mit Symbol, Satz und Aktion als Knopf
  // (meist "Rückgängig"), dazu Schließen. Arten success (Haken, gut, role status), info (Akzent), error (Fehler, role
  // alert). placement fixed steht waagrecht mittig über Fuß und Konsolenleiste (raised noch höher, über dem Tabellenfuß),
  // inline steht an Ort und Stelle (Muster, Telefon-Band). duration schließt nach so vielen Millisekunden (0 = nie).
  import Icon from '../foundations/Icon.svelte';
  import Button from '../actions/Button.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import { TOAST_TONES } from './classes.js';

  /**
   * @type {{ tone?: 'success' | 'info' | 'error', action?: string, actionIcon?: string, onaction?: () => void,
   *   onclose?: () => void, placement?: 'fixed' | 'raised' | 'inline', duration?: number, class?: string,
   *   children: import('svelte').Snippet }}
   */
  let {
    tone = 'success',
    action,
    actionIcon = 'rotate-left',
    onaction,
    onclose,
    placement = 'fixed',
    duration = 0,
    class: className = '',
    children,
  } = $props();

  const look = $derived(TOAST_TONES[tone]);
  const places = {
    fixed: 'fixed bottom-[calc(var(--sb-fuss-hoehe)+var(--sb-knopf-hoehe)+1.75rem)] left-1/2 z-20 -translate-x-1/2',
    raised: 'fixed bottom-[calc(var(--sb-fuss-hoehe)+var(--sb-knopf-hoehe)*2+3rem)] left-1/2 z-20 -translate-x-1/2',
    inline: 'relative',
  };

  $effect(() => {
    if (!duration || !onclose) return;
    const timer = setTimeout(onclose, duration);
    return () => clearTimeout(timer);
  });
</script>

<div
  data-el="strukturblick/toast"
  role={look.role}
  class={[
    'flex max-w-[calc(100vw-2rem)] items-center gap-3 bg-sb-panel py-2 pr-2 pl-4 text-sb-klein sb-schwebend',
    places[placement],
    className,
  ]}
>
  <Icon name={look.icon} class={look.cls} />
  <span class="min-w-0">{@render children()}</span>
  {#if action}<Button icon={actionIcon} onclick={onaction}>{action}</Button>{/if}
  {#if onclose}<CloseButton size="sm" label="Meldung schließen" onclick={onclose} />{/if}
</div>
