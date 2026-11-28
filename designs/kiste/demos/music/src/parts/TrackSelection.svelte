<script>
  // kiste/music-selection - Auswahlleiste der Titel (SelectionBar der Bibliothek, C27): erscheint, sobald Titel gewählt
  // sind, mit Abspielen, An die Warteschlange und Merken als Knöpfe auf Tinte; "Auswahl aufheben" beendet auch das
  // Wählen am Telefon. Gewählt über die Kästchen der Tabelle haftet sie über der Titelliste (place liste), gewählt
  // über "Wählen" in den Eintragszeilen (Telefon, große Schrift) steht sie im Fuß der Hülle (place fuss).
  import { Button, SelectionBar } from '@designkatalog/kiste';
  import { selection } from '../lib/selection.svelte.js';

  /** @type {{ place: 'liste' | 'fuss', class?: string }} */
  let { place, class: className = '' } = $props();

  const shown = $derived(selection.count > 0 && (place === 'fuss') === selection.picking);
</script>

{#if shown}
  <div data-el="kiste/music-selection" class={['min-w-0', className]}>
    <SelectionBar count={selection.count} text={selection.count === 1 ? '1 Titel gewählt' : `${selection.count} Titel gewählt`} label="Gewählte Titel" onclear={() => selection.clear()}>
      {#snippet actions()}
        <Button onInk="flaeche" size="sm" icon="play" onclick={() => selection.play()}>Abspielen</Button>
        <Button onInk="flaeche" size="sm" icon="list-ol" onclick={() => selection.enqueue()}>Anhängen</Button>
        <Button onInk="flaeche" size="sm" icon="heart" onclick={() => selection.like()}>Merken</Button>
      {/snippet}
    </SelectionBar>
  </div>
{/if}
