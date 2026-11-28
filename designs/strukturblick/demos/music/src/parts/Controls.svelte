<script>
  // Bedienreihe des Abspielers: Zufall, Zurück, Abspielen oder Anhalten, Weiter, Wiederholen (aus, alle, ein Titel).
  // Symbolknöpfe der Bibliothek; Zufall und Wiederholen sind Umschalter, Abspielen ist der Primärknopf.
  // size md für die Abspielleiste, lg für den großen Abspieler am Telefon (44 px Tippflächen).
  import { IconButton } from '@designkatalog/strukturblick';
  import { player } from '../lib/player.svelte.js';

  /** @type {{ size?: 'md' | 'lg', class?: string }} */
  let { size = 'md', class: className = '' } = $props();

  const repeatLabel = $derived(
    player.repeat === 'off' ? 'Wiederholen: aus' : player.repeat === 'all' ? 'Wiederholen: alle Titel' : 'Wiederholen: diesen Titel',
  );
  const side = $derived(size === 'lg' ? 'lg' : 'sm');
</script>

<div
  data-el="strukturblick/music-controls"
  role="group"
  aria-label="Wiedergabe"
  class={['flex items-center', size === 'lg' ? 'justify-between gap-2' : 'justify-center gap-2', className]}
>
  <IconButton icon="shuffle" label="Zufällige Reihenfolge" variant="quiet" size={side} pressed={player.shuffle} onclick={() => (player.shuffle = !player.shuffle)} />
  <IconButton icon="backward-step" label="Zurück" variant="quiet" size={size} onclick={() => player.previous()} />
  <IconButton
    icon={player.playing ? 'pause' : 'play'}
    label={player.playing ? 'Anhalten' : 'Abspielen'}
    variant="primary"
    size={size}
    data-start
    onclick={() => player.toggle()}
  />
  <IconButton icon="forward-step" label="Weiter" variant="quiet" size={size} onclick={() => player.next()} />
  <span class="relative inline-flex">
    <IconButton icon="repeat" label={repeatLabel} variant="quiet" size={side} pressed={player.repeat !== 'off'} onclick={() => player.cycleRepeat()} />
    {#if player.repeat === 'one'}
      <span class="pointer-events-none absolute right-0.5 bottom-0 font-sb-mono text-[0.625rem] leading-none font-semibold text-sb-akzent" aria-hidden="true">1</span>
    {/if}
  </span>
</div>
