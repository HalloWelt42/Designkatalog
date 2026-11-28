<script>
  // dateiregie/music-volume - Lautstärke: stiller Quadratknopf Stumm (Symbol nach Stufe), daneben der Regler der
  // Bibliothek mit Wert in Prozent. Stumm lässt den Reglerwert stehen; Ziehen am Regler hebt Stumm auf.
  import { IconButton, Range } from '@designkatalog/dateiregie';
  import { player } from '../lib/player.svelte.js';

  /** @type {{ size?: 'md' | 'lg', showValue?: boolean, class?: string }} */
  let { size = 'md', showValue = true, class: className = '' } = $props();

  const icon = $derived(player.muted || player.volume === 0 ? 'volume-xmark' : player.volume < 50 ? 'volume-low' : 'volume-high');
</script>

<div data-el="dateiregie/music-volume" class={['flex min-w-0 items-center gap-2', className]}>
  <IconButton {icon} label={player.muted ? 'Ton wieder an' : 'Stumm schalten'} variant="quiet" {size} pressed={player.muted} onclick={() => (player.muted = !player.muted)} />
  <Range bind:value={player.volume} label="Lautstärke" unit="%" {showValue} oninput={() => (player.muted = false)} class="min-w-0 flex-1" />
</div>
