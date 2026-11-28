<script>
  // kiste/social-composer - Schreiben im Fenster (am Telefon im Blatt): Avatar und Name, Textbereich mit Zähler
  // "12 von 280 Zeichen" und Wahl, wer den Beitrag sieht. Zu lang färbt das Feld als Fehler. Fuß mit Abbrechen und dem
  // Hauptknopf Senden; ohne Text oder zu lang gesperrt mit Grund. Senden setzt den Beitrag oben in den Verlauf.
  import { Dialog, MediaObject, Avatar, Field, Textarea, Segmented, Button, ButtonGroup } from '@designkatalog/kiste';
  import { me, publish } from '../lib/social.svelte.js';
  import { MAX_LENGTH } from '../data.js';

  /** @type {{ open?: boolean, onsent?: () => void }} */
  let { open = $bindable(false), onsent } = $props();

  let text = $state('');
  let audience = $state('alle');
  const length = $derived(text.trim().length);
  const tooLong = $derived(length > MAX_LENGTH);
  const reason = $derived(!length ? 'Erst etwas schreiben' : tooLong ? `Höchstens ${MAX_LENGTH} Zeichen` : undefined);

  function send() {
    if (reason) return;
    publish(text, /** @type {'alle' | 'folgende'} */ (audience));
    text = '';
    open = false;
    onsent?.();
  }
</script>

<Dialog bind:open title="Neuer Beitrag" sub="Erscheint sofort oben im Verlauf." size="mittel" initial="textarea">
  <div data-el="kiste/social-composer" class="grid min-w-0 gap-4">
    <MediaObject title={me.name} sub="@{me.handle}">
      {#snippet media()}<Avatar name={me.name} tone="tinte" />{/snippet}
    </MediaObject>
    <Field
      label="Beitrag"
      hint={tooLong ? undefined : `${length} von ${MAX_LENGTH} Zeichen`}
      error={tooLong ? `${length} von ${MAX_LENGTH} Zeichen: ${length - MAX_LENGTH} zu viel` : undefined}
    >
      <Textarea bind:value={text} rows={5} placeholder="Was gibt es Neues?" />
    </Field>
    <Field label="Sichtbar für" group>
      <Segmented
        bind:value={audience}
        label="Sichtbar für"
        full
        options={[
          { value: 'alle', label: 'Alle', icon: 'earth-europe' },
          { value: 'folgende', label: 'Folgende', icon: 'users' },
        ]}
      />
    </Field>
  </div>
  {#snippet footer({ form })}
    <ButtonGroup layout={form === 'blatt' ? 'split' : 'row'} align="end" class="w-full">
      <Button variant="quiet" onclick={() => (open = false)}>Abbrechen</Button>
      <Button variant="primary" icon="paper-plane" size={form === 'blatt' ? 'lg' : 'md'} disabled={!!reason} {reason} onclick={send}>Senden</Button>
    </ButtonGroup>
  {/snippet}
</Dialog>
