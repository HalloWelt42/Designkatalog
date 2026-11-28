<script>
  // Nachrichten (?seite=nachrichten&id=t1): breit Gesprächsliste und Gespräch nebeneinander (Containerbreite ab
  // 44rem, ohne Wahl ist das oberste offen), schmal erst die Liste, nach der Wahl das Gespräch mit "Alle Gespräche" zurück.
  import { TitleRow, ListPanel, Button, EmptyState, Counter } from '@designkatalog/dateiregie';
  import { personById } from '@designkatalog/demo-content';
  import ThreadList from '../parts/ThreadList.svelte';
  import Conversation from '../parts/Conversation.svelte';
  import { href } from '../lib/router.svelte.js';
  import { net, unreadMessages } from '../lib/social.svelte.js';

  /** @type {{ id: string, phone?: boolean }} */
  let { id, phone = false } = $props();

  let width = $state(0);
  const rem = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const split = $derived(width === 0 ? !phone : width >= 44 * rem());
  // nebeneinander ist ohne Wahl das oberste Gespräch offen, damit die Fläche nie leer steht
  const shownId = $derived(id || (split ? (net.threads[0]?.id ?? '') : ''));
  const thread = $derived(net.threads.find((t) => t.id === shownId));
  const other = $derived(thread ? personById(thread.with) : null);
</script>

<div bind:clientWidth={width} class="grid min-w-0 content-start gap-3">
  <TitleRow title="Nachrichten" text="Gespräche zu zweit, nur ihr beide lest mit.">
    <span class="text-dr-marke text-dr-text-2"><Counter value={unreadMessages()} tone="stark" /> ungelesen</span>
  </TitleRow>

  {#if split || !thread}
    <div class={['grid min-w-0 items-start gap-3', split && 'grid-cols-[18rem_minmax(0,1fr)]']}>
      <ListPanel title="Gespräche" label="Gespräche">
        <div class="p-2"><ThreadList current={shownId} /></div>
      </ListPanel>
      {#if split}
        {#if thread && other}
          <ListPanel title="Gespräch mit {other.name}">
            {#snippet tools()}<Button size="sm" icon="user" href={href('profil', other.id)}>Profil</Button>{/snippet}
            <div class="p-3">{#key shownId}<Conversation id={shownId} {phone} />{/key}</div>
          </ListPanel>
        {:else}
          <ListPanel title="Gespräch">
            <EmptyState icon="envelope" tone="leise" title="Kein Gespräch gewählt" headingLevel={2}>Wähle links ein Gespräch, um zu lesen und zu antworten.</EmptyState>
          </ListPanel>
        {/if}
      {/if}
    </div>
  {:else if other}
    <div class="flex">
      <Button size={phone ? 'lg' : 'md'} icon="arrow-left" href={href('nachrichten')}>Alle Gespräche</Button>
    </div>
    <ListPanel title="Gespräch mit {other.name}">
      {#snippet tools()}<Button size={phone ? 'lg' : 'sm'} icon="user" href={href('profil', other.id)}>Profil</Button>{/snippet}
      <div class="p-3">{#key shownId}<Conversation id={shownId} {phone} />{/key}</div>
    </ListPanel>
  {/if}
</div>
