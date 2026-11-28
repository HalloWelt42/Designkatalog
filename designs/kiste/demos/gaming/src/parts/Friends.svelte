<script>
  // kiste/gaming-friends - Freundinnen und Freunde als Medienzeilen: Nutzerbild in Messing mit Leuchte (online Moos,
  // abwesend Messing, offline leise), Name, was gerade läuft, und darunter, was sie geliehen haben, als Pille.
  import { Avatar, Chip, MediaObject, Panel } from '@designkatalog/kiste';
  import { friends } from '../data.js';
  import { shelf } from '../lib/store.svelte.js';

  /** @type {{ framed?: boolean, class?: string }} */
  let { framed = true, class: className = '' } = $props();

  const LIGHT = { online: 'verbunden', abwesend: 'last', offline: 'getrennt' };
  const WORD = { online: 'online', abwesend: 'abwesend', offline: 'offline' };
</script>

{#snippet rows()}
  <ul class="m-0 grid list-none gap-3 p-0" aria-label="Freunde">
    {#each friends as f (f.id)}
      {@const borrowed = shelf.games.filter((g) => g.lentTo === f.id)}
      <li>
        <MediaObject title={f.person?.name ?? f.id} sub="{WORD[f.status]} · {f.activity}">
          {#snippet media()}<Avatar name={f.person?.name ?? f.id} status={LIGHT[f.status]} statusLabel={WORD[f.status]} />{/snippet}
          {#if borrowed.length}
            <span class="mt-1 flex flex-wrap gap-1">{#each borrowed as g (g.id)}<Chip label={g.title} tone="messing" icon="handshake" />{/each}</span>
          {/if}
        </MediaObject>
      </li>
    {/each}
  </ul>
{/snippet}

<div data-el="kiste/gaming-friends" class={['min-w-0', className]}>
  {#if framed}<Panel title="Freunde">{@render rows()}</Panel>{:else}{@render rows()}{/if}
</div>
