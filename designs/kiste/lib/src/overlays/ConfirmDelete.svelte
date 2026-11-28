<script>
  // kiste/confirm-delete - Löschrückfrage mit Folgenvorschau (h42, r13): am Rechner ein schmales Fenster (460), am
  // Telefon ein Halbblatt (form auto). Oben die Frage mit der Folge in Worten (question), darunter die Wahl, was mit
  // dem Inhalt geschieht (Snippet choices, Wahlkarten aus forms), dann die Folgenvorschau: jedes betroffene Objekt mit
  // Symbol, Name, Ort (Pfad, vorn gekürzt) und Code-Stempel, gezählt ("Betroffen: 3"). consequence nennt den Satz zur
  // aktuellen Wahl ("Gelöscht werden der Spülenschrank und 2 Einträge."), final den Hinweis auf Endgültigkeit.
  // Erst Drücken und Halten löst aus (HoldButton, Ring füllt sich, duration ms, Vorschlag 1200); Abbrechen steht
  // daneben (Rechner, rechtsbündig) oder darunter (Telefon, volle Breite). reason sperrt das Löschen mit Grund.
  import Dialog from './Dialog.svelte';
  import Icon from '../foundations/Icon.svelte';
  import Button from '../actions/Button.svelte';
  import HoldButton from '../actions/HoldButton.svelte';
  import CodeStamp from '../display/CodeStamp.svelte';
  import { EYEBROW } from '../foundations/classes.js';
  import { TRUNCATE, TRUNCATE_START } from '../helpers/classes.js';

  /**
   * @type {{
   *   open?: boolean, title: string, question: string, affected?: { id: string, name: string, path?: string, code?: string, icon?: string }[],
   *   consequence?: string, final?: string, holdLabel?: string, holdingLabel?: string, duration?: number, reason?: string,
   *   form?: 'auto' | 'fenster' | 'blatt', preview?: boolean, onconfirm?: () => void, oncancel?: () => void, class?: string,
   *   choices?: import('svelte').Snippet
   * }}
   */
  let {
    open = $bindable(false),
    title,
    question,
    affected = [],
    consequence,
    final = 'Gelöschtes lässt sich nicht wiederherstellen.',
    holdLabel = 'Halten zum Löschen',
    holdingLabel = 'Weiter halten',
    duration = 1200,
    reason,
    form = 'auto',
    preview = false,
    onconfirm,
    oncancel,
    class: className = '',
    choices,
  } = $props();

  function cancel() {
    open = false;
    oncancel?.();
  }
  function confirm() {
    open = false;
    onconfirm?.();
  }
</script>

<Dialog bind:open {title} {form} size="schmal" role="alertdialog" {preview} initial="[data-abbrechen]" onclose={oncancel} class={className}>
  <div data-el="kiste/confirm-delete" class="grid gap-4">
    <p>{question}</p>
    {#if choices}<div class="grid gap-2">{@render choices()}</div>{/if}
    {#if affected.length}
      <section class="grid gap-2" aria-label="Betroffen">
        <p class={[EYEBROW, 'flex items-center justify-between gap-2']}>
          <span>Betroffen</span><span class="ki-zahl">{affected.length}</span>
        </p>
        <ul class="grid rounded-ki-2 border border-ki-papier-linie bg-ki-papier-weich">
          {#each affected as item (item.id)}
            <li class="grid grid-cols-[1.5rem_minmax(0,1fr)_auto] items-center gap-3 border-b border-ki-papier-linie px-3 py-2 last:border-b-0">
              <Icon name={item.icon ?? 'box'} fixed class="text-ki-tinte-leise" />
              <span class="grid min-w-0">
                <span class={[TRUNCATE, 'font-medium']}>{item.name}</span>
                {#if item.path}<small class={[TRUNCATE_START, 'text-ki-klein text-ki-tinte-leise']} title={item.path}>{item.path}</small>{/if}
              </span>
              {#if item.code}<CodeStamp code={item.code} />{:else}<span></span>{/if}
            </li>
          {/each}
        </ul>
      </section>
    {/if}
    {#if consequence || final}
      <p class="flex items-start gap-2 text-ki-klein text-ki-gefahr" role="status">
        <Icon name="triangle-exclamation" class="mt-0.5" />
        <span>{#if consequence}<b class="font-semibold">{consequence}</b>{' '}{/if}{final}</span>
      </p>
    {/if}
  </div>
  {#snippet footer({ form: shape })}
    {#if shape === 'blatt'}
      <HoldButton label={holdLabel} {holdingLabel} {duration} block disabled={!!reason} {reason} onconfirm={confirm} />
      <Button variant="quiet" block data-abbrechen onclick={cancel}>Abbrechen</Button>
    {:else}
      <Button variant="quiet" data-abbrechen onclick={cancel}>Abbrechen</Button>
      <HoldButton label={holdLabel} {holdingLabel} {duration} disabled={!!reason} {reason} onconfirm={confirm} />
    {/if}
  {/snippet}
</Dialog>
