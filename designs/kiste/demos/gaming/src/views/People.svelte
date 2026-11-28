<script>
  // Freunde und Verleih: was gerade außer Haus ist (Karten mit Bild, Zurückbekommen direkt an der Karte), darunter
  // die Freunde mit Leuchte und die Rangliste. Ohne Verliehenes der Leerzustand.
  import { Button, EmptyState, EntryCard, Grid, Section } from '@designkatalog/kiste';
  import { Bild } from '@designkatalog/demo-kit';
  import { coverOf, friendName, friends } from '../data.js';
  import { shelf } from '../lib/store.svelte.js';
  import { hrefFor } from '../lib/router.svelte.js';
  import Friends from '../parts/Friends.svelte';
  import Leaderboard from '../parts/Leaderboard.svelte';
</script>

<Section title="Verliehen" count="{shelf.lent.length} außer Haus">
  {#if shelf.lent.length}
    <Grid min={16}>
      {#each shelf.lent as g (g.id)}
        <div class="grid h-full min-w-0 content-start gap-2">
          <EntryCard
            name={g.title}
            sub="bei {friendName(g.lentTo)} seit {g.lentSince}"
            icon={g.icon}
            tone={g.tone}
            code={g.code}
            href={hrefFor('spiel', g.id)}
            badge={{ tone: 'warn', label: `bei ${friendName(g.lentTo)}`, icon: 'handshake' }}
          >
            {#snippet cover()}<Bild bild={coverOf(g.id)} alt="" eager />{/snippet}
          </EntryCard>
          <Button size="sm" icon="rotate-left" onclick={() => shelf.giveBack(g.id)}>Zurückbekommen</Button>
        </div>
      {/each}
    </Grid>
  {:else}
    <EmptyState icon="handshake" title="Alles im Regal" text="Gerade ist kein Spiel verliehen." level={3} />
  {/if}
</Section>
<Section title="Freunde" count="{friends.filter((f) => f.status === 'online').length} online">
  <Friends framed={false} />
</Section>
<Leaderboard />
