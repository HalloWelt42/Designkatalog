<script>
  // mirage/list-* - Listen. bullet und ordered im Stil der Prosa (Marken gray-300 bzw. gray-500),
  // check mit Häkchen-Kachel (hell Limette #d4fd7d, dunkel Orchidee #d68ffe) wie die Preisliste,
  // compact mit kleinem farbigem Häkchen wie in den Produktkarten.
  import Icon from '../icons/Icon.svelte';

  /**
   * @type {{
   *   variant?: 'bullet' | 'ordered' | 'check' | 'compact',
   *   items: string[],
   *   class?: string
   * }}
   */
  let { variant = 'bullet', items, class: className = '' } = $props();

  const ids = {
    bullet: 'mirage/list-bullet',
    ordered: 'mirage/list-ordered',
    check: 'mirage/list-check',
    compact: 'mirage/list-compact',
  };
</script>

{#if variant === 'ordered'}
  <ol data-el={ids.ordered} class={['list-decimal space-y-2 ps-6 text-gray-600 marker:text-gray-500 dark:text-zinc-400 dark:marker:text-gray-400', className]}>
    {#each items as item, i (i)}<li class="ps-1.5">{item}</li>{/each}
  </ol>
{:else if variant === 'check'}
  <ul data-el={ids.check} class={['space-y-2.5 text-sm', className]}>
    {#each items as item, i (i)}
      <li class="flex items-center gap-2">
        <span class="grid size-7 shrink-0 place-items-center rounded-xl bg-lime-glow text-black dark:bg-orchid"><Icon name="check" class="text-xs" /></span>
        <span class="font-medium">{item}</span>
      </li>
    {/each}
  </ul>
{:else if variant === 'compact'}
  <ul data-el={ids.compact} class={['space-y-1.5 text-xs text-gray-600 dark:text-slate-400', className]}>
    {#each items as item, i (i)}
      <li class="flex items-center gap-2"><Icon name="check" class="w-3 shrink-0 text-center text-[0.7rem] text-blue-500 dark:text-blue-400" />{item}</li>
    {/each}
  </ul>
{:else}
  <ul data-el={ids.bullet} class={['list-disc space-y-2 ps-6 text-gray-600 marker:text-gray-300 dark:text-zinc-400 dark:marker:text-gray-600', className]}>
    {#each items as item, i (i)}<li class="ps-1.5">{item}</li>{/each}
  </ul>
{/if}
