<script>
  // strukturblick/text-input - Eingabefeld (Vorgabe A5 .feld): eingelassene, beschreibbare Mulde ohne Ecken mit Symbol
  // vorn, Eingabe und Platz am Ende (Snippet end: Knöpfe, Tasten, Einheit). mono für Werte, Pfade und Kennungen.
  // Größen sm (Zeile), md (Knopfhöhe), lg (Telefon 46 px), xl (Befehlspalette, Knopfhöhe + 10 px, Titelschrift), dense mit knappem Innenrand. Zustände: Fokus mit Akzentrahmen außen, Fehler und
  // gültig mit innerer Linie, gesperrt mit Deckkraft 0,45. Auf Telefonen nie unter 16 px Schrift.
  // kind ordnet die Kennung zu, wenn ein anderes Bauteil das Feld als Wurzel nutzt (Suchfeld, Eingabegruppe).
  // Der Feldrahmen hat keine Breite: als Block füllt er den Träger, sonst setzt der Aufrufer sie über class.
  import Icon from '../foundations/Icon.svelte';
  import { FIELD_BASE, FIELD_PAD, FIELD_SIZES, FIELD_STATES, FIELD_DISABLED, FIELD_ICON, INPUT_RESET, MONO } from './classes.js';

  /**
   * @type {{
   *   value?: string, type?: string, id?: string, name?: string, placeholder?: string, label?: string,
   *   icon?: string, mono?: boolean, size?: 'sm' | 'md' | 'lg' | 'xl', invalid?: boolean, valid?: boolean,
   *   disabled?: boolean, readonly?: boolean, describedby?: string, dense?: boolean,
   *   kind?: 'text' | 'search' | 'group',
   *   ref?: HTMLInputElement | null, class?: string, inputClass?: string,
   *   start?: import('svelte').Snippet, end?: import('svelte').Snippet, [key: string]: any
   * }}
   */
  let {
    value = $bindable(''),
    type = 'text',
    id,
    name,
    placeholder,
    label,
    icon,
    mono = false,
    size = 'md',
    invalid = false,
    valid = false,
    disabled = false,
    readonly = false,
    describedby,
    dense = false,
    kind = 'text',
    ref = $bindable(null),
    class: className = '',
    inputClass = '',
    start,
    end,
    ...rest
  } = $props();

  const ids = {
    text: 'strukturblick/text-input',
    search: 'strukturblick/search-input',
    group: 'strukturblick/input-group',
  };

  const state = $derived(invalid ? 'error' : valid ? 'success' : 'idle');
</script>

<!-- Ein Klick irgendwo in den Rahmen setzt den Fokus in die Eingabe (wie label.feld der Vorlage) -->
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div
  data-el={ids[kind]}
  class={[FIELD_BASE, FIELD_PAD[dense ? 'dense' : 'normal'], FIELD_SIZES[size], FIELD_STATES[state], disabled && FIELD_DISABLED, mono && 'font-sb-mono', className]}
  onclick={(event) => {
    if (event.target === event.currentTarget) ref?.focus();
  }}
>
  {#if icon}<Icon name={icon} class={FIELD_ICON} />{/if}
  {@render start?.()}
  <input
    bind:this={ref}
    bind:value
    {type}
    {id}
    {name}
    {placeholder}
    {disabled}
    {readonly}
    aria-label={label}
    aria-invalid={invalid ? 'true' : undefined}
    aria-describedby={describedby}
    class={[INPUT_RESET, mono && MONO, inputClass]}
    {...rest}
  />
  {#if valid && !invalid}<Icon name="check" class="shrink-0 text-sb-gut" label="gültig" />{/if}
  {@render end?.()}
</div>
