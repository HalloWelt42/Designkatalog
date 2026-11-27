<script>
  // Seitenteil mirage/social-conversation - geöffnetes Gespräch: Kopf (am Telefon mit Zurück), Tag, Sprechblasen
  // (eigene rechts dunkel, andere links in Kartenfarbe), Hinweis "schreibt", Eingabe mit Senden. Leerzustand ohne
  // Nachrichten. Neue Nachrichten rollen den Verlauf nach unten.
  import { untrack } from 'svelte';
  import { Avatar, Input, Button, IconButton, EmptyState } from '@designkatalog/mirage';
  import { personById } from '@designkatalog/demo-content';
  import { social } from '../lib/social.svelte.js';
  import { ui } from '../lib/ui.svelte.js';
  import { href } from '../lib/router.svelte.js';
  import { reducedMotion } from '../lib/theme.svelte.js';
  import { avatarTone, limits } from '../data.js';
  import { FOCUS } from '../lib/classes.js';

  /** @type {{ thread: import('../lib/social.svelte.js').Thread, class?: string }} */
  let { thread, class: className = '' } = $props();

  const person = $derived(personById(thread.with));
  const first = $derived(person.name.split(' ')[0]);

  // Entwurf aus "Als Nachricht senden" übernehmen
  let text = $state(ui.shareDraft);
  ui.shareDraft = '';
  /** @type {HTMLInputElement | null} */ let field = $state(null);
  /** @type {HTMLElement | undefined} */ let scroller = $state();

  $effect(() => {
    const id = thread.id;
    untrack(() => social.open(id));
  });

  $effect(() => {
    void thread.messages.length;
    void thread.typing;
    scroller?.scrollTo({ top: scroller.scrollHeight, behavior: reducedMotion ? 'instant' : 'smooth' });
  });

  function submit(event) {
    event.preventDefault();
    if (social.send(thread.id, text)) text = '';
    field?.focus();
  }
</script>

<section data-el="mirage/social-conversation" aria-label="Gespräch mit {person.name}" class={['flex min-h-0 flex-col', className]}>
  <header class="flex items-center gap-3 border-b border-black/5 px-3 py-3 sm:px-4 dark:border-white/10">
    <IconButton label="Zurück zu den Gesprächen" icon="arrow-left" shape="round" size="lg" href={href('nachrichten')} class="md:hidden" />
    <a href={href('profil', person.id)} class={['flex min-h-11 min-w-0 flex-1 items-center gap-3 rounded-xl', FOCUS]}>
      <Avatar name={person.name} tone={avatarTone[person.id]} />
      <span class="min-w-0">
        <span class="block truncate font-semibold text-gray-900 dark:text-white">{person.name}</span>
        <span class="block truncate text-xs text-gray-500 dark:text-zinc-500">@{person.handle} · {person.city}</span>
      </span>
    </a>
  </header>

  <div bind:this={scroller} class="min-h-0 flex-1 overflow-y-auto px-3 py-4 sm:px-5" aria-live="polite">
    {#if thread.messages.length}
      <p class="mb-4 text-center text-xs font-medium tracking-wider text-gray-400 uppercase dark:text-zinc-600">{thread.day}</p>
      <ol class="space-y-2">
        {#each thread.messages as message (message.id)}
          {@const mine = message.from === social.meId}
          <li class={['flex', mine ? 'justify-end' : 'justify-start']}>
            <div
              class={[
                'max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed sm:max-w-[70%]',
                mine ? 'rounded-br-md bg-zinc-800 text-white dark:bg-indigo-700/80' : 'rounded-bl-md bg-white text-gray-800 ring-1 ring-black/5 dark:bg-haiti dark:text-zinc-200 dark:ring-white/10',
              ]}
            >
              <p class="break-words">{message.text}</p>
              <p class={['mt-1 text-right text-[11px] tabular-nums', mine ? 'text-white/60' : 'text-gray-400 dark:text-zinc-500']}>{message.time}</p>
            </div>
          </li>
        {/each}
        {#if thread.typing}
          <li class="flex justify-start">
            <div class="flex items-center gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3.5 ring-1 ring-black/5 dark:bg-haiti dark:ring-white/10" role="status" aria-label="{first} schreibt">
              {#each [0, 150, 300] as delay (delay)}
                <span class="size-1.5 rounded-full bg-gray-400 motion-safe:animate-bounce dark:bg-zinc-500" style:animation-delay="{delay}ms"></span>
              {/each}
            </div>
          </li>
        {/if}
      </ol>
    {:else}
      <EmptyState icon="comment-dots" title="Noch keine Nachrichten">
        Schreib {first} die erste Nachricht. Sie erscheint sofort hier im Verlauf.
      </EmptyState>
    {/if}
  </div>

  <form class="flex items-center gap-2 border-t border-black/5 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] dark:border-white/10" onsubmit={submit}>
    <Input bind:value={text} bind:ref={field} placeholder="Nachricht an {first}" aria-label="Nachricht an {person.name}" maxlength={limits.message} enterkeyhint="send" inputClass="max-md:h-11" />
    <Button type="submit" variant="primary" shape="pill" icon="paper-plane" disabled={!text.trim()} class="shrink-0 max-md:min-h-11 max-sm:px-4">
      <span class="max-sm:sr-only">Senden</span>
    </Button>
  </form>
</section>
