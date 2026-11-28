<script>
  // dateiregie/toggle-button - Umschaltknopf (button[aria-pressed]): gedrückt --dr-akzent-weich mit Akzentschrift und
  // ohne Rand, sonst wie der Standardknopf. Beim Überfahren bleibt der Akzentgrund (Festlegung 7.10).
  // Klick und Leertaste schalten sofort.
  import Icon from '../foundations/Icon.svelte';
  import Counter from '../display/Counter.svelte';
  import { BUTTON_BASE, BUTTON_VARIANTS, BUTTON_PRESSED, BUTTON_SIZES, DISABLED } from './classes.js';

  /**
   * @type {{
   *   pressed?: boolean, onchange?: (pressed: boolean) => void, size?: 'sm' | 'md' | 'lg',
   *   icon?: string, count?: number | string, disabled?: boolean, class?: string,
   *   children?: import('svelte').Snippet, [key: string]: any
   * }}
   */
  let {
    pressed = $bindable(false),
    onchange,
    size = 'md',
    icon,
    count,
    disabled = false,
    class: className = '',
    children,
    ...rest
  } = $props();

  function toggle() {
    pressed = !pressed;
    onchange?.(pressed);
  }
</script>

<button
  type="button"
  data-el="dateiregie/toggle-button"
  aria-pressed={pressed}
  {disabled}
  onclick={toggle}
  class={[BUTTON_BASE, pressed ? BUTTON_PRESSED : BUTTON_VARIANTS.standard, BUTTON_SIZES[size], DISABLED, className]}
  {...rest}
>
  {#if icon}<Icon name={icon} />{/if}
  {@render children?.()}
  {#if count !== undefined}<Counter value={count} />{/if}
</button>
