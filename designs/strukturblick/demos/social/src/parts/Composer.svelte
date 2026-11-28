<script>
  // strukturblick/social-composer - Eingabekasten für einen neuen Beitrag: Avatar, Textbereich mit Zähler (280 Zeichen)
  // und Veröffentlichen. Der Beitrag erscheint oben im Verlauf; leer bleibt der Knopf gesperrt.
  import { Avatar, Textarea, Button } from '@designkatalog/strukturblick';
  import { publish, meName } from '../lib/social.svelte.js';
  import { viewport } from '../lib/viewport.svelte.js';

  /** @type {{ onsent?: () => void, compact?: boolean }} */
  let { onsent, compact = false } = $props();
  let text = $state('');

  function submit(event) {
    event.preventDefault();
    if (!text.trim()) return;
    publish(text.trim());
    text = '';
    onsent?.();
  }
</script>

<form data-el="strukturblick/social-composer" class="flex gap-3" onsubmit={submit}>
  {#if !compact}<Avatar label={meName} />{/if}
  <div class="flex min-w-0 flex-1 flex-col gap-2">
    <Textarea bind:value={text} label="Neuer Beitrag" placeholder="Was gibt es Neues?" rows={compact ? 4 : 2} maxlength={280} />
    <div class="flex justify-end">
      <Button type="submit" variant="primary" icon="paper-plane" size={viewport.wide ? 'md' : 'lg'} disabled={!text.trim()}>Veröffentlichen</Button>
    </div>
  </div>
</form>
