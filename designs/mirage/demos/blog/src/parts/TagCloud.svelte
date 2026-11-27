<script>
  // Schlagworte der Seitenleiste als Wortwolke: häufigere Schlagworte größer. Tippen filtert.
  import { Eyebrow } from '@designkatalog/mirage';

  /** @type {{ tags: Array<{ tag: string, count: number }>, active?: string, onselect: (tag: string) => void }} */
  let { tags, active = '', onselect } = $props();

  const max = $derived(Math.max(...tags.map((t) => t.count)));
  const size = (count) => (count >= max ? 'text-base font-semibold' : count > 1 ? 'text-sm font-medium' : 'text-sm');
</script>

<section data-el="mirage/blog-tag-cloud" class="rounded-2xl bg-gray-100 p-5 dark:bg-mirage" aria-labelledby="schlagworte-titel">
  <Eyebrow variant="aside" as="h2" class="px-2"><span id="schlagworte-titel">Schlagworte</span></Eyebrow>
  <div class="mt-3 flex flex-wrap gap-1.5">
    {#each tags as { tag, count } (tag)}
      <button
        type="button"
        aria-pressed={active === tag}
        onclick={() => onselect(active === tag ? '' : tag)}
        class={[
          'inline-flex min-h-11 items-center gap-1 rounded-full px-3 transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 lg:min-h-9',
          size(count),
          active === tag
            ? 'bg-violet-300/70 text-gray-900 dark:bg-cloud dark:text-white'
            : 'text-gray-700 hover:bg-white/70 dark:text-zinc-300 dark:hover:bg-cloud/50',
        ]}
      >
        <span class="opacity-40" aria-hidden="true">#</span>{tag}
        <span class="sr-only">, {count} Beiträge</span>
      </button>
    {/each}
  </div>
</section>
