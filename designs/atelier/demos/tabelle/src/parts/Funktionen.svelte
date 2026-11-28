<script>
  // Tafel "Funktionen": die Funktionen des Rechenwerks mit Schreibweise und einem Satz, je Zeile "Einfügen" in die
  // aktive Zelle (Bereich: gewählte Spanne oder die Zahlen darüber bzw. links daneben).
  import { Button } from '@designkatalog/atelier';
  import { FUNKTIONSLISTE } from '../lib/formel.js';

  /** @type {{ ziel: string, oninsert: (name: string) => void }} */
  let { ziel, oninsert } = $props();
</script>

<ul data-el="atelier/tabelle-funktionen" class="m-0 flex list-none flex-col p-0" aria-label="Funktionen">
  {#each FUNKTIONSLISTE as f (f.name)}
    <li class="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-at-l8 gap-y-at-l1 border-b border-at-rand py-at-l5 last:border-b-0">
      <span class="font-at-zahl text-at-zahl whitespace-nowrap text-at-text">{f.muster}</span>
      <Button size="sm" onclick={() => oninsert(f.name)} title="{f.name} in {ziel} einfügen">Einfügen</Button>
      <span class="col-span-2 text-at-status text-at-text-2">{f.text}</span>
    </li>
  {/each}
</ul>
