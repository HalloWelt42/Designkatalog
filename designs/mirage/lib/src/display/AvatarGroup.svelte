<script>
  // mirage/avatar-group - mehrere Initialen-Avatare überlappend, mit Ring in Seitenfarbe; der Rest als Zahl.
  import Avatar from './Avatar.svelte';

  /**
   * @type {{
   *   people: Array<{ name: string, tone?: 'indigo' | 'emerald' | 'cyan' | 'amber' | 'rose' | 'slate' }>,
   *   max?: number,
   *   size?: 'xs' | 'sm',
   *   class?: string
   * }}
   */
  let { people, max = 4, size = 'sm', class: className = '' } = $props();

  const shown = $derived(people.slice(0, max));
  const rest = $derived(people.length - shown.length);
  const restSize = { xs: 'size-7 text-xs', sm: 'size-10 text-sm' };
  // Überlappung je Größe: bei 28 px nur 4 px, damit die Initialen frei bleiben
  const overlap = { xs: '-space-x-1', sm: '-space-x-2' };
</script>

<div data-el="mirage/avatar-group" class={['flex items-center', overlap[size], className]}>
  {#each shown as person (person.name)}
    <Avatar name={person.name} tone={person.tone} {size} class="ring-2 ring-white dark:ring-night" />
  {/each}
  {#if rest > 0}
    <span
      class={['grid shrink-0 place-items-center rounded-full bg-gray-100 font-medium text-gray-600 ring-2 ring-white dark:bg-mirage dark:text-zinc-400 dark:ring-night', restSize[size]]}
      aria-label={`und ${rest} weitere`}
    >
      +{rest}
    </span>
  {/if}
</div>
