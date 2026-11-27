<script>
  // Bedienreihe des Abspielers: Zufall, Zurück, Abspielen/Anhalten, Weiter, Wiederholen.
  // compact für die Abspielleiste, large für den großen Abspieler am Telefon (Tippflächen ab 48 px).
  import { Icon, IconButton } from '@designkatalog/mirage';
  import { player } from '../lib/player.svelte.js';

  /** @type {{ size?: 'compact' | 'large', class?: string }} */
  let { size = 'compact', class: className = '' } = $props();

  const repeatLabel = $derived(
    player.repeat === 'off' ? 'Wiederholen: aus' : player.repeat === 'all' ? 'Wiederholen: alle' : 'Wiederholen: diesen Titel',
  );

  const toggleBox = {
    compact: 'size-9 text-sm',
    large: 'size-12 text-lg',
  };
  const toggleState = (on) =>
    on
      ? 'text-violet-600 hover:bg-violet-300/30 dark:text-violet-300 dark:hover:bg-cloud/60'
      : 'text-zinc-500 hover:bg-zinc-800/5 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-white/15 dark:hover:text-white';
</script>

<div data-el="mirage/music-controls" class={['flex items-center', size === 'large' ? 'justify-between gap-2' : 'justify-center gap-2', className]}>
  <button
    type="button"
    aria-pressed={player.shuffle}
    aria-label="Zufällige Reihenfolge"
    title="Zufällige Reihenfolge"
    onclick={() => (player.shuffle = !player.shuffle)}
    class={['relative grid place-items-center rounded-full transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400/70', toggleBox[size], toggleState(player.shuffle)]}
  >
    <Icon name="shuffle" />
    {#if player.shuffle}<span class="absolute bottom-1 size-1 rounded-full bg-current" aria-hidden="true"></span>{/if}
  </button>

  <IconButton label="Zurück" icon="backward-step" variant="ghost" shape="round" size={size === 'large' ? 'lg' : 'md'} onclick={() => player.previous()} />

  {#if size === 'large'}
    <button
      type="button"
      aria-label={player.playing ? 'Anhalten' : 'Abspielen'}
      onclick={() => player.toggle()}
      class="grid size-16 place-items-center rounded-full bg-zinc-800 text-2xl text-white shadow-lg transition duration-200 hover:bg-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400/70 motion-safe:active:scale-95 dark:bg-white dark:text-black dark:shadow-none dark:hover:bg-zinc-200"
    >
      <Icon name={player.playing ? 'pause' : 'play'} class={player.playing ? '' : 'translate-x-0.5'} />
    </button>
  {:else}
    <button
      type="button"
      aria-label={player.playing ? 'Anhalten' : 'Abspielen'}
      title={player.playing ? 'Anhalten' : 'Abspielen'}
      onclick={() => player.toggle()}
      class="grid size-10 place-items-center rounded-full bg-zinc-800 text-white transition duration-200 hover:bg-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400/70 motion-safe:hover:scale-105 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
    >
      <Icon name={player.playing ? 'pause' : 'play'} class={player.playing ? '' : 'translate-x-px'} />
    </button>
  {/if}

  <IconButton label="Weiter" icon="forward-step" variant="ghost" shape="round" size={size === 'large' ? 'lg' : 'md'} onclick={() => player.next()} />

  <button
    type="button"
    aria-label={repeatLabel}
    title={repeatLabel}
    onclick={() => player.cycleRepeat()}
    class={['relative grid place-items-center rounded-full transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400/70', toggleBox[size], toggleState(player.repeat !== 'off')]}
  >
    <Icon name="repeat" />
    {#if player.repeat === 'one'}<span class="absolute top-1 right-1 text-[9px] leading-none font-bold" aria-hidden="true">1</span>{/if}
    {#if player.repeat !== 'off'}<span class="absolute bottom-1 size-1 rounded-full bg-current" aria-hidden="true"></span>{/if}
  </button>
</div>
