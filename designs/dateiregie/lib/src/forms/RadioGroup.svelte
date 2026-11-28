<script>
  // dateiregie/radio-group - Optionsgruppe (Abschnitt 4 radio): Liste aus Optionsfeldern mit Beschriftung und
  // wahlweise einem Satz je Option, senkrecht (Lücke 4 px) oder waagrecht (umbrechend, Lücke 16 px).
  // Eine Option ist gewählt; Pfeiltasten wechseln (System), Teile ohne Wirkung sind gesperrt.
  // Die Gruppe ist ein fieldset mit unsichtbarer oder sichtbarer Legende (Etikett).
  import Radio from './Radio.svelte';
  import { LABEL } from '../foundations/classes.js';
  import { VISUALLY_HIDDEN } from '../helpers/classes.js';

  /**
   * @typedef {{ value: string, label: string, help?: string, disabled?: boolean }} Option
   * @type {{
   *   options: Option[], value?: string, label: string, showLabel?: boolean, name?: string,
   *   orientation?: 'vertical' | 'horizontal', disabled?: boolean, onchange?: (value: string) => void, class?: string
   * }}
   */
  let {
    options,
    value = $bindable(options[0]?.value ?? ''),
    label,
    showLabel = false,
    name,
    orientation = 'vertical',
    disabled = false,
    onchange,
    class: className = '',
  } = $props();
  const uid = $props.id();
  const groupName = $derived(name ?? `${uid}-wahl`);
</script>

<fieldset data-el="dateiregie/radio-group" {disabled} class={['m-0 min-w-0 border-0 p-0', className]}>
  <legend class={showLabel ? [LABEL, 'mb-1 p-0'] : VISUALLY_HIDDEN}>{label}</legend>
  <div class={orientation === 'vertical' ? 'grid justify-items-start gap-1' : 'flex flex-wrap gap-x-4 gap-y-1'}>
    {#each options as option (option.value)}
      <Radio bind:group={value} value={option.value} name={groupName} help={option.help} disabled={option.disabled} onchange={() => onchange?.(value)}>
        {option.label}
      </Radio>
    {/each}
  </div>
</fieldset>
