<script>
  // Tafel "Probleme": Hinweise aller Dateien je Datei, Stufe als Symbol (Fehler, Warnung, Hinweis), Satz und Zeile;
  // Klick öffnet die Datei an der Zeile. Ohne Probleme ein leiser Satz.
  import { Icon, FileKind, Counter } from '@designkatalog/atelier';

  /** @type {{ probleme: { pfad: string, line: number, message: string, stufe: string }[], onopen: (pfad: string, zeile: number) => void }} */
  let { probleme, onopen } = $props();

  const STUFE = {
    fehler: { icon: 'circle-xmark', cls: 'text-at-gefahr', wort: 'Fehler' },
    warnung: { icon: 'triangle-exclamation', cls: 'text-at-warn', wort: 'Warnung' },
    hinweis: { icon: 'circle-info', cls: 'text-at-info', wort: 'Hinweis' },
  };
  const gruppen = $derived(
    probleme.reduce((acc, p) => {
      (acc.find((g) => g.pfad === p.pfad) ?? acc[acc.push({ pfad: p.pfad, liste: [] }) - 1]).liste.push(p);
      return acc;
    }, /** @type {{ pfad: string, liste: typeof probleme }[]} */ ([])),
  );
</script>

<div data-el="atelier/code-probleme" class="min-h-0 flex-1 overflow-auto bg-at-feld">
  {#each gruppen as g (g.pfad)}
    <div class="flex items-center gap-at-l6 bg-at-leiste px-at-l8 py-at-l2 text-at-status text-at-text shadow-[inset_0_-1px_0_var(--at-rand)]">
      <FileKind name={g.pfad} iconOnly />{g.pfad}<Counter value={g.liste.length} tone="leise" />
    </div>
    <ul class="m-0 list-none p-0">
      {#each g.liste as p, i (i)}
        {@const s = STUFE[p.stufe] ?? STUFE.hinweis}
        <li>
          <button type="button" class="at-fokus flex w-full cursor-pointer items-baseline gap-at-l8 border-0 bg-transparent py-at-l2 pr-at-l8 pl-[calc(1.5rem*var(--at-faktor))] text-left text-at-status text-at-text-2 hover:bg-at-hover" onclick={() => onopen(p.pfad, p.line)}>
            <Icon name={s.icon} class={s.cls} label={s.wort} />
            <span class="min-w-0 flex-1">{p.message}</span>
            <span class="flex-none font-at-zahl whitespace-nowrap text-at-text-3">Zeile {p.line}</span>
          </button>
        </li>
      {/each}
    </ul>
  {:else}
    <p class="px-at-l8 py-at-l6 text-at-status text-at-text-3"><Icon name="circle-check" class="text-at-gut" /> Keine Probleme im Projekt.</p>
  {/each}
</div>
