<script>
  // mirage/list-steps - Schrittliste (C13): Zeilen als Innenflächen (weiß 50 %, dunkel slate-950 30 %), Icon-Kachel 40 px
  // mit Duoton-Icon, Nummer gedämpft, Text stark. Kacheltöne wechseln blau, violett, cyan (Farbbelegungen aus 3.4).
  import DuoIcon from '../icons/DuoIcon.svelte';

  /**
   * @type {{
   *   steps: Array<{ icon: string, text?: string, content?: import('svelte').Snippet }>,
   *   class?: string
   * }}
   */
  let { steps, class: className = '' } = $props();

  const tiles = [
    'bg-blue-100 [--icon-bg:#F9FBF0] [--icon-dot:#BEDBFF] [--icon-stroke:#155DFC] dark:bg-blue-500/20 dark:[--icon-bg:color-mix(in_oklab,var(--color-blue-400)_30%,transparent)] dark:[--icon-dot:color-mix(in_oklab,var(--color-blue-400)_70%,transparent)] dark:[--icon-stroke:color-mix(in_oklab,var(--color-blue-300)_80%,transparent)]',
    'bg-violet-100 [--icon-bg:#ffffff] [--icon-dot:#DDD6FF] [--icon-stroke:#7F22FE] dark:bg-violet-500/20 dark:[--icon-bg:color-mix(in_oklab,var(--color-violet-400)_30%,transparent)] dark:[--icon-dot:color-mix(in_oklab,var(--color-violet-400)_70%,transparent)] dark:[--icon-stroke:color-mix(in_oklab,var(--color-violet-300)_80%,transparent)]',
    'bg-cyan-100 [--icon-bg:#ffffff] [--icon-dot:#CEFAFE] [--icon-stroke:#0092B8] dark:bg-cyan-500/20 dark:[--icon-bg:color-mix(in_oklab,var(--color-sky-400)_30%,transparent)] dark:[--icon-dot:color-mix(in_oklab,var(--color-sky-400)_70%,transparent)] dark:[--icon-stroke:color-mix(in_oklab,var(--color-sky-300)_80%,transparent)]',
  ];
</script>

<ol data-el="mirage/list-steps" class={['flex flex-col gap-3', className]}>
  {#each steps as step, i (i)}
    <li class="flex items-center gap-3 rounded-2xl bg-white/50 py-3 pr-5 pl-3 font-medium dark:bg-slate-950/30">
      <span class={['grid size-10 shrink-0 place-items-center rounded-xl', tiles[i % tiles.length]]}>
        <DuoIcon name={step.icon} class="size-5" />
      </span>
      <span class="text-gray-400 dark:text-zinc-400">{i + 1}.</span>
      <span class="min-w-0 text-gray-800 dark:text-white">
        {#if step.content}{@render step.content()}{:else}{step.text}{/if}
      </span>
    </li>
  {/each}
</ol>
