<script>
  // kiste/avatar-group - Nutzerbilder gestapelt: je Bild 8 px Überlappung, 2 px Rand in der Grundfarbe (Papier) als
  // Trennung, kein farbiger Rand. max begrenzt die Zahl; der Rest steht als "+3" im selben Kreis (Papier tief).
  import Avatar from './Avatar.svelte';
  import { AVATAR_BASE, AVATAR_SIZES, AVATAR_TONES } from './classes.js';

  /**
   * @type {{ people: { name: string, tone?: 'messing' | 'moos' | 'ochsenblut' | 'tinte' | 'papier' }[], size?: 'sm' | 'md' | 'lg',
   *   max?: number, label?: string, class?: string }}
   */
  let { people = [], size = 'md', max = 4, label = 'Mitglieder', class: className = '' } = $props();

  const shown = $derived(people.slice(0, max));
  const rest = $derived(people.length - shown.length);
</script>

<span data-el="kiste/avatar-group" role="group" aria-label="{label}: {people.map((p) => p.name).join(', ')}" class={['inline-flex items-center', className]}>
  {#each shown as person, i (person.name)}
    <Avatar name={person.name} tone={person.tone} {size} class={['rounded-full border-2 border-ki-papier', i > 0 && '-ml-2']} />
  {/each}
  {#if rest > 0}
    <span class={[AVATAR_BASE, AVATAR_SIZES[size], AVATAR_TONES.papier, '-ml-2 border-2 border-ki-papier ki-zahl']} title="{rest} weitere">+{rest}</span>
  {/if}
</span>
