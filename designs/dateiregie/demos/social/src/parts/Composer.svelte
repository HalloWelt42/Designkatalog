<script>
  // dateiregie/social-composer - Neuer Beitrag: Textbereich mit Zeichenzähler und Veröffentlichen. Ohne Text ist
  // Veröffentlichen gesperrt, der Grund steht als Satz daneben. Beim Veröffentlichen läuft der Fortschritt kurz im
  // Balken (auch in der Statuszeile), Abbrechen behält den Entwurf. Danach steht der Beitrag oben im Verlauf.
  import { Panel, Textarea, Button, Counter, Progress } from '@designkatalog/dateiregie';
  import { net, MAX_LENGTH, startPublishing, finishPublishing, cancelPublishing } from '../lib/social.svelte.js';

  /** @type {{ phone?: boolean, framed?: boolean }} */
  let { phone = false, framed = true } = $props();

  const length = $derived(net.draft.length);
  const empty = $derived(!net.draft.trim());
  const busy = $derived(net.publishing !== null);

  // Fortschritt der Veröffentlichung: in Schritten bis 100, dann steht der Beitrag im Verlauf
  $effect(() => {
    if (!busy) return;
    const timer = setInterval(() => {
      if (net.publishing === null) return;
      if (net.publishing >= 100) finishPublishing();
      else net.publishing = Math.min(100, net.publishing + 20);
    }, 220);
    return () => clearInterval(timer);
  });
</script>

{#snippet body()}
  <Textarea
    id="neuer-beitrag"
    bind:value={net.draft}
    rows={3}
    maxlength={MAX_LENGTH}
    disabled={busy}
    placeholder="Was gibt es Neues? Schlagwörter mit #"
    aria-label="Text des Beitrags"
  />
  <div class="flex flex-wrap items-center gap-x-3 gap-y-2">
    <span class="text-dr-marke text-dr-text-2"><Counter value={length} tone={length > MAX_LENGTH - 20 ? 'akzent' : 'leise'} /> von {MAX_LENGTH} Zeichen</span>
    {#if busy}
      <Progress value={net.publishing} label="Beitrag wird veröffentlicht" class="min-w-24 flex-1" />
      <Button variant="danger" size={phone ? 'lg' : 'md'} icon="xmark" onclick={cancelPublishing}>Abbrechen</Button>
    {:else}
      {#if empty}<span class="dr-klein flex-1">Erst schreiben, dann veröffentlichen.</span>{:else}<span class="flex-1"></span>{/if}
      <Button variant="primary" size={phone ? 'lg' : 'md'} icon="paper-plane" disabled={empty} onclick={startPublishing}>Veröffentlichen</Button>
    {/if}
  </div>
{/snippet}

<div data-el="dateiregie/social-composer" class="min-w-0">
  {#if framed}
    <Panel title="Neuer Beitrag" icon="pen">{@render body()}</Panel>
  {:else}
    <div class="grid gap-3">{@render body()}</div>
  {/if}
</div>
