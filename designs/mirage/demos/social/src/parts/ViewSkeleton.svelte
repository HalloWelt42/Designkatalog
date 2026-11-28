<script>
  // Seitenteil mirage/social-view-skeleton - Platzhalter beim Wechsel der Ansicht, in der Gestalt der kommenden Ansicht:
  // Verlauf (Beiträge), Profil (Titelbild, Avatar, Zeilen), Liste (Mitteilungen) oder Gespräch.
  import { Placeholder } from '@designkatalog/mirage';
  import { CARD } from '../lib/classes.js';

  /** @type {{ kind?: 'feed' | 'profile' | 'list' | 'chat' }} */
  let { kind = 'feed' } = $props();
</script>

{#snippet post(media = false)}
  <div class={[CARD, 'p-4 sm:p-5']}>
    <div class="flex items-center gap-3">
      <Placeholder shape="circle" />
      <Placeholder shape="text" lines={2} class="w-40" />
    </div>
    <Placeholder shape="text" lines={3} class="mt-5" />
    {#if media}<Placeholder class="mt-4 aspect-[16/9] w-full rounded-xl" />{/if}
    <div class="mt-5 flex gap-2">
      <Placeholder class="h-10 w-16 rounded-full" />
      <Placeholder class="h-10 w-16 rounded-full" />
      <Placeholder class="h-10 w-24 rounded-full" />
    </div>
  </div>
{/snippet}

<div data-el="mirage/social-view-skeleton" aria-busy="true" aria-label="Ansicht lädt" class="space-y-4">
  {#if kind === 'profile'}
    <div class={[CARD, 'overflow-hidden']}>
      <Placeholder class="h-36 w-full rounded-none sm:h-48" />
      <div class="px-5 pb-6">
        <Placeholder shape="circle" class="-mt-12 size-24 ring-4 ring-gray-100 sm:size-28 dark:ring-mirage" />
        <Placeholder shape="text" lines={3} class="mt-5 max-w-sm" />
      </div>
    </div>
    {@render post(true)}
  {:else if kind === 'list'}
    <div class={[CARD, 'divide-y divide-black/5 dark:divide-white/5']}>
      {#each Array(6) as _, i (i)}
        <div class="flex items-center gap-3 p-4">
          <Placeholder shape="circle" />
          <Placeholder shape="text" lines={2} class="flex-1" />
        </div>
      {/each}
    </div>
  {:else if kind === 'chat'}
    <div class="grid grid-cols-1 gap-4 md:grid-cols-[16rem_minmax(0,1fr)] xl:grid-cols-[20rem_minmax(0,1fr)]">
      <div class={[CARD, 'space-y-1 p-3']}>
        {#each Array(4) as _, i (i)}
          <div class="flex items-center gap-3 p-2"><Placeholder shape="circle" /><Placeholder shape="text" lines={2} class="flex-1" /></div>
        {/each}
      </div>
      <div class={[CARD, 'hidden space-y-4 p-5 md:block']}>
        <Placeholder class="h-10 w-2/3 rounded-2xl" />
        <Placeholder class="ml-auto h-10 w-1/2 rounded-2xl" />
        <Placeholder class="h-10 w-3/5 rounded-2xl" />
      </div>
    </div>
  {:else}
    {@render post()}
    {@render post(true)}
    {@render post()}
  {/if}
</div>
