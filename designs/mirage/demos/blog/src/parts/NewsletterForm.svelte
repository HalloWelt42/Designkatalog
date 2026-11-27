<script>
  // Anmeldung für neue Beiträge per Post: ein Feld, eine Taste. Prüft die Adresse, sendet nichts und
  // sagt das in einer Meldung. onsent meldet den Abschluss (etwa um einen Dialog zu schließen).
  import { Field, Input, Button } from '@designkatalog/mirage';
  import { toasts } from '../lib/notify.js';

  /** @type {{ onsent?: () => void, compact?: boolean }} */
  let { onsent, compact = false } = $props();

  let email = $state('');
  let error = $state('');

  const valid = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  /** @param {SubmitEvent} event */
  function submit(event) {
    event.preventDefault();
    if (!valid(email)) {
      error = 'Bitte eine gültige Adresse eingeben, etwa name@beispiel.de.';
      return;
    }
    error = '';
    toasts.push({ tone: 'info', title: 'Nichts gesendet', text: 'Das ist eine Vorschau. Die Adresse wurde nicht gespeichert.' });
    email = '';
    onsent?.();
  }
</script>

<form data-el="mirage/blog-newsletter-form" class={['flex flex-col gap-3', compact ? '' : 'sm:flex-row sm:items-start']} onsubmit={submit} novalidate>
  <Field label="Adresse" {error} class="min-w-0 grow">
    {#snippet children(field)}
      <Input bind:value={email} type="email" autocomplete="email" placeholder="name@beispiel.de" icon="envelope" {...field} />
    {/snippet}
  </Field>
  <Button type="submit" icon="paper-plane" class={compact ? 'w-full' : 'sm:mt-8'}>Anmelden</Button>
</form>
