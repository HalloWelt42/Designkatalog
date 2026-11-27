<script>
  // Ressortleiste als umbrechende Pillenreihe (nie seitlich rollend): Titelseite plus alle Ressorts,
  // das aktuelle markiert. Tippflächen am Telefon 44 px.
  import { href } from '../lib/router.svelte.js';
  import { sections } from '../stories.js';

  /** @type {{ active?: string, home?: boolean, class?: string }} */
  let { active = '', home = true, class: className = '' } = $props();

  const pill = 'inline-flex min-h-11 items-center rounded-full px-4 text-sm transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 lg:min-h-9';
  const idle = 'bg-zinc-200/60 hover:bg-zinc-200 dark:bg-slate-950/30 dark:ring-1 dark:ring-slate-700/50 dark:ring-inset dark:hover:bg-cloud/70';
  const on = 'bg-violet-300/70 font-medium dark:bg-cloud dark:ring-1 dark:ring-slate-700/50 dark:ring-inset';
</script>

<nav data-el="mirage/news-section-nav" aria-label="Ressorts" class={className}>
  <ul class="flex flex-wrap gap-2">
    {#if home}
      <li><a href={href()} class={[pill, !active ? on : idle]} aria-current={!active ? 'page' : undefined}>Titelseite</a></li>
    {/if}
    {#each sections as name (name)}
      <li>
        <a href={href({ seite: 'ressort', id: name })} class={[pill, active === name ? on : idle]} aria-current={active === name ? 'page' : undefined}>{name}</a>
      </li>
    {/each}
  </ul>
</nav>
