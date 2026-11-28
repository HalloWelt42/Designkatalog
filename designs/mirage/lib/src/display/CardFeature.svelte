<script>
  // mirage/card-feature - Merkmalskarte mit überstehendem Icon (C3): Icon-Kachel 48 px mint (dunkel slate-800) ragt 24 px
  // über die Oberkante, deshalb im Raster gap-y-12. Text zentriert.
  import Icon from '../icons/Icon.svelte';

  /** @type {{ icon: string, title: string, class?: string, children?: import('svelte').Snippet }} */
  let { icon, title, class: className = '', children } = $props();
</script>

<div data-el="mirage/card-feature" class={['h-full', 'flex flex-col items-center rounded-2xl bg-gray-100 px-7 pb-8 text-center text-pretty will-change-transform dark:bg-mirage', className]}>
  <div class="-mt-6">
    <div class="grid size-12 shrink-0 place-items-center rounded-xl bg-mint-tile text-gray-800 dark:bg-slate-800 dark:text-white">
      <Icon name={icon} class="text-[1.375rem]" />
    </div>
  </div>
  <div class="pt-6">
    <h3 class="text-lg font-medium">{title}</h3>
    {#if children}<p class="pt-2 text-gray-600 dark:text-gray-400">{@render children()}</p>{/if}
  </div>
</div>
