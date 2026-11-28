<script>
  // dateiregie/app-shell - Schale (Vorgabe B1) als zusammengesetzter Abschnitt: Kopf über der ganzen Breite
  // (Snippet header, etwa Navbar), darunter links die Seitenleiste 16,5rem (Snippet sidebar, etwa Sidebar) und rechts
  // die Arbeitsfläche als Spalte mit 12 px Lücke und Innenrand 12/16 px, die als einzige rollt; die Statuszeile
  // (Snippet status, etwa StatusBar) steht als letztes Glied unten. Die Schale selbst rollt nie, sie füllt die Höhe
  // ihres Rahmens (h-full; die Höhe setzt der Aufrufer). Glieder der Arbeitsfläche nehmen ihre eigene Höhe (auch Tafeln
  // mit h-full); wachsen soll nur, was flex-1 trägt, etwa die Liste.
  // Unter 60rem eigener Breite oder ab 135 % Schrift liegt die Seitenleiste als Band oben (1.15): sidebar bekommt
  // dann band = true und gibt es an Sidebar weiter (layout="band"). layout column oder band setzt die Anordnung fest.
  /**
   * @type {{ layout?: 'auto' | 'column' | 'band', label?: string, class?: string,
   *   header?: import('svelte').Snippet, sidebar?: import('svelte').Snippet<[boolean]>, status?: import('svelte').Snippet,
   *   children: import('svelte').Snippet }}
   */
  let { layout = 'auto', label = 'Arbeitsfläche', class: className = '', header, sidebar, status, children } = $props();

  // Grenzen der Vorlage (1.15): 960 px Breite bei 100 % Schrift, große Schrift ab 135 %
  const BAND_UNTER_REM = 60;
  const GROSS_AB = 1.35;

  let narrow = $state(false);
  const band = $derived(layout === 'band' || (layout === 'auto' && narrow));

  /** @param {HTMLElement} node */
  function measure(node) {
    const observer = new ResizeObserver(([entry]) => {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      narrow = entry.contentRect.width < BAND_UNTER_REM * rem || rem >= 16 * GROSS_AB;
    });
    observer.observe(node);
    return { destroy: () => observer.disconnect() };
  }
</script>

<div
  data-el="dateiregie/app-shell"
  use:measure
  data-band={band ? '' : undefined}
  class={['grid h-full min-h-0 min-w-0 grid-rows-[auto_minmax(0,1fr)] overflow-hidden bg-dr-hg text-dr-text', className]}
>
  {#if header}<div class="min-w-0">{@render header()}</div>{:else}<div></div>{/if}
  <div class={['grid min-h-0 min-w-0', band ? 'grid-rows-[fit-content(22%)_minmax(0,1fr)]' : sidebar ? 'grid-cols-[16.5rem_minmax(0,1fr)]' : 'grid-cols-1']}>
    {#if sidebar}<div class="grid min-h-0 min-w-0">{@render sidebar(band)}</div>{/if}
    <section aria-label={label} class={['relative flex min-h-0 min-w-0 flex-col gap-3 overflow-auto [&>*]:h-auto!', band ? 'px-3 py-2' : 'px-4 py-3']}>
      {@render children()}
      {#if status}<div class="mt-auto min-w-0">{@render status()}</div>{/if}
    </section>
  </div>
</div>
