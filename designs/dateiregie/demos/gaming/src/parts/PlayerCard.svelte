<script>
  // dateiregie/gaming-player-card - Tafel "Spielerin": Avatar, Name und Kennung, Stufe als Schildchen, Erfahrung bis zur
  // nächsten Stufe als Balken mit Prozent, darunter Spielzeit, Spiele und Erfolge als Begriffsliste.
  import { Avatar, Badge, DescriptionList, Panel, Progress } from '@designkatalog/dateiregie';
  import { achievements, games, initialsOf, player } from '../data.js';

  /** @type {{ class?: string }} */
  let { class: className = '' } = $props();

  const name = player.person?.name ?? player.name;
  const done = achievements.filter((a) => a.done).length;
</script>

<div data-el="dateiregie/gaming-player-card" class={['min-w-0', className]}>
  <Panel title="Spielerin" icon="user">
    {#snippet head()}<Badge tone="akzent" icon="star">Stufe {player.level}</Badge>{/snippet}
    <div class="flex items-center gap-3">
      <Avatar initials={initialsOf(name)} label={name} size="lg" status="gut" />
      <span class="grid min-w-0">
        <b class="truncate font-semibold">{name}</b>
        <span class="dr-code truncate text-dr-text-2">{player.name}</span>
      </span>
    </div>
    <div class="grid gap-1">
      <span class="flex justify-between text-dr-marke text-dr-text-2"><span>Erfahrung bis Stufe {player.level + 1}</span><span class="dr-zahl">{player.xp} %</span></span>
      <Progress value={player.xp} label="Erfahrung bis Stufe {player.level + 1}" />
    </div>
    <DescriptionList
      items={[
        { term: 'Spielzeit', value: `${player.hours.toLocaleString('de-DE')} h`, kind: 'zahl' },
        { term: 'Spiele', value: String(games.length), kind: 'zahl' },
        { term: 'Erfolge', value: `${done} von ${achievements.length}`, kind: 'zahl' },
      ]}
    />
  </Panel>
</div>
