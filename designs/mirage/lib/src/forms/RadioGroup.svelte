<script>
  // mirage/radio-group - Gruppe von Optionsfeldern mit Überschrift (fieldset und legend), Meldung darunter.
  // mirage/radio-cards - dieselbe Wahl als Karten: graue Fläche 16 px gerundet, gewählt weiß mit violettem Ring.
  import Radio from './Radio.svelte';
  import FieldMessage from './FieldMessage.svelte';
  import { LABEL, DESCRIPTION, CHOICE_BOX } from './classes.js';

  /**
   * @typedef {{ value: string, label: string, description?: string, disabled?: boolean }} Option
   * @type {{
   *   value?: string, options: Option[], legend?: string, description?: string, name?: string,
   *   variant?: 'list' | 'cards', orientation?: 'vertical' | 'horizontal', error?: string, disabled?: boolean,
   *   onchange?: (value: string) => void, class?: string
   * }}
   */
  let {
    value = $bindable(),
    options,
    legend,
    description,
    name,
    variant = 'list',
    orientation = 'vertical',
    error,
    disabled = false,
    onchange,
    class: className = '',
  } = $props();

  const uid = $props.id();
  const groupName = $derived(name ?? `${uid}-group`);
  const messageId = `${uid}-message`;
  const descriptionId = `${uid}-description`;
  const described = $derived([description && descriptionId, error && messageId].filter(Boolean).join(' ') || undefined);
</script>

<fieldset
  data-el={variant === 'cards' ? 'mirage/radio-cards' : 'mirage/radio-group'}
  {disabled}
  aria-describedby={described}
  class={['min-w-0', className]}
>
  {#if legend}<legend class={[LABEL, description ? 'mb-2' : 'mb-3', disabled && 'opacity-50']}>{legend}</legend>{/if}
  {#if description}<p id={descriptionId} class={[DESCRIPTION, 'mb-3']}>{description}</p>{/if}

  {#if variant === 'cards'}
    <div class={['grid gap-3', orientation === 'horizontal' ? 'sm:grid-cols-[repeat(auto-fit,minmax(12rem,1fr))]' : 'grid-cols-1']}>
      {#each options as option (option.value)}
        <label
          class={[
            'relative flex cursor-pointer gap-3 rounded-2xl bg-gray-100 p-5 ring-1 transition duration-200',
            error ? 'ring-red-500/60' : 'ring-zinc-200/50 dark:ring-white/10',
            'hover:bg-gray-200/70 has-checked:bg-white has-checked:ring-2 has-checked:ring-violet-400',
            'dark:bg-mirage dark:hover:bg-haiti dark:has-checked:bg-haiti dark:has-checked:ring-violet-400/70',
            'has-disabled:cursor-not-allowed has-disabled:opacity-50',
          ]}
        >
          <span class="relative mt-0.5 grid size-[1.125rem] shrink-0 place-items-center">
            <input
              type="radio"
              name={groupName}
              value={option.value}
              disabled={option.disabled}
              bind:group={value}
              onchange={() => onchange?.(option.value)}
              class={[CHOICE_BOX, 'rounded-full']}
            />
            <span class="pointer-events-none hidden size-1.5 rounded-full bg-accent-foreground [grid-area:1/1] peer-checked:block" aria-hidden="true"></span>
          </span>
          <span class="min-w-0">
            <span class="block text-sm font-semibold text-gray-900 dark:text-white">{option.label}</span>
            {#if option.description}
              <span class="mt-1 block text-sm leading-relaxed text-gray-600 dark:text-slate-400">{option.description}</span>
            {/if}
          </span>
        </label>
      {/each}
    </div>
  {:else}
    <div class={['flex gap-x-6 gap-y-3', orientation === 'horizontal' ? 'flex-row flex-wrap' : 'flex-col']}>
      {#each options as option (option.value)}
        <Radio
          bind:group={value}
          value={option.value}
          name={groupName}
          label={option.label}
          description={option.description}
          disabled={disabled || option.disabled}
          invalid={!!error}
          {onchange}
        />
      {/each}
    </div>
  {/if}

  {#if error}<FieldMessage id={messageId} tone="error" class="mt-3">{error}</FieldMessage>{/if}
</fieldset>
