<script>
  // kiste/gaming-lending - Fläche "Verleih": Zustand als Pille (Im Regal in Moos, Verliehen an ... in Messing mit
  // Datum), dazu Verleihen (Fenster beziehungsweise Blatt mit der Wahl der Person) oder Zurückbekommen. Ein verliehenes
  // Spiel lässt sich nicht starten; das sagt der Seitenkopf als Sperrgrund.
  import { Button, Chip, Dialog, Panel, RadioGroup } from '@designkatalog/kiste';
  import { friendName, friends } from '../data.js';
  import { shelf } from '../lib/store.svelte.js';

  /** @type {{ game: import('../data.js').Game, class?: string }} */
  let { game, class: className = '' } = $props();

  let open = $state(false);
  let who = $state(friends[0].id);
  const options = friends.map((f) => ({ value: f.id, label: f.person?.name ?? f.id, note: `${f.person?.city ?? ''} · ${f.status}` }));

  function lend() {
    shelf.lend(game.id, who);
    open = false;
  }
</script>

<div data-el="kiste/gaming-lending" class={['min-w-0', className]}>
  <Panel title="Verleih">
    <div class="flex flex-wrap items-center gap-2">
      {#if game.lentTo}
        <Chip label="Verliehen an {friendName(game.lentTo)}" tone="messing" icon="handshake" />
        <span class="text-ki-klein text-ki-tinte-leise">seit {game.lentSince}</span>
      {:else}
        <Chip label="Im Regal" tone="moos" icon="check" />
        <span class="text-ki-klein text-ki-tinte-leise">{game.players} Spieler</span>
      {/if}
    </div>
    {#snippet footer()}
      {#if game.lentTo}
        <Button size="sm" icon="rotate-left" onclick={() => shelf.giveBack(game.id)}>Zurückbekommen</Button>
      {:else}
        <Button size="sm" icon="handshake" onclick={() => (open = true)}>Verleihen</Button>
      {/if}
    {/snippet}
  </Panel>
</div>

<Dialog bind:open title="{game.title} verleihen" sub="Wer bekommt das Spiel?" size="schmal">
  <RadioGroup {options} bind:value={who} label="Person" look="cards" />
  {#snippet footer()}
    <Button variant="quiet" onclick={() => (open = false)}>Abbrechen</Button>
    <Button variant="primary" icon="handshake" onclick={lend}>An {friendName(who)} verleihen</Button>
  {/snippet}
</Dialog>
