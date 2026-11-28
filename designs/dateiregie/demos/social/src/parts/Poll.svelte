<script>
  // dateiregie/social-poll - Umfrage im Beitrag: vor der Abstimmung je Antwort ein Knopf in voller Breite, danach je
  // Antwort ein Balken mit Anteil in Chakra Petch; die eigene Wahl trägt ein Schildchen. Die Stimme lässt sich
  // zurückziehen. Die Anteile rechnen die eigene Stimme mit ein.
  import { Button, Progress, Badge, Counter } from '@designkatalog/dateiregie';
  import { net, vote, unvote } from '../lib/social.svelte.js';

  /** @type {{ post: import('../lib/social.svelte.js').Post, phone?: boolean }} */
  let { post, phone = false } = $props();

  const BASE_VOTES = 412;
  const chosen = $derived(net.votes[post.id]);
  const voted = $derived(chosen !== undefined);
  const rows = $derived.by(() => {
    const counts = (post.poll ?? []).map(([, share]) => Math.round((share / 100) * BASE_VOTES));
    if (voted) counts[chosen] += 1;
    const total = counts.reduce((a, b) => a + b, 0);
    return { total, list: (post.poll ?? []).map(([label], i) => ({ label, share: Math.round((counts[i] / total) * 100) })) };
  });
</script>

<div data-el="dateiregie/social-poll" class="grid gap-2">
  {#if !voted}
    {#each rows.list as row, i (row.label)}
      <Button block size={phone ? 'lg' : 'md'} class="justify-start" onclick={() => vote(post.id, i)}>{row.label}</Button>
    {/each}
  {:else}
    {#each rows.list as row, i (row.label)}
      <div class="grid gap-1">
        <div class="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <span class={['dr-umbruch text-dr-klein', i === chosen ? 'font-semibold text-dr-akzent' : 'text-dr-text']}>{row.label}</span>
          {#if i === chosen}<Badge tone="akzent" icon="check">Deine Wahl</Badge>{/if}
        </div>
        <Progress value={row.share} label="Anteil {row.label}" tone={i === chosen ? 'akzent' : 'info'} showValue />
      </div>
    {/each}
  {/if}
  <div class="flex flex-wrap items-center justify-between gap-2 text-dr-marke text-dr-text-2">
    <span><Counter value={rows.total} /> Stimmen{voted ? ', deine zählt mit' : ''}</span>
    {#if voted}<Button variant="quiet" size={phone ? 'lg' : 'sm'} icon="rotate-left" onclick={() => unvote(post.id)}>Stimme zurückziehen</Button>{/if}
  </div>
</div>
