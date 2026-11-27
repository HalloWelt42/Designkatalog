<script>
  import { DuoIcon, DUO_ICONS, DUO_ICON_NAMES } from '@designkatalog/mirage';
  import Specimen from '../Specimen.svelte';
</script>

<Specimen id="mirage/duo-icon">
  <div class="icon-duo grid grid-cols-2 gap-3 xs:grid-cols-3 sm:grid-cols-4 lg:grid-cols-6">
    {#each DUO_ICON_NAMES as name (name)}
      <div class="flex flex-col items-center gap-2 rounded-xl bg-white p-4 ring-1 ring-zinc-200/80 dark:bg-haiti dark:ring-white/10">
        <DuoIcon {name} class="size-8" />
        <span class="text-xs text-gray-700 dark:text-slate-300">{DUO_ICONS[name].label}</span>
        <code class="text-[11px] text-gray-500 dark:text-zinc-500">{name}</code>
      </div>
    {/each}
  </div>
</Specimen>
