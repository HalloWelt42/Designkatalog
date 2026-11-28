<script>
  // Spielansicht (?seite=spiel&id=g1): großer Kopf, darunter Reiter Übersicht, Erfolge, Rangliste.
  // Rechner: Seitenleiste mit Spielinfo, Freunden im Spiel und weiteren Spielen. Tablet: Seitenleiste
  // unter den Reitern zweispaltig. Der Parameter abschnitt=erfolge oder abschnitt=rangliste öffnet den passenden Reiter.
  import { Bild } from '@designkatalog/demo-kit';
  import { bildFuer } from '@designkatalog/demo-content';
  import { Container, Tabs, Stat, Button, Avatar, EmptyState, Breadcrumb, LiveDot } from '@designkatalog/mirage';
  import GameHero from '../parts/GameHero.svelte';
  import Achievements from '../parts/Achievements.svelte';
  import Leaderboard from '../parts/Leaderboard.svelte';
  import { gameById, games, achievementsFor, friendsPlaying, lastPlayedLabel, toneFor } from '../data.js';
  import { route, href } from '../lib/router.svelte.js';
  import { cover } from '../lib/theme.svelte.js';

  const TABS = [
    { value: 'uebersicht', label: 'Übersicht', icon: 'circle-info' },
    { value: 'erfolge', label: 'Erfolge', icon: 'trophy' },
    { value: 'rangliste', label: 'Rangliste', icon: 'ranking-star' },
  ];
  const isTab = (key) => TABS.some((t) => t.value === key);

  const game = $derived(gameById(route.id));
  const list = $derived(game ? achievementsFor(game.id) : []);
  const playing = $derived(game ? friendsPlaying(game.id) : []);
  const more = $derived(game ? games.filter((g) => g.id !== game.id).sort((a, b) => a.daysAgo - b.daysAgo).slice(0, 3) : []);

  let tab = $state('uebersicht');
  // Reiter folgt der Sprungmarke (auch bei Zurück und Vor)
  $effect.pre(() => {
    tab = isTab(route.hash) ? route.hash : 'uebersicht';
  });
</script>

<Container class="pt-2 pb-36 lg:pb-20">
  {#if game}
    <Breadcrumb items={[{ label: 'Spielhalle', href: href() }, { label: 'Bibliothek', href: href('start', '', 'bibliothek') }, { label: game.title }]} class="mb-4 hidden sm:block" />
    <GameHero {game} />

    <div class="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_22rem]">
      <div id={isTab(route.hash) ? route.hash : 'reiter'} class="min-w-0 scroll-mt-24">
        <Tabs tabs={TABS} bind:value={tab} label="Bereiche des Spiels" class="[&_[role=tab]]:min-h-11">
          {#snippet panel(current)}
            {#if current.value === 'uebersicht'}
              <div class="flex flex-col gap-5">
                <p class="max-w-3xl text-base/relaxed text-pretty text-gray-600 sm:text-lg/relaxed dark:text-zinc-400">{game.text}</p>
                <div class="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
                  <Stat value="{game.hours} h" label="Spielzeit" class="p-5!" />
                  <Stat value="{game.progress} %" label="Fortschritt" class="p-5!" />
                  <Stat value="{list.filter((a) => a.done).length}/{list.length}" label="Erfolge" class="p-5!" />
                  <Stat value={game.rating.toLocaleString('de-DE')} label="Wertung" class="p-5!" />
                </div>
                <Achievements items={list.filter((a) => a.done).slice(0, 3)} title="Zuletzt erreicht">
                  {#snippet footer()}
                    <Button variant="text" arrow onclick={() => (tab = 'erfolge')}>Alle {list.length} Erfolge</Button>
                  {/snippet}
                </Achievements>
              </div>
            {:else if current.value === 'erfolge'}
              <Achievements items={list} filterable />
            {:else}
              <Leaderboard gameId={game.id} title="Rangliste in {game.title}" id="rangliste-spiel" />
            {/if}
          {/snippet}
        </Tabs>
      </div>

      <aside class="grid grid-cols-1 content-start gap-5 md:grid-cols-2 lg:grid-cols-1" aria-label="Mehr zum Spiel">
        <section class="rounded-2xl bg-gray-100 p-5 ring-1 ring-black/5 dark:bg-mirage dark:ring-white/10">
          <h2 class="font-semibold text-gray-900 dark:text-white">Über das Spiel</h2>
          <dl class="mt-3 divide-y divide-gray-200 text-sm dark:divide-white/10">
            {#each [['Genre', game.genre], ['Spielende', game.players], ['Stand', game.chapter], ['Zuletzt', lastPlayedLabel(game.daysAgo)]] as [term, value] (term)}
              <div class="flex justify-between gap-4 py-2.5">
                <dt class="text-gray-500 dark:text-gray-400">{term}</dt>
                <dd class="text-right font-medium text-gray-800 dark:text-zinc-300">{value}</dd>
              </div>
            {/each}
          </dl>
        </section>

        <section class="rounded-2xl bg-gray-100 p-5 ring-1 ring-black/5 dark:bg-mirage dark:ring-white/10">
          <h2 class="font-semibold text-gray-900 dark:text-white">Freunde in {game.title}</h2>
          {#if playing.length}
            <ul class="mt-3 flex flex-col gap-2">
              {#each playing as friend (friend.id)}
                <li class="flex items-center gap-3">
                  <Avatar name={friend.person.name} size="sm" tone={toneFor(friend.id)} />
                  <span class="min-w-0 grow">
                    <span class="block truncate text-sm font-medium text-gray-900 dark:text-white">{friend.person.name}</span>
                    <span class="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                      {#if friend.status === 'online'}<LiveDot /> online{:else}{friend.activity}{/if}
                    </span>
                  </span>
                </li>
              {/each}
            </ul>
          {:else}
            <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">Noch niemand aus deiner Liste spielt das.</p>
          {/if}
        </section>

        <section class="rounded-2xl bg-gray-100 p-5 ring-1 ring-black/5 md:col-span-2 lg:col-span-1 dark:bg-mirage dark:ring-white/10">
          <h2 class="font-semibold text-gray-900 dark:text-white">Zuletzt gespielt</h2>
          <ul class="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-1">
            {#each more as other (other.id)}
              <li>
                <a
                  href={href('spiel', other.id)}
                  class="flex min-h-14 items-center gap-3 rounded-xl p-2 transition duration-200 hover:bg-white/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 dark:hover:bg-slate-950/30"
                >
                  <span class="size-11 shrink-0 overflow-hidden rounded-lg" style:background={cover(other.id)} aria-hidden="true"><Bild bild={bildFuer(other.id)} /></span>
                  <span class="min-w-0">
                    <span class="block truncate text-sm font-medium text-gray-900 dark:text-white">{other.title}</span>
                    <span class="block text-xs text-gray-500 dark:text-gray-400">{other.genre} · {other.progress} %</span>
                  </span>
                </a>
              </li>
            {/each}
          </ul>
        </section>
      </aside>
    </div>
  {:else}
    <EmptyState icon="gamepad" title="Dieses Spiel gibt es nicht" class="mt-10">
      In der Bibliothek steht kein Spiel mit der Kennung "{route.id}".
      {#snippet actions()}
        <Button variant="contrast" href={href('start', '', 'bibliothek')} icon="arrow-left">Zur Bibliothek</Button>
      {/snippet}
    </EmptyState>
  {/if}
</Container>
