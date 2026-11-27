<script>
  // Anmeldung für die Morgenlage per Post: Adresse prüfen, nichts senden, das in einer Meldung sagen.
  import { Field, Input, Button } from '@designkatalog/mirage';
  import { toasts } from '../lib/notify.js';

  /** @type {{ onsent?: () => void }} */
  let { onsent } = $props();

  let email = $state('');
  let error = $state('');

  /** @param {SubmitEvent} event */
  function submit(event) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      error = 'Bitte eine gültige Adresse eingeben, etwa name@beispiel.de.';
      return;
    }
    error = '';
    email = '';
    toasts.push({ tone: 'info', title: 'Nichts gesendet', text: 'Das ist eine Vorschau. Die Adresse wurde nicht gespeichert.' });
    onsent?.();
  }
</script>

<form data-el="mirage/news-morning-form" class="flex flex-col gap-4 text-left" onsubmit={submit} novalidate>
  <Field label="Adresse" {error}>
    {#snippet children(field)}
      <Input bind:value={email} type="email" autocomplete="email" placeholder="name@beispiel.de" icon="envelope" {...field} />
    {/snippet}
  </Field>
  <Button type="submit" icon="paper-plane" block>Morgenlage bestellen</Button>
</form>
