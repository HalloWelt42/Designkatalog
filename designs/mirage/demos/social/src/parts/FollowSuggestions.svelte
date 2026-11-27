<script>
  // Seitenteil mirage/social-suggestions - Vorschläge zum Folgen als Seitenkasten.
  import PersonRow from './PersonRow.svelte';
  import { social } from '../lib/social.svelte.js';
  import { CARD, EYEBROW } from '../lib/classes.js';

  const uid = $props.id();
</script>

<section data-el="mirage/social-suggestions" aria-labelledby="{uid}-title" class={[CARD, 'p-5']}>
  <h2 id="{uid}-title" class={EYEBROW}>Vorschläge für dich</h2>
  <ul class="mt-4 space-y-4">
    {#each social.suggestions as person (person.id)}
      <li><PersonRow {person} /></li>
    {/each}
  </ul>
</section>
