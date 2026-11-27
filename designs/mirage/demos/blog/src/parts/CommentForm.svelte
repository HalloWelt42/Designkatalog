<script>
  // Kommentarformular: Name und Text mit Zeichenzähler, Prüfung beim Senden. Gesendet wird nichts;
  // eine Meldung sagt das, danach leert sich das Formular. replyTo() setzt eine Anrede und springt ins Feld.
  import { tick } from 'svelte';
  import { Field, Input, Textarea, Button } from '@designkatalog/mirage';
  import { toasts } from '../lib/notify.js';

  const MAX = 600;
  const uid = $props.id();
  const textId = `${uid}-text`;

  let name = $state('');
  let text = $state('');
  let errors = $state({ name: '', text: '' });

  /** Anrede für eine Antwort einsetzen und das Textfeld fokussieren. */
  export async function replyTo(firstName) {
    const greeting = `@${firstName} `;
    if (!text.startsWith(greeting)) text = greeting + text;
    await tick();
    const field = /** @type {HTMLTextAreaElement | null} */ (document.getElementById(textId));
    field?.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    field?.focus({ preventScroll: true });
    field?.setSelectionRange(text.length, text.length);
  }

  /** @param {SubmitEvent} event */
  function submit(event) {
    event.preventDefault();
    errors = {
      name: name.trim() ? '' : 'Bitte einen Namen angeben.',
      text: text.trim().length >= 3 ? '' : 'Bitte mindestens drei Zeichen schreiben.',
    };
    if (errors.name || errors.text) return;
    toasts.push({ tone: 'info', title: 'Kommentar nicht gesendet', text: 'Das ist eine Vorschau. Dein Text wurde nirgends gespeichert.' });
    name = '';
    text = '';
  }
</script>

<form
  data-el="mirage/blog-comment-form"
  class="rounded-2xl p-6 ring-1 ring-black/5 md:p-8 dark:ring-white/10"
  onsubmit={submit}
  novalidate
  aria-labelledby="{uid}-title"
>
  <h3 id="{uid}-title" class="text-lg font-semibold text-gray-900 dark:text-white">Kommentar schreiben</h3>
  <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">Freundlich und zur Sache. In dieser Vorschau wird nichts gesendet.</p>
  <div class="mt-6 flex flex-col gap-5">
    <Field label="Name" error={errors.name} required class="sm:max-w-sm">
      {#snippet children(field)}
        <Input bind:value={name} autocomplete="name" placeholder="Wie sollen wir dich nennen?" {...field} />
      {/snippet}
    </Field>
    <Field label="Kommentar" error={errors.text} required id={textId}>
      {#snippet children(field)}
        <Textarea bind:value={text} rows={5} maxlength={MAX} counter placeholder="Was denkst du?" {...field} />
      {/snippet}
    </Field>
  </div>
  <div class="mt-6 flex justify-end">
    <Button type="submit" icon="paper-plane" class="w-full sm:w-auto">Senden</Button>
  </div>
</form>
