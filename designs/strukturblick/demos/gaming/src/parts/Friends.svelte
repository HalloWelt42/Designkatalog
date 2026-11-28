<script>
  // Freunde online: Liste mit Lampe (online gut, abwesend warn, offline ruhig), Avatar, Name und Tätigkeit; wer
  // online ist, lässt sich einladen (danach "Eingeladen", gesperrt). grouped trennt nach Zustand mit Etiketten.
  import { ListGroup, Avatar, StatusDot, Button, Eyebrow, Counter } from '@designkatalog/strukturblick';
  import { layout } from '../lib/layout.svelte.js';
  import { friends, STATUS } from '../data.js';
  import { notify } from '../lib/store.svelte.js';

  /** @type {{ grouped?: boolean, size?: 'sm' | 'lg' }} */
  let { grouped = false, size = 'sm' } = $props();

  let invited = $state(/** @type {string[]} */ ([]));

  const toItem = (f) => ({ id: f.id, label: f.person.name, meta: f.activity });
  const groups = $derived(
    grouped
      ? Object.keys(STATUS)
          .map((status) => ({ status, items: friends.filter((f) => f.status === status) }))
          .filter((g) => g.items.length)
      : [{ status: '', items: friends }],
  );
  const byId = (id) => friends.find((f) => f.id === id);

  function invite(id) {
    invited = [...invited, id];
    notify(`Einladung an ${byId(id)?.person.name} geschickt`, 'success', () => (invited = invited.filter((x) => x !== id)));
  }
</script>

<div data-el="strukturblick/gaming-friends" class="flex min-w-0 flex-col gap-3">
  {#each groups as group (group.status)}
    <div class="min-w-0">
      {#if group.status}
        <Eyebrow as="h3" class="m-0 mb-1">
          {STATUS[group.status].label}
          {#snippet after()}<Counter value={group.items.length} />{/snippet}
        </Eyebrow>
      {/if}
      <ListGroup wrap items={group.items.map(toItem)} label={group.status ? `Freunde ${STATUS[group.status].label}` : 'Freunde'}>
        {#snippet lead(item)}
          {@const f = byId(item.id)}
          <StatusDot tone={STATUS[f.status].tone} label={STATUS[f.status].label} />
          <Avatar label={item.label} size={size === 'lg' ? 'md' : 'sm'} />
        {/snippet}
        {#snippet aside(item)}
          {#if byId(item.id).status === 'online'}
            {@const done = invited.includes(item.id)}
            <Button size={layout.small} icon={done ? 'check' : 'user-plus'} disabled={done} onclick={() => invite(item.id)}>
              {done ? 'Eingeladen' : 'Einladen'}
            </Button>
          {/if}
        {/snippet}
      </ListGroup>
    </div>
  {/each}
</div>
