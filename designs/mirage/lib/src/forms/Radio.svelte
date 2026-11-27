<script>
  // mirage/radio - Optionsfeld in der Machart des Kästchens (E3): Kreis 18 px, gewählt Akzentfläche mit
  // Punkt in Gegenfarbe. Über group an eine gemeinsame Wahl gebunden.
  import { CHOICE_BOX, LABEL, DESCRIPTION } from './classes.js';

  /**
   * @type {{
   *   group?: string, value: string, label?: string, description?: string, id?: string, name?: string,
   *   disabled?: boolean, invalid?: boolean, onchange?: (value: string) => void, class?: string,
   *   children?: import('svelte').Snippet, [key: string]: any
   * }}
   */
  let {
    group = $bindable(),
    value,
    label,
    description,
    id,
    name,
    disabled = false,
    invalid = false,
    onchange,
    class: className = '',
    children,
    ...rest
  } = $props();

  const uid = $props.id();
  const inputId = $derived(id ?? `${uid}-input`);
  const descriptionId = `${uid}-description`;
</script>

<div data-el="mirage/radio" class={['grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-1.5', className]}>
  <span class="relative mt-px grid size-[1.125rem] shrink-0 place-items-center">
    <input
      type="radio"
      id={inputId}
      {name}
      {value}
      {disabled}
      bind:group
      data-invalid={invalid ? '' : undefined}
      aria-describedby={description ? descriptionId : undefined}
      onchange={() => onchange?.(value)}
      class={[CHOICE_BOX, 'rounded-full']}
      {...rest}
    />
    <span class="pointer-events-none hidden size-1.5 rounded-full bg-accent-foreground [grid-area:1/1] peer-checked:block" aria-hidden="true"></span>
  </span>
  {#if label || children}
    <label for={inputId} class={[LABEL, 'cursor-pointer', disabled && 'cursor-default opacity-50']}>
      {#if children}{@render children()}{:else}{label}{/if}
    </label>
  {/if}
  {#if description}
    <p id={descriptionId} class={[DESCRIPTION, 'col-start-2', disabled && 'opacity-50']}>{description}</p>
  {/if}
</div>
