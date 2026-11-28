<script>
  // atelier/dateien-rename - Umbenennen im Dialog (B13, Rückfrage 420 px): Feld mit dem bisherigen Namen, der Name ohne
  // Endung ist beim Öffnen markiert. Leere Namen, verbotene Zeichen und Namen, die es im Ordner schon gibt, nennen
  // ihren Grund unter dem Feld; der Hauptknopf ist dann gesperrt. Enter bestätigt, Esc bricht ab.
  import { Dialog, Button, FormRow, TextInput } from '@designkatalog/atelier';

  /** @type {{ z: import('../lib/zustand.svelte.js').Dateiverwaltung }} */
  let { z } = $props();

  const offen = $derived(z.dialog === 'umbenennen' && z.gewaehlt.length === 1);
  let name = $state('');
  let beruehrt = $state(false);

  // Beim Öffnen: bisheriger Name, Stamm ohne Endung markiert
  $effect(() => {
    if (!offen) return;
    const k = z.gewaehlt[0];
    name = k.name;
    beruehrt = false;
    const punkt = k.ordner ? -1 : k.name.lastIndexOf('.');
    queueMicrotask(() => {
      const feld = /** @type {HTMLInputElement | null} */ (document.getElementById('dateien-name'));
      feld?.focus();
      feld?.setSelectionRange(0, punkt > 0 ? punkt : k.name.length);
    });
  });

  const fehler = $derived(z.namensFehler(name));

  function bestaetige() {
    beruehrt = true;
    if (fehler) return;
    z.umbenennen(name.trim());
  }
</script>

<Dialog open={offen} title="Umbenennen" size="rueckfrage" onclose={() => (z.dialog = null)} onconfirm={bestaetige}>
  <div data-el="atelier/dateien-rename" class="grid gap-at-l6">
    <p class="text-at-text-2">Neuer Name für {z.gewaehlt[0]?.ordner ? 'den Ordner' : 'die Datei'} in {z.ablage.get(z.gewaehlt[0]?.eltern)?.name}:</p>
    <FormRow label="Name" id="dateien-name" error={beruehrt || name !== z.gewaehlt[0]?.name ? fehler : ''}>
      {#snippet children({ id, describedby, invalid })}
        <TextInput {id} {describedby} error={invalid} bind:value={name} oninput={() => (beruehrt = true)} />
      {/snippet}
    </FormRow>
  </div>
  {#snippet footer()}
    <Button onclick={() => (z.dialog = null)}>Abbrechen</Button>
    <Button variant="primary" disabled={!!fehler} reason={fehler} onclick={bestaetige}>Umbenennen</Button>
  {/snippet}
</Dialog>
