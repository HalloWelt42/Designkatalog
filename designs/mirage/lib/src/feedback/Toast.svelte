<script>
  // mirage/toast - Meldung (eigene Ergänzung im Stil des Dropdown-Panels): weiß (dunkel mirage), Radius 16 px, Ring
  // zinc-200 80 % (dunkel zinc-700 70 %), shadow-xl black 5 %. Icon-Kachel im Ton (Erfolg smaragd, Info blau,
  // Warnung bernstein, Fehler rot), Titel, Text in Klartext, Schließtaste wie im Modal.
  import Icon from '../icons/Icon.svelte';

  /**
   * @type {{
   *   tone?: 'success' | 'info' | 'warning' | 'error',
   *   title: string,
   *   text?: string,
   *   ondismiss?: () => void,
   *   class?: string,
   *   children?: import('svelte').Snippet
   * }}
   */
  let { tone = 'info', title, text = '', ondismiss, class: className = '', children } = $props();

  const tiles = {
    success: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-400',
    info: 'bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400',
    warning: 'bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-400',
    error: 'bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400',
  };
  const icons = { success: 'check', info: 'circle-info', warning: 'triangle-exclamation', error: 'circle-exclamation' };
</script>

<div
  data-el="mirage/toast"
  class={['pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl bg-white p-4 text-sm shadow-xl ring-1 shadow-black/5 ring-zinc-200/80 dark:bg-mirage dark:ring-zinc-700/70', className]}
>
  <div class={['grid size-8 shrink-0 place-items-center rounded-xl', tiles[tone]]}><Icon name={icons[tone]} class="text-[0.875rem]" /></div>
  <div class="min-w-0 flex-1 pt-1">
    <div class="font-medium text-gray-900 dark:text-white">{title}</div>
    {#if text}<div class="mt-1 text-gray-600 dark:text-zinc-400">{text}</div>{/if}
    {@render children?.()}
  </div>
  {#if ondismiss}
    <button
      type="button"
      onclick={() => ondismiss()}
      aria-label="Meldung schließen"
      class="-mt-1 -mr-1 rounded-lg p-2 text-gray-400 transition duration-200 hover:bg-gray-100 hover:text-gray-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 dark:hover:bg-white/5 dark:hover:text-gray-200"
    >
      <Icon name="xmark" class="block text-[0.75rem]" />
    </button>
  {/if}
</div>
