<script>
  // kiste/toggle-button - Umschaltknopf (aria-pressed): aus wie der Standardknopf, an als Tintenfläche 600 (1.13 Wahl).
  // shape pill macht ihn zur Pille als Wahl (B14 .h-pille.wahl, C19 bei Mehrfachwahl): voll gerundet, Rand neutral,
  // an Tintenfläche, Zahl dahinter. Klick und Leertaste schalten sofort. onInk für Tintenflächen (true still,
  // 'flaeche' getönt; an als Papierfläche mit Tintenschrift).
  import Icon from '../foundations/Icon.svelte';
  import Counter from '../display/Counter.svelte';
  import DisabledReason from './DisabledReason.svelte';
  import { BUTTON_CORE, BUTTON_VARIANTS, BUTTON_SIZES, BUTTON_ICON, PILL_PART, PILL_IDLE, PILL_ACTIVE, inkLook } from './classes.js';

  /**
   * @type {{
   *   pressed?: boolean, onchange?: (pressed: boolean) => void, shape?: 'button' | 'pill', size?: 'sm' | 'md',
   *   icon?: string, count?: number | string, onInk?: boolean | 'flaeche', disabled?: boolean, reason?: string, class?: string,
   *   children?: import('svelte').Snippet, [key: string]: any
   * }}
   */
  let {
    pressed = $bindable(false),
    onchange,
    shape = 'button',
    size = 'md',
    icon,
    count,
    onInk = false,
    disabled = false,
    reason,
    class: className = '',
    children,
    ...rest
  } = $props();

  const uid = $props.id();
  const showReason = $derived(disabled && !!reason);

  function toggle() {
    pressed = !pressed;
    onchange?.(pressed);
  }
</script>

<button
  type="button"
  data-el="kiste/toggle-button"
  aria-pressed={pressed}
  {disabled}
  aria-describedby={showReason ? `grund-${uid}` : undefined}
  title={showReason ? reason : undefined}
  onclick={toggle}
  class={[
    shape === 'pill' ? [PILL_PART, pressed ? PILL_ACTIVE : PILL_IDLE] : [BUTTON_CORE, inkLook(pressed, onInk, BUTTON_VARIANTS.standard), BUTTON_SIZES[size]],
    className,
  ]}
  {...rest}
>
  {#if pressed && shape === 'pill'}<Icon name="check" class="text-ki-icon-klein" />{:else if icon}<Icon name={icon} class={BUTTON_ICON} />{/if}
  {@render children?.()}
  {#if count !== undefined}<Counter value={count} tone="pille" />{/if}
</button>
{#if showReason}<DisabledReason id="grund-{uid}" text={reason} />{/if}
