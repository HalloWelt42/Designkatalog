<script>
  // mirage/pagination - Seitenwahl (E10) als verbundene Tastengruppe: weiße Felder mit grauem Rahmen,
  // aktuelle Seite grau hinterlegt, deaktivierte Enden gedämpft, Lücken als Punkte. Am Telefon nur
  // Zurück und Weiter. mirage/pagination-simple: nur die beiden Pillen der Blogliste (Weiter-Pille B3),
  // die beim Überfahren leicht in Pfeilrichtung rücken.
  import NavArrow from './NavArrow.svelte';

  /**
   * @type {{
   *   page?: number,
   *   pages: number,
   *   variant?: 'numbers' | 'simple',
   *   siblings?: number,
   *   onchange?: (page: number) => void,
   *   label?: string,
   *   prevLabel?: string,
   *   nextLabel?: string,
   *   class?: string
   * }}
   */
  let {
    page = $bindable(1),
    pages,
    variant = 'numbers',
    siblings = 1,
    onchange,
    label = 'Seiten',
    prevLabel = 'Zurück',
    nextLabel = 'Weiter',
    class: className = '',
  } = $props();

  const ids = { numbers: 'mirage/pagination', simple: 'mirage/pagination-simple' };

  // Seitenfolge mit Lücken: 1 ... 4 5 6 ... 12
  const sequence = $derived.by(() => {
    /** @type {Array<number | 'gap'>} */
    const list = [];
    for (let p = 1; p <= pages; p++) {
      if (p === 1 || p === pages || Math.abs(p - page) <= siblings) list.push(p);
      else if (list[list.length - 1] !== 'gap') list.push('gap');
    }
    return list;
  });

  function go(target) {
    if (target < 1 || target > pages || target === page) return;
    page = target;
    onchange?.(target);
  }

  const cell =
    'relative inline-flex items-center border border-gray-300 bg-white px-4 py-2 text-sm leading-5 font-medium text-gray-700 transition duration-150 ease-in-out focus:outline-none focus-visible:z-10 focus-visible:border-blue-300 focus-visible:ring-2 focus-visible:ring-blue-500/60 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300';
  const live = 'hover:text-gray-700 active:bg-gray-100 dark:hover:text-white dark:active:bg-gray-700';
  const dead = 'cursor-not-allowed text-gray-500 dark:text-gray-500';
  const pill =
    'group inline-flex items-center gap-2 rounded-full border border-black/10 bg-black/[0.02] py-2 text-sm transition duration-200 dark:border-white/10 dark:bg-white/[0.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60';
  const pillLive = 'opacity-80 hover:border-black/20 hover:bg-black/5 hover:opacity-100 dark:hover:border-white/20 dark:hover:bg-white/5';
</script>

<nav data-el={ids[variant]} aria-label={label} class={className}>
  {#if variant === 'simple'}
    <div class="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 pt-2.5">
      <button type="button" class={[pill, 'pr-4 pl-3', page <= 1 ? 'cursor-not-allowed opacity-40' : [pillLive, 'hover:-translate-x-0.5']]} disabled={page <= 1} onclick={() => go(page - 1)}>
        <NavArrow flip class="size-3 transition duration-200 group-hover:-translate-x-0.5" />
        {prevLabel}
      </button>
      <span class="text-sm text-gray-500 dark:text-gray-400">{page} / {pages}</span>
      <button type="button" class={[pill, 'pr-3 pl-4', page >= pages ? 'cursor-not-allowed opacity-40' : [pillLive, 'hover:translate-x-0.5']]} disabled={page >= pages} onclick={() => go(page + 1)}>
        {nextLabel}
        <NavArrow class="size-3 transition duration-200 group-hover:translate-x-0.5" />
      </button>
    </div>
  {:else}
    <div class="flex flex-wrap items-center justify-between gap-3 sm:hidden">
      <button type="button" class={[cell, 'rounded-md', page <= 1 ? dead : live]} disabled={page <= 1} onclick={() => go(page - 1)}>{prevLabel}</button>
      <span class="text-sm text-gray-500 dark:text-gray-400">{page} / {pages}</span>
      <button type="button" class={[cell, 'rounded-md', page >= pages ? dead : live]} disabled={page >= pages} onclick={() => go(page + 1)}>{nextLabel}</button>
    </div>
    <div class="hidden sm:block">
      <span class="relative z-0 inline-flex rounded-md shadow-sm rtl:flex-row-reverse">
        <button type="button" class={[cell, 'rounded-l-md px-2', page <= 1 ? dead : live]} aria-label={prevLabel} disabled={page <= 1} onclick={() => go(page - 1)}>
          <NavArrow flip class="size-4" />
        </button>
        {#each sequence as entry, i (i)}
          {#if entry === 'gap'}
            <span class={[cell, '-ml-px cursor-default']} aria-hidden="true">...</span>
          {:else if entry === page}
            <span class={[cell, '-ml-px cursor-default bg-gray-200 dark:bg-gray-700']} aria-current="page">{entry}</span>
          {:else}
            <button type="button" class={[cell, '-ml-px', live]} aria-label="Seite {entry}" onclick={() => go(entry)}>{entry}</button>
          {/if}
        {/each}
        <button type="button" class={[cell, '-ml-px rounded-r-md px-2', page >= pages ? dead : live]} aria-label={nextLabel} disabled={page >= pages} onclick={() => go(page + 1)}>
          <NavArrow class="size-4" />
        </button>
      </span>
    </div>
  {/if}
</nav>
