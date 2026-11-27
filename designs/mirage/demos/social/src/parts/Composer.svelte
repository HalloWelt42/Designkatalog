<script>
  // Seitenteil mirage/social-composer - Eingabekasten für einen neuen Beitrag: Avatar, mehrzeiliges Feld mit
  // Zeichenzähler, angehängtes Bild als Medienfläche (entfernbar), Werkzeuge und Senden. Strg oder Befehl plus Enter sendet.
  // Senden fügt den Beitrag oben in den Verlauf ein (nur im Speicher).
  import { Avatar, Button, IconButton, Textarea } from '@designkatalog/mirage';
  import { social } from '../lib/social.svelte.js';
  import { ui } from '../lib/ui.svelte.js';
  import { cover } from '../lib/theme.svelte.js';
  import { avatarTone, limits } from '../data.js';
  import { CARD } from '../lib/classes.js';

  /** @type {{ variant?: 'card' | 'sheet', onsent?: () => void }} */
  let { variant = 'card', onsent } = $props();

  let text = $state('');
  let withImage = $state(false);
  let imageSeed = $state('anhang-1');
  /** @type {HTMLElement | undefined} */ let root = $state();

  const me = $derived(social.me);
  const empty = $derived(text.trim().length === 0);
  const textareaId = $props.id();

  function toggleImage() {
    withImage = !withImage;
    if (withImage) imageSeed = `anhang-${Date.now()}`;
  }

  function submit(event) {
    event?.preventDefault();
    if (!social.publish(text, withImage)) return;
    text = '';
    withImage = false;
    onsent?.();
  }

  function keydown(event) {
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) submit(event);
  }

  // Wunsch aus "Beitrag verfassen": Feld fokussieren, sobald es steht
  $effect(() => {
    if (!ui.focusComposer || !root) return;
    root.querySelector('textarea')?.focus();
    ui.focusComposer = false;
  });
</script>

<form
  bind:this={root}
  data-el="mirage/social-composer"
  aria-label="Neuer Beitrag"
  class={['flex gap-3 sm:gap-4', variant === 'card' ? [CARD, 'p-4 sm:p-5'] : '']}
  onsubmit={submit}
>
  <Avatar name={me.name} tone={avatarTone[me.id]} class="hidden sm:grid" />
  <div class="min-w-0 flex-1">
    <label for={textareaId} class="sr-only">Was gibt es Neues?</label>
    <Textarea
      id={textareaId}
      bind:value={text}
      rows={variant === 'sheet' ? 5 : 3}
      maxlength={limits.post}
      counter={text.length > 0}
      resize={false}
      placeholder="Was gibt es Neues, {me.name.split(' ')[0]}?"
      onkeydown={keydown}
    />

    {#if withImage}
      <div class="relative mt-3 aspect-[16/9] overflow-hidden rounded-xl ring-1 ring-black/5 dark:ring-white/10" style:background={cover(imageSeed)}>
        <span class="absolute bottom-3 left-3 rounded-full bg-black/40 px-2.5 py-1 text-xs text-white backdrop-blur-sm">Bild angehängt</span>
        <IconButton label="Bild entfernen" icon="xmark" variant="glass" size="sm" shape="round" class="absolute top-3 right-3 max-md:size-11" onclick={toggleImage} />
      </div>
    {/if}

    <div class="mt-3 flex items-center justify-between gap-3">
      <div class="flex items-center gap-1">
        <IconButton
          label={withImage ? 'Bild entfernen' : 'Bild anhängen'}
          icon="image"
          iconVariant="regular"
          shape="round"
          size={variant === 'sheet' ? 'lg' : 'md'}
          aria-pressed={withImage}
          class={withImage ? 'text-violet-600 dark:text-violet-300' : ''}
          onclick={toggleImage}
        />
        <span class="hidden text-xs text-gray-500 lg:inline dark:text-zinc-500">Strg + Enter sendet</span>
      </div>
      <Button type="submit" variant="primary" shape="pill" size={variant === 'sheet' ? 'md' : 'sm'} icon="paper-plane" disabled={empty}>Senden</Button>
    </div>
  </div>
</form>
