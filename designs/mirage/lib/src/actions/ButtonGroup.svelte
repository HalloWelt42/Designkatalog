<script>
  // mirage/button-group - zusammenhängende Knöpfe (Vorlage E10, Standard-Paginierung): gemeinsame Kante,
  // nur die äußeren Ecken gerundet. Mit value wird daraus eine Auswahl mit genau einem gedrückten Knopf.
  // Bei großer Schrift (Variante schrift-gross) brechen die Knöpfe in eine weitere Zeile um.
  import Icon from '../icons/Icon.svelte';

  /**
   * @typedef {{ label: string, value?: string, icon?: string, iconOnly?: boolean, disabled?: boolean, onclick?: () => void }} Item
   * @type {{ items: Item[], value?: string, label?: string, size?: 'sm' | 'md', class?: string }}
   */
  let { items, value = $bindable(), label, size = 'md', class: className = '' } = $props();

  const selectable = $derived(value !== undefined);
  const sizes = { sm: 'px-3 py-1.5 text-sm', md: 'px-4 py-2 text-sm' };

  /** @param {Item} item */
  function press(item) {
    if (selectable && item.value !== undefined) value = item.value;
    item.onclick?.();
  }
</script>

<div data-el="mirage/button-group" role="group" aria-label={label} class={['isolate inline-flex max-w-full rounded-xl shadow-xs schrift-gross:flex-wrap dark:shadow-none', className]}>
  {#each items as item, i (item.value ?? i)}
    {@const pressed = selectable && item.value === value}
    <button
      type="button"
      disabled={item.disabled}
      aria-pressed={selectable ? pressed : undefined}
      aria-label={item.iconOnly ? item.label : undefined}
      title={item.iconOnly ? item.label : undefined}
      onclick={() => press(item)}
      class={[
        'relative inline-flex items-center gap-2 border border-gray-300 font-medium text-gray-700 transition duration-150 ease-in-out not-first:-ms-px first:rounded-s-xl last:rounded-e-xl dark:border-gray-600 dark:text-gray-300',
        'focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70',
        'disabled:cursor-not-allowed disabled:text-gray-500 dark:disabled:text-gray-500',
        pressed
          ? 'bg-gray-200 text-gray-900 dark:bg-gray-700 dark:text-white'
          : 'bg-white hover:bg-gray-50 active:bg-gray-100 disabled:hover:bg-white dark:bg-gray-800 dark:hover:bg-gray-700 dark:disabled:hover:bg-gray-800',
        sizes[size],
      ]}
    >
      {#if item.icon}<Icon name={item.icon} class="text-xs" />{/if}
      {#if !item.iconOnly}{item.label}{/if}
    </button>
  {/each}
</div>
