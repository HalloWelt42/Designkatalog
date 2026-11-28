<script>
  // kiste/social-conversation - Gesprächsverlauf: Kopf mit der Gegenseite (Avatar, Name, Kennung, Weg zum Profil),
  // Nachrichten als Blasen (eigene rechts auf Messingfläche, fremde links auf Papier weich mit Rand), Zeit in Mono,
  // "schreibt gerade" mit Leuchte und unten das Feld mit Senden. Nach dem Senden antwortet die Gegenseite nach kurzer
  // Zeit; die Meldung "Gesendet" nimmt die Nachricht zurück. Ohne Text ist Senden gesperrt und nennt den Grund.
  import { Panel, MediaObject, Avatar, Button, Field, Input, StatusLight, EmptyState } from '@designkatalog/kiste';
  import { personById } from '@designkatalog/demo-content';
  import { tick } from 'svelte';
  import { href } from '../lib/router.svelte.js';
  import { ME, net, sendMessage, receiveReply, markThreadRead } from '../lib/social.svelte.js';

  /** @type {{ id: string }} */
  let { id } = $props();

  /** Wartezeit bis zur Antwort der Gegenseite in ms */
  const REPLY_MS = 2600;

  const thread = $derived(net.threads.find((t) => t.id === id));
  const who = $derived(thread ? personById(thread.with) : null);
  const list = $derived(net.messages[id] ?? []);
  let draft = $state('');
  /** @type {HTMLElement | undefined} */
  let log = $state();

  $effect(() => markThreadRead(id));

  // Antwort der Gegenseite, solange das Gespräch offen ist
  $effect(() => {
    if (net.typing !== id) return;
    const timer = setTimeout(() => receiveReply(id), REPLY_MS);
    return () => clearTimeout(timer);
  });

  // neue Nachricht in den Blick
  $effect(() => {
    void list.length;
    tick().then(() => log?.lastElementChild?.scrollIntoView({ block: 'nearest' }));
  });

  function send(event) {
    event.preventDefault();
    if (!draft.trim()) return;
    sendMessage(id, draft);
    draft = '';
  }
</script>

{#if thread && who}
  <!-- eigene Wurzel: die Fläche trägt h-full und füllte sonst das ganze Rollfeld der Hülle -->
  <div data-el="kiste/social-conversation" class="min-w-0">
  <Panel as="section">
    <div class="grid min-w-0 gap-4">
      <!-- schmal (große Schrift) zeigt Profil nur das Symbol, damit der Name Platz behält -->
      <div class="@container min-w-0">
        <MediaObject title={who.name} sub="@{who.handle} · {who.role}, {who.city}" wrap>
          {#snippet media()}<Avatar name={who.name} size="lg" status={thread.with === 'p1' ? 'verbunden' : undefined} />{/snippet}
          {#snippet aside()}<Button size="sm" icon="user" href={href('profil', who.id)} aria-label="Profil von {who.name}"><span class="@max-[20rem]:hidden">Profil</span></Button>{/snippet}
        </MediaObject>
      </div>

      <ol bind:this={log} class="grid gap-3 border-y border-dashed border-ki-papier-linie py-4" aria-label="Nachrichten mit {who.name}" aria-live="polite">
        {#each list as message (message.id)}
          {@const own = message.from === ME}
          <li class={['grid max-w-[85%] gap-1', own ? 'justify-self-end justify-items-end' : 'justify-self-start']}>
            <p class={['ki-umbruch rounded-ki-2 px-3 py-2', own ? 'bg-ki-messing-flaeche text-ki-tinte' : 'border border-ki-papier-linie bg-ki-papier']}>{message.text}</p>
            <time class="font-ki-code text-ki-winzig whitespace-nowrap text-ki-tinte-leise">{own ? 'Du' : who.name.split(' ')[0]} · {message.time}</time>
          </li>
        {:else}
          <li class="text-ki-klein text-ki-tinte-leise">Noch keine Nachricht. Schreib die erste.</li>
        {/each}
        {#if net.typing === id}
          <li class="justify-self-start text-ki-klein text-ki-tinte-leise">
            <StatusLight state="last">{who.name.split(' ')[0]} schreibt gerade</StatusLight>
          </li>
        {/if}
      </ol>

      <form class="grid gap-2" onsubmit={send}>
        <Field label="Nachricht an {who.name.split(' ')[0]}">
          <Input bind:value={draft} placeholder="Nachricht schreiben" autocomplete="off" />
        </Field>
        <div class="flex flex-wrap items-center justify-end gap-2">
          <Button type="submit" variant="primary" icon="paper-plane" disabled={!draft.trim()} reason="Erst eine Nachricht schreiben">Senden</Button>
        </div>
      </form>
    </div>
  </Panel>
  </div>
{:else}
  <EmptyState icon="comments" title="Kein Gespräch gewählt" text="Wähle links eine Unterhaltung." />
{/if}
