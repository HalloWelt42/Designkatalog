<script>
  // mirage/toggle-group - Auswahlgruppe aus Umschaltknöpfen: genau eine Wahl (Optionsgruppe) oder
  // mehrere (multiple). Gesteuert über value; ein Klick auf die schon gewählte Taste ändert bei Einzelwahl nichts.
  // Pfeiltasten wechseln die Wahl wie in einer Optionsgruppe.
  import ToggleButton from './ToggleButton.svelte';

  /**
   * @type {{
   *   options: Array<{ value: string, label: string, icon?: string, disabled?: boolean }>,
   *   value?: string | string[], multiple?: boolean, label: string,
   *   size?: 'sm' | 'md', shape?: 'rounded' | 'pill', onchange?: (value: string | string[]) => void, class?: string
   * }}
   */
  let { options, value = $bindable(), multiple = false, label, size = 'sm', shape = 'pill', onchange, class: className = '' } = $props();

  const isOn = (v) => (multiple ? (value ?? []).includes(v) : value === v);

  function choose(v) {
    if (multiple) {
      const list = value ?? [];
      value = list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
    } else {
      if (value === v) return;
      value = v;
    }
    onchange?.(value);
  }

  function onkeydown(event) {
    if (multiple || !['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(event.key)) return;
    event.preventDefault();
    const enabled = options.filter((o) => !o.disabled);
    const index = enabled.findIndex((o) => o.value === value);
    const step = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1;
    const next = enabled[(index + step + enabled.length) % enabled.length];
    choose(next.value);
    /** @type {HTMLElement} */ (event.currentTarget).querySelector(`[data-value="${next.value}"] button`)?.focus();
  }
</script>

<div
  data-el="mirage/toggle-group"
  role={multiple ? 'group' : 'radiogroup'}
  aria-label={label}
  class={['flex flex-wrap gap-2', className]}
  {onkeydown}
>
  {#each options as option (option.value)}
    <span data-value={option.value} class="contents">
      <ToggleButton
        controlled
        role={multiple ? undefined : 'radio'}
        pressed={isOn(option.value)}
        icon={option.icon}
        disabled={option.disabled}
        {size}
        {shape}
        onchange={() => choose(option.value)}
      >
        {option.label}
      </ToggleButton>
    </span>
  {/each}
</div>
