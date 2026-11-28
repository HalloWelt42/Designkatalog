<script>
  // kiste/password-input - Kennwortfeld: Eingabefeld mit Augen-Knopf am Ende (nackter Symbolknopf), der zwischen
  // verdeckt und sichtbar schaltet (aria-pressed). Fokus am Rahmen als Messing getönter Feldgrund, nie Ring.
  import IconButton from '../actions/IconButton.svelte';
  import { getField } from './context.js';
  import { FIELD_BASE, FIELD_SIZE, FIELD_PAD, FIELD_BLOCK, fieldSurface } from './classes.js';

  /** @type {{ value?: string, autocomplete?: string, invalid?: boolean, disabled?: boolean, id?: string, class?: string, [key: string]: any }} */
  let { value = $bindable(''), autocomplete = 'current-password', invalid, disabled, id, class: className = '', ...rest } = $props();

  const field = getField();
  const isInvalid = $derived(invalid ?? field?.invalid ?? false);
  const isDisabled = $derived(disabled ?? field?.disabled ?? false);
  let shown = $state(false);
</script>

<div data-el="kiste/password-input" class={['relative grid min-w-0', className]}>
  <input
    bind:value
    type={shown ? 'text' : 'password'}
    {autocomplete}
    id={id ?? field?.id}
    aria-describedby={field?.describedby}
    aria-invalid={isInvalid || undefined}
    disabled={isDisabled}
    class={[FIELD_BASE, FIELD_SIZE.md, FIELD_PAD, fieldSurface({ invalid: isInvalid }), FIELD_BLOCK, 'pr-ki-griff pl-ki-feld-innen-x']}
    {...rest}
  />
  <span class="absolute inset-y-0 right-0 grid place-items-center">
    <IconButton
      variant="bare"
      size="sm"
      icon={shown ? 'eye-slash' : 'eye'}
      label={shown ? 'Kennwort verdecken' : 'Kennwort zeigen'}
      aria-pressed={shown}
      disabled={isDisabled}
      onclick={() => (shown = !shown)}
    />
  </span>
</div>
