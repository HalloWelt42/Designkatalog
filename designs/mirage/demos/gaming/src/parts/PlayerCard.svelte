<script>
  // Spielerkarte: Avatar im Erfahrungsring, Stufe, Erfahrung als Fortschritt, Stunden, Spiele, Erfolge.
  // compact: Querstreifen für Telefon und Tablet (über der Startansicht), sonst Karte der Seitenleiste.
  import { Avatar, Badge, Progress, GlowBlob, LightStreaks } from '@designkatalog/mirage';
  import { player, games, achievements, formatScore } from '../data.js';

  /** @type {{ compact?: boolean, class?: string }} */
  let { compact = false, class: className = '' } = $props();

  const unlocked = achievements.filter((a) => a.done).length;
  const ring = $derived(compact ? { size: 52, stroke: 3 } : { size: 92, stroke: 4 });
  const radius = $derived((ring.size - ring.stroke) / 2);
  const circumference = $derived(2 * Math.PI * radius);
  const stats = [
    { label: 'Stunden', value: formatScore(player.hours) },
    { label: 'Spiele', value: String(games.length) },
    { label: 'Erfolge', value: String(unlocked) },
  ];
</script>

{#snippet levelRing(avatarSize)}
  <div class="relative grid shrink-0 place-items-center" style:width="{ring.size}px" style:height="{ring.size}px">
    <svg class="absolute inset-0 -rotate-90" viewBox="0 0 {ring.size} {ring.size}" aria-hidden="true">
      <circle cx={ring.size / 2} cy={ring.size / 2} r={radius} fill="none" stroke-width={ring.stroke} class="stroke-gray-300/70 dark:stroke-white/10" />
      <circle
        cx={ring.size / 2}
        cy={ring.size / 2}
        r={radius}
        fill="none"
        stroke-width={ring.stroke}
        stroke-linecap="round"
        stroke-dasharray={circumference}
        stroke-dashoffset={circumference * (1 - player.xp / 100)}
        class="stroke-violet-500 dark:stroke-violet-400"
      />
    </svg>
    <Avatar name={player.person.name} size={avatarSize} tone="indigo" />
  </div>
{/snippet}

{#if compact}
  <section
    data-el="mirage/gaming-player-card"
    aria-label="Spielerkarte"
    class={['flex items-center gap-4 rounded-2xl bg-gray-100 p-4 ring-1 ring-black/5 dark:bg-mirage dark:ring-white/10', className]}
  >
    {@render levelRing('sm')}
    <div class="min-w-0 grow">
      <div class="flex items-center gap-2">
        <p class="truncate font-semibold text-gray-900 dark:text-white">{player.person.name}</p>
        <Badge variant="category">Stufe {player.level}</Badge>
      </div>
      <Progress value={player.xp} tone="violet" size="sm" label="" class="mt-2" />
      <p class="mt-1.5 text-xs text-gray-500 dark:text-gray-400">{player.xp} % bis Stufe {player.level + 1} · {formatScore(player.hours)} Stunden</p>
    </div>
  </section>
{:else}
  <section
    data-el="mirage/gaming-player-card"
    aria-label="Spielerkarte"
    class={['relative isolate overflow-hidden rounded-2xl bg-gray-100 p-6 ring-1 ring-black/5 dark:bg-mirage dark:ring-white/10', className]}
  >
    <GlowBlob tone="violet" size={40} blur="3xl" class="-top-10 -right-10 -z-10 opacity-60" />
    <LightStreaks class="opacity-60" />
    <div class="flex items-center gap-4">
      {@render levelRing('md')}
      <div class="min-w-0">
        <p class="truncate text-lg font-semibold text-gray-900 dark:text-white">{player.person.name}</p>
        <p class="truncate text-sm text-gray-500 dark:text-gray-400">@{player.name}</p>
        <Badge variant="category" class="mt-2">Stufe {player.level}</Badge>
      </div>
    </div>
    <div class="mt-5">
      <div class="mb-2 flex items-baseline justify-between text-sm">
        <span class="font-medium text-gray-700 dark:text-zinc-300">Erfahrung</span>
        <span class="text-gray-500 tabular-nums dark:text-gray-400">{player.xp} %</span>
      </div>
      <Progress value={player.xp} tone="violet" label="Erfahrung bis zur nächsten Stufe" />
      <p class="mt-2 text-xs text-gray-500 dark:text-gray-400">Noch {100 - player.xp} % bis Stufe {player.level + 1}</p>
    </div>
    <dl class="mt-5 grid grid-cols-3 gap-2">
      {#each stats as stat (stat.label)}
        <div class="rounded-xl bg-white/60 px-2 py-3 text-center dark:bg-slate-950/30">
          <dt class="text-xs text-gray-500 dark:text-gray-400">{stat.label}</dt>
          <dd class="mt-0.5 font-semibold text-gray-900 tabular-nums dark:text-white">{stat.value}</dd>
        </div>
      {/each}
    </dl>
  </section>
{/if}
