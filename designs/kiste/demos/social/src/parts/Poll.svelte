<script>
  // kiste/social-poll - Umfrage im Beitrag: vor der Stimme je Antwort ein Knopf in voller Breite, danach je Antwort
  // ein Balken mit Anteil in Prozent, die eigene Wahl mit Haken und 600. "Stimme zurückziehen" macht die Wahl rückgängig.
  import { Button, Progress, Link, Icon } from '@designkatalog/kiste';
  import { net, vote, unvote } from '../lib/social.svelte.js';

  /** @type {{ id: string, options: [string, number][] }} */
  let { id, options } = $props();

  // Anteile in Prozent, mit der eigenen Stimme als eine von 100 bisherigen
  const BASE_VOTES = 100;
  const chosen = $derived(net.votes[id]);
  const voted = $derived(chosen !== undefined);
  const shares = $derived(
    options.map(([, share], i) => Math.round(((share * BASE_VOTES) / 100 + (i === chosen ? 1 : 0)) / ((BASE_VOTES + (voted ? 1 : 0)) / 100))),
  );
</script>

<div data-el="kiste/social-poll" class="grid gap-2" role="group" aria-label="Umfrage">
  {#if voted}
    {#each options as [label], i (label)}
      <Progress value={shares[i]} label="{label}: {shares[i]} %{i === chosen ? ', deine Wahl' : ''}" ariaLabel="{label}, {shares[i]} Prozent{i === chosen ? ', deine Wahl' : ''}" />
    {/each}
    <p class="flex flex-wrap items-center gap-x-3 gap-y-1 text-ki-klein text-ki-tinte-leise">
      <span class="inline-flex items-center gap-1.5"><Icon name="check" class="text-ki-gut" />Deine Wahl: <strong class="font-semibold text-ki-tinte">{options[chosen][0]}</strong></span>
      <Link href="?" onclick={(/** @type {MouseEvent} */ e) => { e.preventDefault(); unvote(id); }}>Stimme zurückziehen</Link>
    </p>
  {:else}
    {#each options as [label], i (label)}
      <Button block onclick={() => vote(id, i)}>{label}</Button>
    {/each}
    <p class="text-ki-klein text-ki-tinte-leise">{BASE_VOTES} Stimmen bisher. Das Ergebnis erscheint nach deiner Stimme.</p>
  {/if}
</div>
