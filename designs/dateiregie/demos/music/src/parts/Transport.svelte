<script>
  // dateiregie/music-controls - Bedienreihe des Abspielers: Zufall und Wiederholen als Umschalter (gedrückt im weichen
  // Akzent), Zurück und Weiter still, Abspielen oder Anhalten als Primärknopf. Wiederholen kennt drei Stufen (aus, alle,
  // einen); die Stufe steht im Namen und als kleine Ziffer. size md für die Leiste, lg (44 px) für das Telefon.
  import { IconButton } from '@designkatalog/dateiregie';
  import { player } from '../lib/player.svelte.js';

  /** @type {{ size?: 'md' | 'lg', class?: string }} */
  let { size = 'md', class: className = '' } = $props();

  const repeatLabel = $derived(
    player.repeat === 'one' ? 'Wiederholen: diesen Titel' : player.repeat === 'all' ? 'Wiederholen: alle' : 'Wiederholen: aus',
  );
</script>

<div data-el="dateiregie/music-controls" role="group" aria-label="Wiedergabe" class={['flex items-center gap-2', className]}>
  <IconButton icon="shuffle" label={player.shuffle ? 'Zufall an' : 'Zufall aus'} variant="quiet" {size} pressed={player.shuffle} onclick={() => (player.shuffle = !player.shuffle)} />
  <IconButton icon="backward-step" label="Zurück" variant="quiet" {size} onclick={() => player.previous()} />
  <IconButton
    icon={player.playing ? 'pause' : 'play'}
    label={player.playing ? 'Anhalten' : 'Abspielen'}
    variant="primary"
    {size}
    data-start
    onclick={() => player.toggle()}
  />
  <IconButton icon="forward-step" label="Weiter" variant="quiet" {size} onclick={() => player.next()} />
  <span class="relative inline-flex">
    <IconButton icon="repeat" label={repeatLabel} variant="quiet" {size} pressed={player.repeat !== 'off'} onclick={() => player.cycleRepeat()} />
    {#if player.repeat === 'one'}
      <span aria-hidden="true" class="dr-zahl pointer-events-none absolute right-0.5 bottom-0 text-[0.625rem] font-semibold text-dr-akzent">1</span>
    {/if}
  </span>
</div>
