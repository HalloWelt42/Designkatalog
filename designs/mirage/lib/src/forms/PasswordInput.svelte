<script>
  // mirage/password-input - Kennwortfeld der Anmeldung (E4): rechts die Taste zum Zeigen und Verbergen
  // (Auge, 32 px, leise Fläche beim Überfahren). Mit strength zeigt es darunter die Kennwortstärke.
  import Input from './Input.svelte';
  import PasswordStrength from './PasswordStrength.svelte';
  import Icon from '../icons/Icon.svelte';
  import { FIELD_BUTTON } from './classes.js';

  /**
   * @type {{
   *   value?: string, id?: string, invalid?: boolean, valid?: boolean, disabled?: boolean, describedby?: string,
   *   strength?: boolean, rules?: boolean, autocomplete?: string, class?: string, [key: string]: any
   * }}
   */
  let {
    value = $bindable(''),
    id,
    invalid = false,
    valid = false,
    disabled = false,
    describedby,
    strength = false,
    rules = false,
    autocomplete = 'current-password',
    class: className = '',
    ...rest
  } = $props();

  let visible = $state(false);
  const uid = $props.id();
  const strengthId = `${uid}-strength`;
  const described = $derived([describedby, strength && strengthId].filter(Boolean).join(' ') || undefined);
</script>

{#snippet toggle()}
  <button
    type="button"
    class={[FIELD_BUTTON, '-me-1']}
    aria-label={visible ? 'Kennwort verbergen' : 'Kennwort zeigen'}
    aria-pressed={visible}
    {disabled}
    onclick={() => (visible = !visible)}
  >
    <Icon name={visible ? 'eye-slash' : 'eye'} class="text-sm" />
  </button>
{/snippet}

<div data-el="mirage/password-input" class={['space-y-3', className]}>
  <Input
    bind:value
    type={visible ? 'text' : 'password'}
    {id}
    {invalid}
    {valid}
    {disabled}
    {autocomplete}
    describedby={described}
    trailing={toggle}
    {...rest}
  />
  {#if strength}
    <PasswordStrength id={strengthId} {value} {rules} />
  {/if}
</div>
