<script>
  // kiste/load-more - Fuß einer langen Liste (.h-mehr-fuss B21, .r-mehr-fuss C29): wie viele gezeigt sind ("25 von 64",
  // Tabellenziffern, leise klein) und darunter (Telefon) oder daneben (Rechner, ab 30rem Containerbreite) der Knopf
  // "Weitere 25 laden". loading zeigt den Lader im Knopf, sind alle gezeigt, steht nur der Satz "Alle 64 gezeigt".
  import Button from '../actions/Button.svelte';

  /** @type {{ shown: number, total: number, step?: number, loading?: boolean, onmore?: () => void, class?: string }} */
  let { shown, total, step = 25, loading = false, onmore, class: className = '' } = $props();

  const rest = $derived(Math.max(0, total - shown));
  const next = $derived(Math.min(step, rest));
  const fmt = (n) => n.toLocaleString('de-DE');
</script>

<div data-el="kiste/load-more" class={['@container', className]}>
  <div class="flex flex-col items-center justify-center gap-2 py-2 text-ki-klein text-ki-tinte-leise @[30rem]:flex-row @[30rem]:gap-3" aria-live="polite">
    {#if rest === 0}
      <span class="ki-zahl whitespace-nowrap">Alle {fmt(total)} gezeigt</span>
    {:else}
      <span class="ki-zahl whitespace-nowrap">{fmt(shown)} von {fmt(total)}</span>
      <Button {loading} loadingLabel="lädt weitere" onclick={onmore}>Weitere {fmt(next)} laden</Button>
    {/if}
  </div>
</div>
