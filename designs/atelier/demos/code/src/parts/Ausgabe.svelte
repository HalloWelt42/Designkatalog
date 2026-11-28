<script>
  // Tafel "Ausgabe": Zeilen eines Laufs (Bauen) in Schrift für Code, Zeit vorn in Chakra Petch leise, Ton je Zeile
  // (normal, gut, warn, gefahr). Die Liste rollt in sich und folgt dem Ende, solange man unten steht.
  import { tick } from 'svelte';
  import { Icon } from '@designkatalog/atelier';

  /** @type {{ zeilen: { zeit: string, text: string, ton?: 'normal' | 'gut' | 'warn' | 'gefahr' }[], laeuft: boolean }} */
  let { zeilen, laeuft } = $props();

  const TON = { normal: 'text-at-ed-text', gut: 'text-at-gut', warn: 'text-at-warn', gefahr: 'text-at-gefahr' };
  /** @type {HTMLElement} */
  let liste;
  $effect(() => {
    zeilen.length;
    const unten = liste.scrollHeight - liste.scrollTop - liste.clientHeight < 24;
    if (unten) tick().then(() => (liste.scrollTop = liste.scrollHeight));
  });
</script>

<!-- Rollbereich mit Tastatur erreichbar -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div bind:this={liste} data-el="atelier/code-ausgabe" role="log" aria-label="Ausgabe" tabindex="0" class="at-fokus min-h-0 flex-1 overflow-auto bg-at-ed-grund px-at-l8 py-at-l4 font-at-code text-at-einheit leading-[1.6]">
  {#each zeilen as z, i (i)}
    <div class="flex gap-at-l8 whitespace-pre"><span class="flex-none font-at-zahl text-at-ed-nr">{z.zeit}</span><span class={TON[z.ton ?? 'normal']}>{z.text}</span></div>
  {:else}
    <p class="font-at text-at-status text-at-text-3">Noch keine Ausgabe. Ausführen mit F5 baut das Projekt.</p>
  {/each}
  {#if laeuft}<div class="flex items-center gap-at-l6 text-at-flieder"><Icon name="spinner" spin />läuft</div>{/if}
</div>
