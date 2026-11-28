<script>
  // dateiregie/password-input - Kennwortfeld: Eingabefeld mit Zeigen-Knopf dahinter (Symbolknopf 36 px, gedrückt
  // solange das Kennwort sichtbar ist, Auge fa-eye bzw. fa-eye-slash). Fokus, Fehler und gesperrt wie das Feld.
  import Input from './Input.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import InputGroup from './InputGroup.svelte';

  /**
   * @type {{
   *   value?: string, visible?: boolean, invalid?: boolean, disabled?: boolean, describedby?: string,
   *   autocomplete?: 'current-password' | 'new-password', class?: string, [key: string]: any
   * }}
   */
  let { value = $bindable(''), visible = $bindable(false), invalid = false, disabled = false, describedby, autocomplete = 'current-password', class: className = '', ...rest } = $props();
</script>

<div data-el="dateiregie/password-input" class={['min-w-0', className]}>
  <InputGroup>
    <Input bind:value type={visible ? 'text' : 'password'} {invalid} {disabled} {describedby} {autocomplete} spellcheck="false" {...rest} />
    {#snippet end()}
      <IconButton
        label={visible ? 'Kennwort verbergen' : 'Kennwort zeigen'}
        icon={visible ? 'eye-slash' : 'eye'}
        iconVariant="regular"
        pressed={visible}
        {disabled}
        onclick={() => (visible = !visible)}
      />
    {/snippet}
  </InputGroup>
</div>
