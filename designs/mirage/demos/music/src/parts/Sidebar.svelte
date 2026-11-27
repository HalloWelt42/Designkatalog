<script>
  // Seitenleiste ab md: Marke, Hauptnavigation (Start, Suche, Bibliothek, Wiedergabelisten), eigene Listen
  // mit kleinem Titelbild und die Taste für eine neue Liste. Aktiver Eintrag in der Offen-Farbe der Vorlage.
  import { music } from '@designkatalog/demo-content';
  import { Avatar, Button, Icon } from '@designkatalog/mirage';
  import { listener } from '../data.js';
  import { library } from '../lib/library.svelte.js';
  import { player } from '../lib/player.svelte.js';
  import { hrefFor, route } from '../lib/router.svelte.js';
  import { sections, sectionOf } from '../lib/sections.js';
  import Cover from './Cover.svelte';
  import PlayingBars from './PlayingBars.svelte';

  /** @type {{ oncreate: () => void, class?: string }} */
  let { oncreate, class: className = '' } = $props();

  const active = $derived(sectionOf(route.seite));
  const item = 'flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400/70';
  const idle = 'text-gray-600 hover:bg-zinc-200/60 hover:text-gray-900 dark:text-zinc-400 dark:hover:bg-cloud/50 dark:hover:text-white';
  const on = 'bg-violet-300/70 text-gray-900 dark:bg-cloud dark:text-white';
  const listPlaying = (list) => list.tracks.some((ref) => player.isCurrent(ref)) && player.playing;
</script>

<aside data-el="mirage/music-sidebar" class={['flex-col', className]} aria-label="Seitenleiste">
  <div class="flex min-h-0 grow flex-col rounded-2xl bg-gray-100 p-3 dark:bg-mirage">
    <a href={hrefFor('start')} class="flex items-center gap-2.5 rounded-xl px-3 py-3 focus-visible:outline-2 focus-visible:outline-violet-400/70">
      <span class="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-violet-400 to-cyan-400 text-sm text-white" aria-hidden="true">
        <Icon name="wave-square" />
      </span>
      <span class="text-lg font-semibold tracking-tight text-gray-900 dark:text-white">{music.title}</span>
    </a>

    <nav class="mt-3 flex flex-col gap-1" aria-label="Hauptnavigation">
      {#each sections as section (section.id)}
        <a href={hrefFor(section.id)} class={[item, active === section.id ? on : idle]} aria-current={active === section.id ? 'page' : undefined}>
          <Icon name={section.icon} fixed class="text-[0.95rem]" />
          {section.label}
        </a>
      {/each}
    </nav>

    <div class="mt-6 flex items-center justify-between px-3">
      <h2 class="text-xs font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">Deine Listen</h2>
      <button
        type="button"
        onclick={oncreate}
        aria-label="Neue Liste anlegen"
        title="Neue Liste anlegen"
        class="-mr-1.5 grid size-8 place-items-center rounded-lg text-gray-500 transition duration-200 hover:bg-zinc-200/60 hover:text-gray-900 focus-visible:outline-2 focus-visible:outline-violet-400/70 dark:text-zinc-400 dark:hover:bg-cloud/50 dark:hover:text-white"
      >
        <Icon name="plus" />
      </button>
    </div>
    <ul class="mt-2 -mr-1 flex min-h-0 grow flex-col gap-0.5 overflow-y-auto pr-1">
      {#each library.playlists as list (list.id)}
        {@const current = route.seite === 'liste' && route.id === list.id}
        <li>
          <a href={hrefFor('liste', list.id)} class={['flex items-center gap-3 rounded-xl p-2 transition duration-200 focus-visible:outline-2 focus-visible:outline-violet-400/70', current ? on : idle]}>
            <Cover seed={list.id} class="size-10 rounded-lg" />
            <span class="min-w-0 grow">
              <span class="block truncate text-sm font-medium text-gray-900 dark:text-white">{list.title}</span>
              <span class="block truncate text-xs text-gray-500 dark:text-zinc-400">Liste · {list.tracks.length} Titel</span>
            </span>
            {#if listPlaying(list)}<PlayingBars playing />{/if}
          </a>
        </li>
      {/each}
    </ul>
    <div class="mt-3 border-t border-t-black/10 pt-3 dark:border-t-white/10">
      <Button variant="soft" size="sm" icon="plus" block onclick={oncreate}>Neue Liste</Button>
    </div>
  </div>
  <div class="mt-3 flex items-center gap-3 rounded-2xl bg-gray-100 p-3 dark:bg-mirage">
    <Avatar name={listener.name} size="sm" tone="cyan" />
    <div class="min-w-0">
      <p class="truncate text-sm font-medium text-gray-900 dark:text-white">{listener.name}</p>
      <p class="truncate text-xs text-gray-500 dark:text-zinc-400">{library.liked.size} gemerkte Titel</p>
    </div>
  </div>
</aside>
