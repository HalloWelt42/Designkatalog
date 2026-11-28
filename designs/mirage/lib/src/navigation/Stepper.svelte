<script>
  // mirage/stepper - Schrittfolge, ergänzt im Stil der Vorlage: runde Marken, erledigte Schritte mit
  // Häkchen auf Limette (dunkel Orchidee, Schrift schwarz), aktueller Schritt Violett-100 mit Ring
  // (dunkel Violett-950/50), offene Schritte grau mit feinem Ring. Verbinder werden mit dem Fortschritt violett.
  // Erledigte Schritte sind wählbar (onselect), offene gesperrt. Senkrecht für schmale Spalten.
  import Icon from '../icons/Icon.svelte';
  import { FOCUS_RING } from '../overlays/classes.js';

  /**
   * @type {{
   *   steps: Array<{ label: string, description?: string }>,
   *   current?: number,
   *   orientation?: 'horizontal' | 'vertical',
   *   onselect?: (index: number) => void,
   *   label?: string,
   *   class?: string
   * }}
   */
  let { steps, current = 0, orientation = 'horizontal', onselect, label = 'Fortschritt', class: className = '' } = $props();

  const marks = {
    done: 'bg-lime-glow text-black ring-1 ring-black/5 dark:bg-orchid dark:text-black dark:ring-transparent',
    current: 'bg-violet-100 text-violet-800 ring-2 ring-violet-400 dark:bg-violet-950/50 dark:text-white dark:ring-violet-400/90',
    upcoming: 'bg-gray-100 text-gray-500 ring-1 ring-black/5 dark:bg-mirage dark:text-gray-400 dark:ring-white/10',
  };
  const mark = 'relative grid size-8 shrink-0 place-items-center rounded-full text-sm font-semibold transition duration-300';
  const stepState = (i) => (i < current ? 'done' : i === current ? 'current' : 'upcoming');
  const vertical = $derived(orientation === 'vertical');
</script>

<nav data-el="mirage/stepper" aria-label={label} class={className}>
  <ol class={vertical ? 'flex flex-col' : 'flex items-start'}>
    {#each steps as step, i (i)}
      {@const s = stepState(i)}
      <li class={['relative flex', vertical ? 'gap-4 pb-6 last:pb-0' : 'min-w-0 flex-1 flex-col items-center text-center']}>
        {#if i < steps.length - 1}
          <div
            class={[
              'absolute rounded-full transition duration-300',
              vertical ? 'top-10 bottom-1 left-4 w-0.5 -translate-x-1/2' : 'top-4 right-[calc(-50%+1.5rem)] left-[calc(50%+1.5rem)] h-0.5 -translate-y-1/2',
              i < current ? 'bg-violet-400 dark:bg-violet-400/90' : 'bg-gray-200/90 dark:bg-seam',
            ]}
            aria-hidden="true"
          ></div>
        {/if}
        {#if s === 'done' && onselect}
          <button
            type="button"
            class={[mark, marks[s], 'hover:scale-105', FOCUS_RING]}
            aria-label="{step.label} (erledigt), zurück zu diesem Schritt"
            onclick={() => onselect(i)}
          >
            <Icon name="check" class="text-[0.8rem]" />
          </button>
        {:else}
          <span class={[mark, marks[s]]} aria-current={s === 'current' ? 'step' : undefined}>
            {#if s === 'done'}<Icon name="check" class="text-[0.8rem]" />{:else}{i + 1}{/if}
          </span>
        {/if}
        <div class={vertical ? 'pt-1' : 'mt-2 hidden max-w-full px-2 sm:block'}>
          <div class={['text-sm', s === 'upcoming' ? 'text-gray-500 dark:text-gray-400' : 'font-medium text-gray-800 dark:text-white']}>{step.label}</div>
          {#if step.description}<div class="mt-0.5 text-xs text-gray-500 dark:text-zinc-500">{step.description}</div>{/if}
        </div>
      </li>
    {/each}
  </ol>
  {#if !vertical}
    <p class="mt-3 text-center text-sm font-medium text-gray-800 sm:hidden dark:text-white">{steps[current]?.label}</p>
  {/if}
</nav>
