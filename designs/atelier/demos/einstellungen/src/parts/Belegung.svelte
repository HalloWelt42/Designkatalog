<script>
  // Speicherbelegung: ein waagrechter Balken auf --at-feld, je Art ein Teil in der Farbe der Dateiart, der Rest frei;
  // darunter die Legende mit Farbfeld, Name und Größe in Chakra Petch. Für Vorleser eine Liste mit allen Werten.
  import { gb } from '../data.js';

  /** @type {{ teile: { id: string, label: string, gb: number, farbe: string }[], gesamt: number }} */
  let { teile, gesamt } = $props();

  const belegt = $derived(teile.reduce((n, t) => n + t.gb, 0));
</script>

<div data-el="atelier/einstellungen-belegung" class="grid gap-at-l6">
  <div class="flex h-[calc(1rem*var(--at-faktor))] overflow-hidden border border-at-rand bg-at-feld" aria-hidden="true">
    {#each teile as t (t.id)}
      {#if t.gb > 0}<span class="h-full shadow-[inset_-1px_0_0_var(--at-feld)]" style:width="{(t.gb / gesamt) * 100}%" style:background={t.farbe}></span>{/if}
    {/each}
  </div>
  <ul class="m-0 flex list-none flex-wrap gap-x-at-l12 gap-y-at-l4 p-0" aria-label="Belegung, {gb(belegt)} von {gb(gesamt)}">
    {#each teile as t (t.id)}
      <li class="inline-flex items-center gap-at-l5 whitespace-nowrap">
        <span class="size-at-l8 flex-none" style:background={t.farbe} aria-hidden="true"></span>
        <span class="text-at-text-2">{t.label}</span>
        <span class="font-at-zahl text-at-zahl">{gb(t.gb)}</span>
      </li>
    {/each}
    <li class="inline-flex items-center gap-at-l5 whitespace-nowrap">
      <span class="size-at-l8 flex-none border border-at-rand bg-at-feld" aria-hidden="true"></span>
      <span class="text-at-text-2">Frei</span>
      <span class="font-at-zahl text-at-zahl">{gb(Math.round((gesamt - belegt) * 10) / 10)}</span>
    </li>
  </ul>
</div>
