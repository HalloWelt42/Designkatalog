<script>
  // dateiregie/template-card - Vorlagenkarte (Vorgabe F2): 1 px Rand, Ecke 4 px, Innenrand 8 px 12 px, Tafelfläche.
  // Kopf: Titel fett und Schildchen der Art ("Auswahl" als Modell-Ton, "Namen" als Von-Hand-Ton). Darunter die
  // Eingaben als Liste, die Anweisung (Umbrüche bleiben), die Zeit in Chakra Petch und im Raster drei die kleinen
  // Standardknöpfe Einsetzen, Bearbeiten, Löschen (Festlegung 7.6). Einsetzen ist nur im passenden Schritt frei;
  // der Sperrgrund (insertReason) erscheint als Kurzinfo bei Fokus und Hover. Fuß unten, Karten gleich hoch.
  import StateBadge from './StateBadge.svelte';
  import Button from '../actions/Button.svelte';
  import Tooltip from '../overlays/Tooltip.svelte';
  import List from '../content/List.svelte';
  import { RASTER } from '../layout/classes.js';

  /**
   * @type {{ title: string, art?: 'auswahl' | 'namen', eingaben?: string[], anweisung?: string, zeit?: string,
   *   insertReason?: string, oninsert?: () => void, onedit?: () => void, ondelete?: () => void, class?: string }}
   */
  let { title, art = 'auswahl', eingaben = [], anweisung, zeit, insertReason, oninsert, onedit, ondelete, class: className = '' } = $props();

  const arten = { auswahl: { state: 'modell', label: 'Auswahl' }, namen: { state: 'hand', label: 'Namen' } };
  const a = $derived(arten[art]);
</script>

<article data-el="dateiregie/template-card" class={['flex h-full min-w-0 flex-col gap-2 rounded-dr-r2 border border-dr-rand bg-dr-flaeche px-3 py-2', className]}>
  <header class="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
    <h3 class="text-dr-gross font-bold text-dr-text dr-umbruch">{title}</h3>
    <StateBadge state={/** @type {any} */ (a.state)} label={a.label} />
  </header>
  {#if eingaben.length}<List items={eingaben} />{/if}
  {#if anweisung}<p class="dr-klein whitespace-pre-line">Anweisung: {anweisung}</p>{/if}
  {#if zeit}<p class="dr-klein dr-zahl">{zeit}</p>{/if}
  <div class={[RASTER[3], 'mt-auto pt-1']}>
    {#if insertReason}
      <Tooltip text={insertReason} reason class="w-full">
        {#snippet children(attrs)}<Button size="sm" disabled block {...attrs}>Einsetzen</Button>{/snippet}
      </Tooltip>
    {:else}
      <Button size="sm" block onclick={oninsert}>Einsetzen</Button>
    {/if}
    <Button size="sm" block onclick={onedit}>Bearbeiten</Button>
    <Button size="sm" block onclick={ondelete}>Löschen</Button>
  </div>
</article>
