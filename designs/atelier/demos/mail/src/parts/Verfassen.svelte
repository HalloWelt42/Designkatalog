<script>
  // atelier/mail-compose - Verfassen als Dialog (Vorgabe 5.2, B13, 760 px, am Kopf ziehbar): Formtabelle mit Von
  // (Konto), An, Kopie, Betreff, Text (A12) und Anhängen (weitergeleitete als Chips, eigene über die Dateiwahl).
  // Senden ist der Hauptknopf und nennt seinen Grund, solange Empfänger fehlen oder ungültig sind; ⌘↩ sendet.
  // Schließen sichert eine begonnene Nachricht als Entwurf, Verwerfen lässt sich über die Meldung zurückholen.
  import { Dialog, Button, FormTable, FormRow, TextInput, Textarea, Select, Chip, FileInput } from '@designkatalog/atelier';
  import { groesseText } from '../data.js';

  /** @type {{ z: import('../lib/zustand.svelte.js').Mail }} */
  let { z } = $props();

  const e = $derived(z.verfassen);
  const titel = $derived(!e ? 'Neue Nachricht' : e.art === 'antwort' ? 'Antworten' : e.art === 'weiter' ? 'Weiterleiten' : e.entwurf ? 'Entwurf' : 'Neue Nachricht');
  let versucht = $state(false);
  let anGeaendert = $state(false);
  $effect(() => {
    if (!e) {
      versucht = false;
      anGeaendert = false;
    }
  });
  const fehler = $derived(e ? z.empfaengerFehler(e) : '');
  const konten = $derived(z.post.konten.map((k) => ({ value: k.id, label: `${k.name} <${k.adresse}>` })));

  function senden() {
    versucht = true;
    if (!fehler) z.senden();
  }
  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      senden();
    }
  }
</script>

<Dialog open={!!e} title={titel} size="einstellungen" draggable onclose={() => z.schliesseVerfassen()} backdropCloses={false} initial={e?.art === 'antwort' ? 'textarea' : e?.an ? '#mail-betreff' : '#mail-an'}>
  {#if e}
    <!-- svelte-ignore a11y_no_static_element_interactions (⌘↩ sendet aus jedem Feld) -->
    <div data-el="atelier/mail-compose" class="grid gap-at-l8" {onkeydown}>
      <FormTable labelWidth="dialog" gap="dialog">
        <FormRow label="Von" id="mail-von" cols="dialog">
          {#snippet children({ id })}<Select {id} options={konten} bind:value={e.konto} size="md" width="voll" />{/snippet}
        </FormRow>
        <FormRow label="An" id="mail-an" cols="dialog" error={versucht || anGeaendert ? fehler : ''} help="Mehrere Adressen mit Komma trennen">
          {#snippet children({ id, describedby, invalid })}
            <TextInput {id} {describedby} error={invalid} bind:value={e.an} placeholder="name@beispiel.de" onchange={() => (anGeaendert = true)} />
          {/snippet}
        </FormRow>
        <FormRow label="Kopie" id="mail-kopie" cols="dialog">
          {#snippet children({ id })}<TextInput {id} bind:value={e.kopie} />{/snippet}
        </FormRow>
        <FormRow label="Betreff" id="mail-betreff" cols="dialog">
          {#snippet children({ id })}<TextInput {id} bind:value={e.betreff} placeholder="Worum geht es?" />{/snippet}
        </FormRow>
        <FormRow label="Text" id="mail-text" cols="dialog" align="start">
          {#snippet children({ id })}<Textarea {id} bind:value={e.text} rows={11} class="w-full" />{/snippet}
        </FormRow>
        <FormRow label="Anhänge" group cols="dialog" align="start">
          {#snippet children()}
            {#each e.anhaenge as a (a.id)}
              <Chip label="{a.name} ({groesseText(a.groesse)})" icon="paperclip" onremove={() => (e.anhaenge = e.anhaenge.filter((x) => x.id !== a.id))} removeLabel="{a.name} entfernen" />
            {/each}
            <FileInput bind:files={e.dateien} multiple label="Datei anhängen" />
          {/snippet}
        </FormRow>
      </FormTable>
    </div>
  {/if}
  {#snippet footer()}
    <Button variant="quiet" icon="trash-can" iconVariant="regular" onclick={() => z.verwirf()} class="mr-auto">Verwerfen</Button>
    <Button icon="floppy-disk" iconVariant="regular" onclick={() => z.schliesseVerfassen()}>Als Entwurf sichern</Button>
    <Button variant="primary" icon="paper-plane" disabled={!!fehler} reason={fehler} onclick={senden}>Senden</Button>
  {/snippet}
</Dialog>
