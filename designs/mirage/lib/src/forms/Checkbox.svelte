<script>
  // mirage/checkbox - Kästchen der UI-Bibliothek (Vorgabe E3): 18 px, Rundung .3rem, feiner Rahmen mit
  // leichtem Schatten; angehakt Akzentfläche (hell zinc-800, dunkel weiß) mit Häkchen in Gegenfarbe.
  // Auch halb gewählt (indeterminate). Beschriftung rechts, Beschreibung darunter.
  import { CHOICE_BOX, LABEL, DESCRIPTION } from './classes.js';

  /**
   * @type {{
   *   checked?: boolean, indeterminate?: boolean, label?: string, description?: string, id?: string,
   *   name?: string, value?: string, disabled?: boolean, invalid?: boolean, describedby?: string,
   *   onchange?: (checked: boolean) => void, class?: string, children?: import('svelte').Snippet, [key: string]: any
   * }}
   */
  let {
    checked = $bindable(false),
    indeterminate = $bindable(false),
    label,
    description,
    id,
    name,
    value,
    disabled = false,
    invalid = false,
    describedby,
    onchange,
    class: className = '',
    children,
    ...rest
  } = $props();

  const uid = $props.id();
  const inputId = $derived(id ?? `${uid}-input`);
  const descriptionId = `${uid}-description`;
</script>

<div data-el="mirage/checkbox" class={['grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-1.5', className]}>
  <span class="relative mt-px grid size-[1.125rem] shrink-0 place-items-center">
    <input
      type="checkbox"
      id={inputId}
      {name}
      {value}
      {disabled}
      bind:checked
      bind:indeterminate
      aria-invalid={invalid ? 'true' : undefined}
      aria-describedby={[description && descriptionId, describedby].filter(Boolean).join(' ') || undefined}
      onchange={() => onchange?.(checked)}
      class={[CHOICE_BOX, 'rounded-[.3rem] indeterminate:border-transparent indeterminate:bg-accent indeterminate:bg-none indeterminate:shadow-none dark:indeterminate:bg-accent']}
      {...rest}
    />
    <svg
      class="pointer-events-none hidden size-3 text-accent-foreground [grid-area:1/1] peer-checked:block peer-indeterminate:hidden"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
    >
      <path d="M2.5 6.25 5 8.75l4.5-5.5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    <svg class="pointer-events-none hidden size-3 text-accent-foreground [grid-area:1/1] peer-indeterminate:block" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M3 6h6" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" />
    </svg>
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
