<script>
  // Autorinnen und Autoren der Seitenleiste: Avatar, Name, Rolle und Zahl der Beiträge.
  // Ein Tippen filtert die Beiträge nach dieser Person, ein zweites hebt den Filter auf.
  import { Avatar, Eyebrow } from '@designkatalog/mirage';

  /** @type {{ authors: any[], active?: string, onselect: (id: string) => void }} */
  let { authors, active = '', onselect } = $props();
</script>

<section data-el="mirage/blog-author-list" class="rounded-2xl bg-gray-100 p-5 dark:bg-mirage" aria-labelledby="autorinnen-titel">
  <Eyebrow variant="aside" as="h2" class="px-2"><span id="autorinnen-titel">Autorinnen und Autoren</span></Eyebrow>
  <ul class="mt-3 flex flex-col gap-1">
    {#each authors as author (author.id)}
      <li>
        <button
          type="button"
          aria-pressed={active === author.id}
          onclick={() => onselect(active === author.id ? '' : author.id)}
          class={[
            'flex min-h-11 w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70',
            active === author.id ? 'bg-violet-100 dark:bg-violet-950/50' : 'hover:bg-gray-200/70 dark:hover:bg-haiti',
          ]}
        >
          <Avatar name={author.name} tone={author.tone} />
          <span class="min-w-0 flex-1">
            <span class="block truncate text-sm font-medium text-gray-800 dark:text-white">{author.name}</span>
            <span class="block truncate text-xs text-gray-500 dark:text-gray-400">{author.role} · {author.city}</span>
          </span>
          <span class="shrink-0 rounded-full bg-white px-2 py-0.5 text-xs text-gray-600 tabular-nums ring-1 ring-black/5 dark:bg-slate-950/30 dark:text-zinc-400 dark:ring-white/10">
            {author.count}
          </span>
        </button>
      </li>
    {/each}
  </ul>
</section>
