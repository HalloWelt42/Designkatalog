<script>
  // dateiregie/social-conversation - Gesprächsverlauf: Nachrichten als Flächen, eigene rechts auf dem weichen Akzent,
  // fremde links auf der Zweitfläche, je mit Zeit in Chakra Petch. Nach einer eigenen Nachricht schreibt die
  // Gegenseite kurz (Leuchte mit Satz) und antwortet. Senden ist gesperrt, solange das Feld leer ist (Kurzinfo).
  // Der Verlauf rollt für sich und springt bei neuen Nachrichten ans Ende.
  import { Avatar, Input, Button, Tooltip, StatusLight, EmptyState } from '@designkatalog/dateiregie';
  import { personById, initials } from '@designkatalog/demo-content';
  import { tick } from 'svelte';
  import { net, ME, sendMessage, receiveReply, markThreadRead } from '../lib/social.svelte.js';

  /** @type {{ id: string, phone?: boolean }} */
  let { id, phone = false } = $props();

  const thread = $derived(net.threads.find((t) => t.id === id));
  const other = $derived(thread ? personById(thread.with) : null);
  const messages = $derived(net.messages[id] ?? []);
  const typing = $derived(net.typing === id);
  let text = $state('');
  const empty = $derived(!text.trim());
  /** @type {HTMLElement | null} */
  let scroller = $state(null);

  // Öffnen liest das Gespräch
  $effect(() => markThreadRead(id));

  // Antwort der Gegenseite nach kurzer Zeit; Verlassen des Gesprächs räumt auf
  $effect(() => {
    if (!typing) return;
    const timer = setTimeout(() => receiveReply(id), 1800);
    return () => clearTimeout(timer);
  });

  // ans Ende rollen, wenn Nachrichten dazukommen
  $effect(() => {
    messages.length;
    typing;
    tick().then(() => scroller && (scroller.scrollTop = scroller.scrollHeight));
  });

  function send() {
    if (empty) return;
    sendMessage(id, text);
    text = '';
  }
</script>

<section data-el="dateiregie/social-conversation" aria-label="Gespräch mit {other?.name ?? ''}" class="grid min-h-0 min-w-0 grid-rows-[minmax(0,1fr)_auto] gap-3">
  <div bind:this={scroller} tabindex="-1" class="relative grid max-h-[28rem] min-h-48 content-start gap-2 overflow-auto outline-none">
    {#if messages.length}
      {#each messages as m, i (i)}
        {@const own = m.from === ME}
        <div class={['grid max-w-[85%] gap-0.5', own ? 'justify-self-end justify-items-end' : 'justify-self-start']}>
          <p class={['rounded-dr-r2 px-3 py-2 text-dr-klein text-dr-text dr-umbruch', own ? 'bg-dr-akzent-weich' : 'bg-dr-flaeche-2']}>{m.text}</p>
          <span class="dr-zahl px-1 text-dr-marke text-dr-text-3">{own ? 'Du' : other?.name.split(' ')[0]} · {m.time}</span>
        </div>
      {/each}
    {:else}
      <EmptyState icon="envelope" tone="leise" title="Noch keine Nachricht" headingLevel={3}>Schreib {other?.name.split(' ')[0]} die erste Nachricht.</EmptyState>
    {/if}
    {#if typing}
      <p class="text-dr-marke text-dr-text-2" role="status"><StatusLight tone="info">{other?.name.split(' ')[0]} schreibt ...</StatusLight></p>
    {/if}
  </div>
  <form class="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 border-t border-dr-rand pt-3" onsubmit={(e) => { e.preventDefault(); send(); }}>
    <Avatar initials={initials(personById(ME).name)} label="Du" size="sm" />
    <Input bind:value={text} size={phone ? 'lg' : 'md'} placeholder="Nachricht ..." aria-label="Nachricht an {other?.name ?? ''}" maxlength="500" />
    <Tooltip text={empty ? 'Erst Text eingeben, dann senden.' : 'Nachricht senden'} reason={empty} align="end">
      {#snippet children(attrs)}
        <Button type="submit" variant="primary" size={phone ? 'lg' : 'md'} icon="paper-plane" disabled={empty} aria-label="Nachricht senden" {...attrs}>
          <span class={phone ? 'dr-nur-vorleser' : ''}>Senden</span>
        </Button>
      {/snippet}
    </Tooltip>
  </form>
</section>
