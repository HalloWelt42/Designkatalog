<script>
  // Bereich "Suche" des Code-Editors: Suchtext, Ersatz, Groß und klein, ganzes Wort, Umfang Projekt oder aktuelle
  // Datei; Treffer je Datei mit Zeile und Vorschau (Fundstelle auf der Wahlfläche). Klick springt an die Stelle,
  // Ersetzen wirkt auf einen Treffer, Alle ersetzen fragt vorher mit der Liste der Dateien.
  import { SearchInput, TextInput, ToggleButton, Segmented, Button, IconButton, FileKind, Counter } from '@designkatalog/atelier';

  /**
   * @typedef {{ pfad: string, zeile: number, spalte: number, start: number, ende: number, vorschau: string, von: number, bis: number }} Treffer
   * @type {{ abfrage: string, ersatz: string, gross: boolean, wort: boolean, umfang: string, treffer: Treffer[],
   *   aktiverTreffer?: number, feld?: HTMLInputElement, onopen: (t: Treffer, i: number) => void, onreplace: (t: Treffer) => void,
   *   onreplaceall: () => void }}
   */
  let {
    abfrage = $bindable(''),
    ersatz = $bindable(''),
    gross = $bindable(false),
    wort = $bindable(false),
    umfang = $bindable('projekt'),
    treffer,
    aktiverTreffer = -1,
    feld = $bindable(),
    onopen,
    onreplace,
    onreplaceall,
  } = $props();

  const gruppen = $derived(
    treffer.reduce((acc, t, i) => {
      (acc.find((g) => g.pfad === t.pfad) ?? acc[acc.push({ pfad: t.pfad, liste: [] }) - 1]).liste.push({ t, i });
      return acc;
    }, /** @type {{ pfad: string, liste: { t: Treffer, i: number }[] }[]} */ ([])),
  );

  /** Vorschau kürzen: höchstens 18 Zeichen vor der Fundstelle */
  const vorne = (t) => {
    const s = t.vorschau.slice(0, t.von).trimStart();
    return s.length > 18 ? `…${s.slice(-18)}` : s;
  };

  /** @param {KeyboardEvent} e */
  function taste(e) {
    if (e.key === 'Enter' && treffer.length) {
      e.preventDefault();
      const n = (aktiverTreffer + (e.shiftKey ? -1 : 1) + treffer.length) % treffer.length;
      onopen(treffer[n], n);
    }
  }
</script>

<div data-el="atelier/code-suche" class="flex min-h-0 flex-1 flex-col gap-at-l4">
  <SearchInput bind:value={abfrage} bind:ref={feld} label="Suchen" placeholder="Suchen" shortcut="⌘F" count={abfrage ? treffer.length : undefined} onkeydown={taste} />
  <TextInput bind:value={ersatz} size="sm" label="Ersetzen durch" placeholder="Ersetzen durch" />
  <span class="flex flex-wrap items-center gap-at-l4">
    <ToggleButton bind:pressed={gross} title="Groß- und Kleinschreibung beachten">Aa</ToggleButton>
    <ToggleButton bind:pressed={wort} title="Nur ganze Wörter">Wort</ToggleButton>
    <Segmented label="Umfang" bind:value={umfang} options={[{ value: 'projekt', label: 'Projekt' }, { value: 'datei', label: 'Datei' }]} />
  </span>
  <span class="flex flex-wrap items-center justify-between gap-at-l6 text-at-status text-at-text-2">
    <span>
      {#if !abfrage}Suchtext eingeben{:else if treffer.length}<Counter value={treffer.length} tone="stark" /> Treffer in <Counter value={gruppen.length} tone="stark" /> {gruppen.length === 1 ? 'Datei' : 'Dateien'}{:else}Keine Treffer{/if}
    </span>
    <Button size="sm" icon="repeat" disabled={!treffer.length} reason={abfrage ? 'Keine Treffer zum Ersetzen' : 'Erst einen Suchtext eingeben'} onclick={onreplaceall}>Alle ersetzen</Button>
  </span>
  <ul class="m-0 min-h-0 flex-1 list-none overflow-y-auto border border-at-rand bg-at-feld p-0" aria-label="Treffer">
    {#each gruppen as g (g.pfad)}
      <li>
        <div class="flex items-center gap-at-l6 bg-at-leiste px-at-l6 py-at-l2 text-at-status shadow-[inset_0_-1px_0_var(--at-rand)]">
          <FileKind name={g.pfad} iconOnly /><span class="min-w-0 truncate text-at-text">{g.pfad}</span><Counter value={g.liste.length} tone="leise" class="ml-auto" />
        </div>
        <ul class="m-0 list-none p-0">
          {#each g.liste as { t, i } (i)}
            <li class={['group flex items-center', i === aktiverTreffer ? 'bg-at-wahl' : 'hover:bg-at-hover']}>
              <button
                type="button"
                class="at-fokus flex min-w-0 flex-1 cursor-pointer items-baseline gap-at-l6 border-0 bg-transparent py-at-l2 pr-at-l4 pl-at-l12 text-left text-at-status text-at-text-2"
                onclick={() => onopen(t, i)}
                title="{t.pfad}, Zeile {t.zeile}, Spalte {t.spalte}"
              >
                <span class="w-[3ch] flex-none text-right font-at-zahl text-at-text-3">{t.zeile}</span>
                <span class="min-w-0 truncate font-at-code">{vorne(t)}<b class="bg-at-wahl font-semibold text-at-text">{t.vorschau.slice(t.von, t.bis)}</b>{t.vorschau.slice(t.bis)}</span>
              </button>
              <IconButton size="xs" label="Diesen Treffer ersetzen" icon="right-left" class="invisible flex-none group-hover:visible group-focus-within:visible" onclick={() => onreplace(t)} />
            </li>
          {/each}
        </ul>
      </li>
    {/each}
  </ul>
</div>
