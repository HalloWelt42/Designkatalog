<script>
  // strukturblick/checkbox - Haken (Vorgabe A8): Kästchen mit festen 20 px ohne native Eingabe. Aus eingelassen und
  // leer, an erhaben in der Akzentfläche mit Häkchen, teils (mixed) eingelassen mit Strich. Hover zeigt das Häkchen
  // leise vor, gesperrt 0,45, Fehler mit roter Innenlinie. Mit Text (Snippet children) ist die ganze Zeile die Taste
  // (.br-ankreuzen), ohne Text braucht es label. Leertaste und Klick schalten sofort (role checkbox).
  // name und value legen ein verstecktes Formularfeld an, solange der Haken gesetzt ist.
  import Icon from '../foundations/Icon.svelte';
  import { CHECK_BOX, CHECK_STATES, CHECK_HOVER, CHECK_ERROR, CHOICE_LABEL, FOCUS_RING } from './classes.js';
  import { DISABLED } from '../actions/classes.js';

  /**
   * @type {{
   *   checked?: boolean, mixed?: boolean, onchange?: (checked: boolean) => void, label?: string, id?: string,
   *   name?: string, value?: string, invalid?: boolean, disabled?: boolean, describedby?: string, class?: string,
   *   children?: import('svelte').Snippet, after?: import('svelte').Snippet
   * }}
   */
  let {
    checked = $bindable(false),
    mixed = $bindable(false),
    onchange,
    label,
    id,
    name,
    value = 'an',
    invalid = false,
    disabled = false,
    describedby,
    class: className = '',
    children,
    after,
  } = $props();

  const state = $derived(mixed ? 'mixed' : checked ? 'on' : 'off');

  function toggle() {
    checked = mixed ? true : !checked;
    mixed = false;
    onchange?.(checked);
  }
</script>

<button
  type="button"
  role="checkbox"
  data-el="strukturblick/checkbox"
  {id}
  aria-checked={mixed ? 'mixed' : checked}
  aria-label={children ? undefined : label}
  aria-invalid={invalid ? 'true' : undefined}
  aria-describedby={describedby}
  title={children ? undefined : label}
  {disabled}
  onclick={toggle}
  class={[CHOICE_LABEL, 'min-h-5 whitespace-nowrap', FOCUS_RING, DISABLED, className]}
>
  <span class={[CHECK_BOX, invalid && state !== 'on' ? CHECK_ERROR[state] : CHECK_STATES[state], state === 'off' && !disabled && CHECK_HOVER]}>
    <Icon name={mixed ? 'minus' : 'check'} />
  </span>
  {#if children}<span class="min-w-0">{@render children()}</span>{/if}
  {@render after?.()}
  {#if name && checked && !mixed}<input type="hidden" {name} {value} />{/if}
</button>
