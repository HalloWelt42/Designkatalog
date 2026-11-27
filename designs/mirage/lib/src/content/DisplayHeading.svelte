<script>
  // mirage/display-heading - großer Verlaufstitel (Vorgabe D9).
  // duo: zwei Zeilen, oben Zink-Verlauf (dunkel ab Weiß), unten Farbverlauf (blau-cyan oder lila), 48 / 60 px, tracking-tighter.
  // compare: drei Teile in Abstufung Grau, Hellgrau, Himmelblau-Verlauf. course: Teil mit Smaragd-Verlauf.
  // steps: Farbleiter aus kleinen Quadraten unter dem Titel (nur duo).
  /**
   * @type {{
   *   variant?: 'duo' | 'compare' | 'course',
   *   parts: string[],
   *   tone?: 'blue' | 'purple',
   *   steps?: boolean,
   *   level?: 1 | 2,
   *   class?: string
   * }}
   */
  let { variant = 'duo', parts, tone = 'blue', steps = false, level = 1, class: className = '' } = $props();

  const ids = {
    duo: 'mirage/display-heading',
    compare: 'mirage/display-heading-compare',
    course: 'mirage/display-heading-course',
  };
  const second = {
    blue: 'bg-gradient-to-br from-blue-600 to-cyan-400 bg-clip-text text-transparent dark:bg-gradient-to-t',
    purple: 'bg-gradient-to-br from-purple-600 to-purple-300 bg-clip-text text-transparent dark:bg-gradient-to-t',
  };
  // Farbleiter: blau 4 Töne, lila 6 Töne, je Verlauf mit 70 %
  const ladders = {
    blue: [
      'from-blue-400/70 to-blue-300/70',
      'from-cyan-400/70 to-cyan-300/70',
      'from-sky-400/70 to-sky-300/70',
      'from-indigo-400/70 to-indigo-300/70',
    ],
    purple: [
      'from-purple-400/70 to-purple-300/70',
      'from-fuchsia-400/70 to-fuchsia-300/70',
      'from-violet-400/70 to-violet-300/70',
      'from-pink-400/70 to-pink-300/70',
      'from-indigo-400/70 to-indigo-300/70',
      'from-rose-400/70 to-rose-300/70',
    ],
  };
  const tag = $derived(level === 2 ? 'h2' : 'h1');
</script>

{#if variant === 'compare'}
  <svelte:element this={tag} data-el={ids.compare} class={['text-4xl font-bold text-pretty md:text-5xl lg:text-6xl', className]}>
    <span class="text-gray-400">{parts[0]}</span>
    <span class="text-gray-300 dark:text-gray-600">{parts[1]}</span>
    <span class="bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">{parts[2]}</span>
  </svelte:element>
{:else if variant === 'course'}
  <svelte:element this={tag} data-el={ids.course} class={['text-4xl font-bold text-pretty md:text-5xl lg:text-6xl', className]}>
    {parts[0]}
    <span class="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">{parts[1]}</span>
  </svelte:element>
{:else}
  <div class={['text-center', className]}>
    <svelte:element this={tag} data-el={ids.duo} class="text-5xl tracking-tighter sm:text-6xl">
      <span class="block bg-gradient-to-br from-zinc-900 to-zinc-500 bg-clip-text pb-1 text-transparent dark:from-white">{parts[0]}</span>
      <span class={['block pb-1', second[tone]]}>{parts[1]}</span>
    </svelte:element>
    {#if steps}
      <div data-el="mirage/display-heading-steps" class="mt-5 flex items-center justify-center gap-1" aria-hidden="true">
        {#each ladders[tone] as step (step)}
          <div class={['size-2.5 rounded-sm bg-gradient-to-tl', step]}></div>
        {/each}
      </div>
    {/if}
  </div>
{/if}
