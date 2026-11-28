<script>
  // mirage/switch - Schalter für An und Aus: Spur leicht getönt, an in Akzentfläche (hell zinc-800, dunkel weiß),
  // der Knopf gleitet in 200 ms zur Seite. Beschriftung rechts oder links, Beschreibung darunter.
  import { LABEL, DESCRIPTION } from './classes.js';

  /**
   * @type {{
   *   checked?: boolean, label?: string, description?: string, id?: string, size?: 'sm' | 'md',
   *   labelPosition?: 'end' | 'start', disabled?: boolean, onchange?: (checked: boolean) => void, class?: string
   * }}
   */
  let {
    checked = $bindable(false),
    label,
    description,
    id,
    size = 'md',
    labelPosition = 'end',
    disabled = false,
    onchange,
    class: className = '',
  } = $props();

  const uid = $props.id();
  const buttonId = $derived(id ?? `${uid}-switch`);
  const descriptionId = `${uid}-description`;
  const labelId = `${uid}-label`;

  const sizes = {
    sm: { track: 'h-4 w-7', thumb: 'size-3 translate-x-0.5 group-aria-checked:translate-x-[0.875rem]' },
    md: { track: 'h-5 w-8', thumb: 'size-3.5 translate-x-[0.1875rem] group-aria-checked:translate-x-[0.9375rem]' },
  };

  function toggle() {
    checked = !checked;
    onchange?.(checked);
  }
</script>

<div
  data-el="mirage/switch"
  class={[
    'grid items-start gap-x-3 gap-y-1.5',
    labelPosition === 'start' ? 'grid-cols-[minmax(0,1fr)_auto]' : 'grid-cols-[auto_minmax(0,1fr)]',
    className,
  ]}
>
  <button
    type="button"
    role="switch"
    id={buttonId}
    aria-checked={checked}
    aria-labelledby={label ? labelId : undefined}
    aria-describedby={description ? descriptionId : undefined}
    {disabled}
    onclick={toggle}
    class={[
      'group relative inline-flex shrink-0 items-center rounded-full bg-zinc-800/15 transition duration-200 ease-in-out motion-reduce:transition-none',
      'hover:bg-zinc-800/25 aria-checked:bg-accent dark:bg-white/20 dark:hover:bg-white/30 dark:aria-checked:bg-accent',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-night',
      'disabled:cursor-not-allowed disabled:opacity-50',
      labelPosition === 'start' && 'col-start-2 row-start-1',
      sizes[size].track,
    ]}
  >
    <span
      class={[
        'rounded-full bg-white shadow-sm transition duration-200 ease-in-out motion-reduce:transition-none dark:group-aria-checked:bg-zinc-800',
        sizes[size].thumb,
      ]}
    ></span>
  </button>
  {#if label}
    <label id={labelId} for={buttonId} class={[LABEL, 'cursor-pointer', labelPosition === 'start' && 'col-start-1 row-start-1', disabled && 'cursor-default opacity-50']}>
      {label}
    </label>
  {/if}
  {#if description}
    <p id={descriptionId} class={[DESCRIPTION, labelPosition === 'start' ? 'col-start-1' : 'col-start-2', disabled && 'opacity-50']}>{description}</p>
  {/if}
</div>
