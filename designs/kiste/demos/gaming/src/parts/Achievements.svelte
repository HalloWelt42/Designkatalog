<script>
  // kiste/gaming-achievements - Erfolge eines Spiels als Eintragszeilen: Symbol in Moos (erreicht) oder leer (offen),
  // Titel, Satz und Seltenheit in Prozent, am Ende die Zustandsmarke. "Erfolg eintragen" öffnet die Wahl der offenen
  // Erfolge oder legt einen eigenen an (Fenster am Rechner, Blatt am Telefon); eingetragen meldet sich mit Rückgängig.
  import { Button, Dialog, EmptyState, EntryList, EntryRow, Field, Input, Panel, RadioGroup } from '@designkatalog/kiste';
  import { shelf } from '../lib/store.svelte.js';

  /** @type {{ game: import('../data.js').Game, open?: boolean, class?: string }} */
  let { game, open = $bindable(false), class: className = '' } = $props();

  const list = $derived(shelf.achievements.filter((a) => a.game === game.id));
  const pending = $derived(list.filter((a) => !a.done));
  let pick = $state('');
  let own = $state('');
  let error = $state('');
  const options = $derived([...pending.map((a) => ({ value: a.id, label: a.title, note: a.text })), { value: 'eigen', label: 'Eigener Erfolg', note: 'Etwas, das nicht in der Liste steht' }]);

  $effect(() => {
    if (open) {
      pick = pending[0]?.id ?? 'eigen';
      own = '';
      error = '';
    }
  });

  function save() {
    if (pick === 'eigen') {
      const title = own.trim();
      if (!title) {
        error = 'Gib dem Erfolg einen Namen.';
        return;
      }
      shelf.addAchievement(game.id, title);
    } else shelf.achieve(pick);
    open = false;
  }
</script>

<div data-el="kiste/gaming-achievements" class={['min-w-0', className]}>
  <Panel title="Erfolge">
    {#if list.length}
      <EntryList label="Erfolge in {game.title}">
        {#each list as a (a.id)}
          <EntryRow
            name={a.title}
            sub={a.rarity ? `${a.text} · ${a.rarity.toLocaleString('de-DE')} % haben ihn` : a.text}
            icon={a.done ? 'trophy' : 'lock'}
            tone={a.done ? 'moos' : 'keiner'}
            state={a.done ? 'normal' : 'leer'}
            mark={a.done ? { tone: 'gut', label: 'erreicht' } : { tone: 'neutral', label: 'offen', icon: 'hourglass-half' }}
          />
        {/each}
      </EntryList>
    {:else}
      <EmptyState icon="trophy" title="Noch keine Erfolge" text="Trage den ersten nach dem Spielen ein." level={3} />
    {/if}
    {#snippet footer()}
      <span class="text-ki-klein text-ki-tinte-leise"><b class="font-semibold text-ki-tinte-weich">{list.length - pending.length}</b> von {list.length} erreicht</span>
      <Button size="sm" icon="trophy" onclick={() => (open = true)}>Erfolg eintragen</Button>
    {/snippet}
  </Panel>
</div>

<Dialog bind:open title="Erfolg eintragen" sub={game.title} size="schmal">
  <div class="grid gap-4">
    <RadioGroup {options} bind:value={pick} label="Welcher Erfolg?" look="cards" />
    {#if pick === 'eigen'}
      <Field label="Name des Erfolgs" {error}>
        <Input bind:value={own} placeholder="Zum Beispiel: Ohne Karte zum Ziel" autocomplete="off" />
      </Field>
    {/if}
  </div>
  {#snippet footer()}
    <Button variant="quiet" onclick={() => (open = false)}>Abbrechen</Button>
    <Button variant="primary" icon="check" onclick={save}>Eintragen</Button>
  {/snippet}
</Dialog>

