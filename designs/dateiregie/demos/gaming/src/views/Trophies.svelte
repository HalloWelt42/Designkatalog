<script>
  // dateiregie/gaming-trophies - Erfolge: Titelzeile, Stand als Segment mit Zahlen (Alle, Erreicht, Offen),
  // Aktionsleiste mit erreichten, offenen und dem seltensten Erfolg, darunter je Spiel eine Tafel mit der Erfolgsliste.
  import { ActionBar, Grid, Panel, Segmented, TitleRow } from '@designkatalog/dateiregie';
  import { achievements, games } from '../data.js';
  import { layout } from '../lib/layout.svelte.js';
  import Achievements from '../parts/Achievements.svelte';
  import GenreBadge from '../parts/GenreBadge.svelte';

  let filter = $state('alle');
  const done = achievements.filter((a) => a.done);
  const rarest = [...done].sort((a, b) => a.rarity - b.rarity)[0];
  const options = [
    { value: 'alle', label: 'Alle', count: achievements.length },
    { value: 'erreicht', label: 'Erreicht', count: done.length },
    { value: 'offen', label: 'Offen', count: achievements.length - done.length },
  ];
  const shown = $derived(achievements.filter((a) => filter === 'alle' || (filter === 'erreicht' ? a.done : !a.done)));
  const groups = $derived(games.map((g) => ({ game: g, items: shown.filter((a) => a.game === g.id) })).filter((x) => x.items.length));
</script>

<div data-el="dateiregie/gaming-trophies" class="grid min-w-0 gap-4">
  <TitleRow title="Erfolge" text="Was erreicht ist und was noch offen ist, je Spiel." />
  <Segmented label="Stand" {options} bind:value={filter} full={layout.mode === 'phone'} class="justify-self-start" />
  <ActionBar
    layout={layout.bar}
    stats={[
      { label: 'Erreicht', value: done.length, tone: 'gut' },
      { label: 'Offen', value: achievements.length - done.length },
      { label: 'Seltenster', value: `${rarest.rarity.toLocaleString('de-DE')} %`, tone: 'akzent' },
    ]}
  />
  <Grid cols={{ base: 1, '@3xl': 2 }}>
    {#each groups as group (group.game.id)}
      <Panel title={group.game.title} icon="gamepad">
        {#snippet head()}<GenreBadge genre={group.game.genre} />{/snippet}
        <Achievements items={group.items} showGame={false} label="Erfolge in {group.game.title}" />
      </Panel>
    {/each}
  </Grid>
</div>
