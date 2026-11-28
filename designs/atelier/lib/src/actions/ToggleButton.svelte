<script>
  // atelier/toggle-button - Umschaltknopf (button[aria-pressed], Vorgabe 4 toggle-button): gedrückt --at-wahl mit
  // Schrift --at-text 600, Rand bleibt neutral; sonst wie der Knopf (md) oder der kleine Knopf (sm). Klick und
  // Leertaste schalten sofort. Nur mit Symbol ist es der Symbolknopf mit pressed.
  import Icon from '../foundations/Icon.svelte';
  import Counter from '../display/Counter.svelte';
  import Reason from '../helpers/Reason.svelte';
  import { sperre } from '../helpers/sperre.js';
  import { TIP_ANCHOR } from '../helpers/classes.js';
  import { BUTTON_CORE, BUTTON_VARIANTS, BUTTON_SMALL_STANDARD, BUTTON_PRESSED, PRESSED_BORDER, BUTTON_SIZES, DISABLED } from './classes.js';

  /**
   * @type {{
   *   pressed?: boolean, onchange?: (pressed: boolean) => void, size?: 'md' | 'sm',
   *   icon?: string, count?: number | string, disabled?: boolean, reason?: string, class?: string,
   *   children?: import('svelte').Snippet, [key: string]: any
   * }}
   */
  let { pressed = $bindable(false), onchange, size = 'sm', icon, count, disabled = false, reason, class: className = '', children, ...rest } = $props();

  const uid = $props.id();
  const lock = $derived(sperre(disabled, reason, `grund-${uid}`));
  const idle = $derived(size === 'sm' ? BUTTON_SMALL_STANDARD : BUTTON_VARIANTS.standard);

  function toggle() {
    pressed = !pressed;
    onchange?.(pressed);
  }
</script>

<!-- Mit Grund steht die Kurzinfo neben dem Knopf in einer Hülle, damit die Deckkraft der Sperre sie nicht trifft -->
{#if lock.reason}
  <span class={[TIP_ANCHOR, 'inline-flex']}>
    {@render knopf()}
    <Reason id={lock.id} text={lock.reason} />
  </span>
{:else}
  {@render knopf()}
{/if}

{#snippet knopf()}
<button
  type="button"
  data-el="atelier/toggle-button"
  aria-pressed={pressed}
  {...lock.attrs}
  onclick={lock.guard(toggle)}
  class={[BUTTON_CORE, BUTTON_SIZES[size], pressed ? [BUTTON_PRESSED, PRESSED_BORDER[size]] : idle, DISABLED, className]}
  {...rest}
>
  {#if icon}<Icon name={icon} />{/if}
  {@render children?.()}
  {#if count !== undefined}<Counter value={count} tone="leise" />{/if}
</button>
{/snippet}
