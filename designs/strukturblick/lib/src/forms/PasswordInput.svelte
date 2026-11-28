<script>
  // strukturblick/password-input - Kennwortfeld: Feld (A5) mit Schloss vorn und Zeigen und Verbergen als kleiner
  // stiller Umschalter am Ende (fa-eye, fa-eye-slash). strength zeigt darunter die Kennwortstärke in Blöcken
  // (für neue Kennwörter); bei der Anmeldung bleibt sie weg. Zustände wie das Feld.
  import Input from './Input.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import PasswordStrength from './PasswordStrength.svelte';

  /**
   * @type {{
   *   value?: string, label?: string, id?: string, placeholder?: string, autocomplete?: 'current-password' | 'new-password',
   *   strength?: boolean, invalid?: boolean, disabled?: boolean, describedby?: string, ref?: HTMLInputElement | null,
   *   class?: string, [key: string]: any
   * }}
   */
  let {
    value = $bindable(''),
    label,
    id,
    placeholder,
    autocomplete = 'current-password',
    strength = false,
    invalid = false,
    disabled = false,
    describedby,
    ref = $bindable(null),
    class: className = '',
    ...rest
  } = $props();

  const uid = $props.id();
  let visible = $state(false);
</script>

<div data-el="strukturblick/password-input" class={['flex min-w-0 flex-col gap-2', className]}>
  <Input
    type={visible ? 'text' : 'password'}
    icon="lock"
    bind:value
    bind:ref
    {id}
    {label}
    {placeholder}
    {autocomplete}
    {invalid}
    {disabled}
    describedby={[describedby, strength && `${uid}-staerke`].filter(Boolean).join(' ') || undefined}
    spellcheck="false"
    {...rest}
  >
    {#snippet end()}
      <IconButton
        size="xs"
        variant="quiet"
        icon={visible ? 'eye-slash' : 'eye'}
        label={visible ? 'Kennwort verbergen' : 'Kennwort zeigen'}
        {disabled}
        class="-mr-1.5"
        onclick={() => (visible = !visible)}
      />
    {/snippet}
  </Input>
  {#if strength}<PasswordStrength id="{uid}-staerke" password={value} />{/if}
</div>
