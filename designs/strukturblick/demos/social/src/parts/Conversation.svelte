<script>
  // strukturblick/social-conversation - Gesprächsverlauf: Nachrichten als kantige Blasen (eigene rechts im weichen
  // Akzent, fremde links erhaben), Zeit in Mono, Hinweis "schreibt" während die Antwort entsteht, unten das Feld
  // mit Senden. Der Verlauf rollt in seinem Feld und steht nach jeder Nachricht am Ende.
  import { tick } from 'svelte';
  import { Input, IconButton, Spinner } from '@designkatalog/strukturblick';
  import { personById } from '@designkatalog/demo-content';
  import { net, ME, send } from '../lib/social.svelte.js';
  import { viewport } from '../lib/viewport.svelte.js';

  /** @type {{ id: string }} */
  let { id } = $props();
  const thread = $derived(net.threads.find((t) => t.id === id));
  const other = $derived(thread ? personById(thread.with) : null);
  const list = $derived(net.messages[id] ?? []);
  let text = $state('');
  /** @type {HTMLElement | undefined} */
  let feld = $state();
  /** @type {(() => void)[]} */
  const pending = [];

  $effect(() => () => pending.forEach((stop) => stop()));

  $effect(() => {
    list.length;
    net.typing;
    tick().then(() => feld && (feld.scrollTop = feld.scrollHeight));
  });

  function submit(event) {
    event.preventDefault();
    if (!text.trim()) return;
    pending.push(send(id, text.trim()));
    text = '';
  }
</script>

<section data-el="strukturblick/social-conversation" class="flex min-h-0 flex-1 flex-col" aria-label="Gespräch mit {other?.name}">
  <div bind:this={feld} class="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-3" role="log" aria-live="polite">
    {#each list as m, i (i)}
      {@const mine = m.from === ME}
      <div class={['flex max-w-[min(32rem,85%)] flex-col gap-0.5', mine ? 'self-end items-end' : 'self-start']}>
        <p class={['m-0 px-3 py-2 leading-[1.45] [overflow-wrap:anywhere]', mine ? 'bg-sb-akzent-weich sb-lichtkante' : 'bg-sb-panel-2 sb-erhaben-flach']}>{m.text}</p>
        <span class="font-sb-mono text-sb-marke text-sb-text-3">{m.time}</span>
      </div>
    {/each}
    {#if net.typing === id}
      <p class="m-0 flex items-center gap-2 self-start text-sb-klein text-sb-text-3"><Spinner label="schreibt" /> {other?.name} schreibt</p>
    {/if}
  </div>
  <form class="flex items-center gap-2 p-3 sb-linie-oben" onsubmit={submit}>
    <Input bind:value={text} label="Nachricht an {other?.name}" placeholder="Nachricht schreiben" size={viewport.wide ? 'md' : 'lg'} class="min-w-0 flex-1" />
    <IconButton type="submit" icon="paper-plane" label="Senden" variant="primary" size={viewport.wide ? 'md' : 'lg'} disabled={!text.trim()} />
  </form>
</section>
