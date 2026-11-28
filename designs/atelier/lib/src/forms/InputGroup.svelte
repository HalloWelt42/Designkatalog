<script>
  // atelier/input-group - Eingabegruppe (A4 be-wert mit Einheit, A12 Anweisung): Rahmen wie das Feld, darin vorn ein
  // Zusatz (Wort wie "#", Symbol), die Eingabe und hinten Einheit oder ein Knopf (Snippet end, etwa Senden 18 x 18).
  // Der Rahmen zeigt Schreibmarke und Fehler über seine Fläche. numeric setzt die Eingabe in Chakra Petch und
  // rechtsbündig (Zahl mit Einheit), sonst links in Barlow. Gesperrt mit Grund als Kurzinfo.
  import Icon from '../foundations/Icon.svelte';
  import Reason from '../helpers/Reason.svelte';
  import { sperre } from '../helpers/sperre.js';
  import { BARE_INPUT } from '../helpers/classes.js';
  import { FRAME_BASE, FRAME_SIZES, FRAME_ERROR, ADDON, FIELD_WIDTHS, FIELD_DISABLED, FIELD_ANCHOR } from './classes.js';

  /**
   * @type {{
   *   value?: string, label?: string, id?: string, describedby?: string, placeholder?: string, prefix?: string, icon?: string,
   *   suffix?: string, numeric?: boolean, size?: 'sm' | 'md', width?: 'voll' | 'frei' | 'b80' | 'b100' | 'b120' | 'b150' | 'b200' | 'b240' | 'b320',
   *   maxlength?: number, error?: string | boolean, disabled?: boolean, reason?: string,
   *   oninput?: (value: string) => void, onchange?: (value: string) => void, onkeydown?: (event: KeyboardEvent) => void,
   *   class?: string, end?: import('svelte').Snippet
   * }}
   */
  let {
    value = $bindable(''),
    label,
    id,
    describedby,
    placeholder,
    prefix,
    icon,
    suffix,
    numeric = false,
    size = 'sm',
    width = 'voll',
    maxlength,
    error,
    disabled = false,
    reason,
    oninput,
    onchange,
    onkeydown,
    class: className = '',
    end,
  } = $props();

  const uid = $props.id();
  const lock = $derived(sperre(disabled, reason, `grund-${uid}`));
  const described = $derived([describedby, lock.attrs['aria-describedby']].filter(Boolean).join(' ') || undefined);
</script>

<span class={[FIELD_ANCHOR, FIELD_WIDTHS[width]]}>
  <span data-el="atelier/input-group" class={[FRAME_BASE, FRAME_SIZES[size], 'w-full gap-at-l3 px-at-l4', error && FRAME_ERROR, lock.on && FIELD_DISABLED, className]}>
    {#if icon}<Icon name={icon} class={[ADDON, 'text-at-reiter']} />{/if}
    {#if prefix}<span class={[ADDON, numeric ? 'font-at-zahl text-at-zahl' : 'text-at-basis']} aria-hidden="true">{prefix}</span>{/if}
    <input
      {id}
      bind:value
      {placeholder}
      {maxlength}
      aria-label={label}
      aria-describedby={described}
      aria-invalid={error ? 'true' : undefined}
      aria-disabled={lock.attrs['aria-disabled']}
      readonly={lock.on}
      autocomplete="off"
      spellcheck="false"
      inputmode={numeric ? 'decimal' : undefined}
      oninput={() => oninput?.(value)}
      onchange={() => onchange?.(value)}
      {onkeydown}
      class={[BARE_INPUT, 'h-full flex-1 text-at-text placeholder:text-at-text-3', numeric ? 'text-right font-at-zahl text-at-zahl tabular-nums' : 'text-at-basis']}
    />
    {#if suffix}<span class={[ADDON, 'text-at-einheit']} aria-hidden="true">{suffix}</span>{/if}
    {#if end}{@render end()}{/if}
  </span>
  {#if lock.reason}<Reason id={lock.id} text={lock.reason} />{/if}
</span>
