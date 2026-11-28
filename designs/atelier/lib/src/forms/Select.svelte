<script>
  // atelier/select - Auswahlfeld (A7 .be-auswahl): natives select im Stil der Werkbank (Tastatur und Vorleser wie
  // gewohnt), sm 20 px ohne Ecke, md 22 px mit Ecke 2 px; --at-feld, Rand --at-rand, Pfeil 7 x 4 in --at-text-2.
  // Überfahren und Fokus färben die Fläche --at-flaeche-2, der Rand bleibt (Abweichung A7). Optionen auch in Gruppen,
  // einzelne gesperrt. Gesperrt mit Grund als Kurzinfo; error tönt den Grund. label ist der Name für Vorleser.
  import Reason from '../helpers/Reason.svelte';
  import { sperre } from '../helpers/sperre.js';
  import { SELECT_WRAP, SELECT_BASE, SELECT_SIZES, INPUT_ERROR, FIELD_WIDTHS, FIELD_DISABLED, FIELD_ANCHOR } from './classes.js';

  /**
   * @typedef {{ value: string, label: string, disabled?: boolean }} Option
   * @typedef {{ group: string, options: Option[] }} Group
   * @type {{
   *   value?: string, options: (Option | Group)[], label?: string, id?: string, describedby?: string, size?: 'sm' | 'md',
   *   width?: 'voll' | 'frei' | 'b80' | 'b100' | 'b120' | 'b150' | 'b200' | 'b240' | 'b320', error?: string | boolean, disabled?: boolean, reason?: string,
   *   onchange?: (value: string) => void, class?: string
   * }}
   */
  let {
    value = $bindable(),
    options,
    label,
    id,
    describedby,
    size = 'sm',
    width = 'voll',
    error,
    disabled = false,
    reason,
    onchange,
    class: className = '',
  } = $props();

  const uid = $props.id();
  const lock = $derived(sperre(disabled, reason, `grund-${uid}`));
  const described = $derived([describedby, lock.attrs['aria-describedby']].filter(Boolean).join(' ') || undefined);
  /** Gesperrt bleibt der Wert stehen: jede Änderung wird zurückgenommen */
  let before = value;

  /** @param {Event & { currentTarget: HTMLSelectElement }} event */
  function change(event) {
    if (lock.on) {
      event.currentTarget.value = before ?? '';
      value = before;
      return;
    }
    before = value;
    onchange?.(event.currentTarget.value);
  }
</script>

<span class={[FIELD_ANCHOR, FIELD_WIDTHS[width]]}>
  <span class={[SELECT_WRAP, 'w-full', lock.on && FIELD_DISABLED]}>
    <select
      data-el="atelier/select"
      {id}
      bind:value
      aria-label={label}
      aria-describedby={described}
      aria-invalid={error ? 'true' : undefined}
      aria-disabled={lock.attrs['aria-disabled']}
      onfocus={() => (before = value)}
      onchange={change}
      onmousedown={(e) => lock.on && e.preventDefault()}
      onkeydown={(e) => lock.on && e.key !== 'Tab' && e.preventDefault()}
      class={[SELECT_BASE, SELECT_SIZES[size], error && INPUT_ERROR, lock.on && 'hover:bg-at-feld', className]}
    >
      {#each options as entry ('group' in entry ? `g-${entry.group}` : entry.value)}
        {#if 'group' in entry}
          <optgroup label={entry.group}>
            {#each entry.options as option (option.value)}<option value={option.value} disabled={option.disabled}>{option.label}</option>{/each}
          </optgroup>
        {:else}
          <option value={entry.value} disabled={entry.disabled}>{entry.label}</option>
        {/if}
      {/each}
    </select>
  </span>
  {#if lock.reason}<Reason id={lock.id} text={lock.reason} />{/if}
</span>
