<script>
  // dateiregie/select - Auswahl (Vorgabe A2): Feld mit eigenem flachem Pfeil aus zwei Verläufen, kein Systempfeil.
  // Optionen als Liste { value, label, disabled }; Gruppen als { group, options } (optgroup, etwa "Profil Allgemein").
  // placeholder steht als erste Option mit leerem Wert ("Vorlagen"). Lange Werte enden mit Auslassung.
  // Fokus über den Grund, Fehler und Warnung über den weichen Grund (Rand neutral), gesperrt mit Pfeil in --dr-text-3. Breite: voll, außer block={false}.
  import { FIELD_BASE, FIELD_BLOCK, FIELD_SIZES, SELECT } from './classes.js';

  /**
   * @typedef {{ value: string, label: string, disabled?: boolean }} Option
   * @typedef {{ group: string, options: Option[] }} Group
   * @type {{
   *   options: (Option | Group)[], value?: string, placeholder?: string, size?: 'sm' | 'md' | 'lg',
   *   invalid?: boolean, warning?: boolean, disabled?: boolean, block?: boolean, onchange?: (value: string) => void,
   *   describedby?: string, class?: string, [key: string]: any
   * }}
   */
  let {
    options,
    value = $bindable(''),
    placeholder,
    size = 'md',
    invalid = false,
    warning = false,
    disabled = false,
    block = true,
    onchange,
    describedby,
    class: className = '',
    ...rest
  } = $props();
</script>

<select
  bind:value
  data-el="dateiregie/select"
  {disabled}
  aria-invalid={invalid ? 'true' : undefined}
  data-warn={warning && !invalid ? '' : undefined}
  aria-describedby={describedby}
  onchange={() => onchange?.(value)}
  class={[FIELD_BASE, FIELD_SIZES[size], SELECT, block && FIELD_BLOCK, className]}
  {...rest}
>
  {#if placeholder !== undefined}<option value="">{placeholder}</option>{/if}
  {#each options as entry ('group' in entry ? `g:${entry.group}` : entry.value)}
    {#if 'group' in entry}
      <optgroup label={entry.group}>
        {#each entry.options as option (option.value)}
          <option value={option.value} disabled={option.disabled}>{option.label}</option>
        {/each}
      </optgroup>
    {:else}
      <option value={entry.value} disabled={entry.disabled}>{entry.label}</option>
    {/if}
  {/each}
</select>
