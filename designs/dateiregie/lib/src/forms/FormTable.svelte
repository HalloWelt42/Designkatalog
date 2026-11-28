<script>
  // dateiregie/form-table - Formtabelle (Vorgabe C1): Bezeichnung links in fester Spalte (108 px), Feld rechts,
  // alle Felder gleich breit, Lücke 8 px 12 px. Schmal (unter 20rem eigener Breite) einspaltig, Bezeichnung über dem
  // Feld. Rechnet aus der eigenen Breite (Containerabfrage), nicht aus dem Fenster. Zeilen sind dateiregie/form-row;
  // ein Teil über beide Spalten (Hinweis, Fehler) kommt in eine Zeile mit full.
  /** @type {{ label?: string, class?: string, children: import('svelte').Snippet, [key: string]: any }} */
  let { label, class: className = '', children, ...rest } = $props();
</script>

<div data-el="dateiregie/form-table" class={['@container min-w-0', className]}>
  <div
    role={label ? 'group' : undefined}
    aria-label={label}
    class="grid grid-cols-1 gap-x-3 gap-y-3 @xs:grid-cols-[var(--dr-bez-b)_minmax(0,1fr)] @xs:gap-y-2"
    {...rest}
  >
    {@render children()}
  </div>
</div>
