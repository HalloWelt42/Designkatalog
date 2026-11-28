<script>
  // strukturblick/input-group - Eingabegruppe (Vorgabe A5 .tb-filter, .vw-umbenennen): ein Feld mit Symbol, Name im
  // Feld (.tb-feld-name, verschwindet, wenn das Feld schmaler als 16rem wird), Eingabe, Einheit am Ende, Leeren als
  // kleiner stiller Symbolknopf und Platz für Knöpfe (Snippet end, etwa Bestätigen primär und Abbrechen still).
  // Alles liegt in einer Mulde; Fokus, Fehler und gesperrt wie das Feld.
  import Input from './Input.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import { FIELD_NAME } from './classes.js';

  /**
   * @type {{
   *   value?: string, label: string, fieldName?: string, unit?: string, icon?: string, mono?: boolean,
   *   clearable?: boolean, clearLabel?: string, size?: 'sm' | 'md' | 'lg', invalid?: boolean, valid?: boolean,
   *   disabled?: boolean, ref?: HTMLInputElement | null, class?: string, end?: import('svelte').Snippet,
   *   [key: string]: any
   * }}
   */
  let {
    value = $bindable(''),
    label,
    fieldName,
    unit,
    icon,
    mono = false,
    clearable = false,
    clearLabel = 'Leeren',
    size = 'md',
    invalid = false,
    valid = false,
    disabled = false,
    ref = $bindable(null),
    class: className = '',
    end: after,
    ...rest
  } = $props();
</script>

<Input
  kind="group"
  bind:value
  bind:ref
  {label}
  {icon}
  {mono}
  {size}
  {invalid}
  {valid}
  {disabled}
  class={['@container', className]}
  {...rest}
>
  {#snippet start()}
    {#if fieldName}<span class={[FIELD_NAME, '@max-[16rem]:hidden']} aria-hidden="true">{fieldName}</span>{/if}
  {/snippet}
  {#snippet end()}
    {#if unit}<span class="shrink-0 font-sb-mono text-sb-klein whitespace-nowrap text-sb-text-3">{unit}</span>{/if}
    {#if clearable && value && !disabled}
      <IconButton size="xs" variant="quiet" icon="xmark" label={clearLabel} class="-mr-1.5" onclick={() => ((value = ''), ref?.focus())} />
    {/if}
    {@render after?.()}
  {/snippet}
</Input>
