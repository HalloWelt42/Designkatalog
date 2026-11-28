<script>
  // mirage/panel-steps - nummerierte Schrittliste in einem Panel der Startseite (Vorgabe C13): Zeilen mit
  // halbdurchsichtiger Fläche, links eine Kachel mit Duoton-Symbol in Blau, Violett oder Cyan (Farbbelegung
  // aus Vorgabe 3.4), dann Nummer und Text. Inline-Code im Text über das Feld code.
  // Unter 12rem Listenbreite (große Schrift auf schmalem Schirm) steht der Text unter Kachel und Nummer.
  import DuoIcon from '../icons/DuoIcon.svelte';

  /** @type {{ items: Array<{ icon: string, text: string, code?: string, tone?: 'blue' | 'violet' | 'cyan' }>, class?: string }} */
  let { items, class: className = 'mt-5' } = $props();

  const tiles = {
    blue: 'bg-blue-100 [--icon-bg:#F9FBF0] [--icon-dot:#BEDBFF] [--icon-stroke:#155DFC] dark:bg-blue-500/20 dark:[--icon-bg:--alpha(var(--color-blue-400)/30%)] dark:[--icon-dot:--alpha(var(--color-blue-400)/70%)] dark:[--icon-stroke:--alpha(var(--color-blue-300)/80%)]',
    violet: 'bg-violet-100 [--icon-bg:#fff] [--icon-dot:#DDD6FF] [--icon-stroke:#7F22FE] dark:bg-violet-500/20 dark:[--icon-bg:--alpha(var(--color-violet-400)/30%)] dark:[--icon-dot:--alpha(var(--color-violet-400)/70%)] dark:[--icon-stroke:--alpha(var(--color-violet-300)/80%)]',
    cyan: 'bg-cyan-100 [--icon-bg:#fff] [--icon-dot:#CEFAFE] [--icon-stroke:#0092B8] dark:bg-cyan-500/20 dark:[--icon-bg:--alpha(var(--color-sky-400)/30%)] dark:[--icon-dot:--alpha(var(--color-sky-400)/70%)] dark:[--icon-stroke:--alpha(var(--color-sky-300)/80%)]',
  };
</script>

<ol data-el="mirage/panel-steps" class={['@container flex flex-col gap-3', className]}>
  {#each items as item, i (i)}
    <li class="flex items-center gap-3 rounded-2xl @max-[12rem]:flex-wrap bg-white/50 py-3 pr-5 pl-3 font-medium dark:bg-slate-950/30">
      <div class={['grid size-10 shrink-0 place-items-center rounded-xl', tiles[item.tone ?? 'blue']]}>
        <DuoIcon name={item.icon} class="size-5" />
      </div>
      <span class="text-gray-400 dark:text-zinc-400">{i + 1}.</span>
      <span class="text-gray-800 @max-[12rem]:basis-full @max-[12rem]:wrap-anywhere dark:text-white">
        {item.text}
        {#if item.code}<code class="rounded bg-black/5 px-1.5 py-0.5 text-sm dark:bg-white/10">{item.code}</code>{/if}
      </span>
    </li>
  {/each}
</ol>
