<script>
  // strukturblick/switch - Schalter (Vorgabe A11): Mulde mit festen 46 x 26 px und erhabenem Schieber 20 px.
  // Aus: Schieber links auf der Mulde; an: Schieber rechts, die Mulde wird Akzentfläche und behält ihren Innenschatten.
  // Ohne Übergang, wächst nicht mit der Schriftstufe. Klick und Leertaste schalten sofort (role switch).
  // Mit Text (Snippet children) steht er links oder rechts daneben und gehört zur Taste; ohne Text braucht es label.
  // Gesperrt 0,45, etwa während des Speicherns.
  import { SWITCH_TRACK, SWITCH_STATES, SWITCH_KNOB, CHOICE_LABEL, FOCUS_RING } from './classes.js';
  import { DISABLED } from '../actions/classes.js';

  /**
   * @type {{
   *   checked?: boolean, onchange?: (checked: boolean) => void, label?: string, id?: string, name?: string,
   *   textSide?: 'start' | 'end', disabled?: boolean, describedby?: string, class?: string,
   *   children?: import('svelte').Snippet
   * }}
   */
  let {
    checked = $bindable(false),
    onchange,
    label,
    id,
    name,
    textSide = 'end',
    disabled = false,
    describedby,
    class: className = '',
    children,
  } = $props();

  function toggle() {
    checked = !checked;
    onchange?.(checked);
  }
</script>

<button
  type="button"
  role="switch"
  data-el="strukturblick/switch"
  {id}
  aria-checked={checked}
  aria-label={children ? undefined : label}
  aria-describedby={describedby}
  title={children ? undefined : label}
  {disabled}
  onclick={toggle}
  class={[CHOICE_LABEL, textSide === 'start' && 'flex-row-reverse', FOCUS_RING, DISABLED, className]}
>
  <span class={[SWITCH_TRACK, SWITCH_STATES[checked ? 'on' : 'off']]}><span class={SWITCH_KNOB}></span></span>
  {#if children}<span class="min-w-0">{@render children()}</span>{/if}
  {#if name}<input type="hidden" {name} value={checked ? 'an' : 'aus'} />{/if}
</button>
