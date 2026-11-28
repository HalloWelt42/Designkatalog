<script>
  // kiste/toast-stack - Stapel der Meldungen (3.1, 3.2): am Telefon unter dem Kopf über dem Rollfeld (Ebene 5), am
  // Rechner unten rechts 380 breit (Ebene 30), am Tablet unten mittig 24rem. placement auto wählt nach der Größenleiter
  // des Fensters; inline zeigt den Stapel an Ort und Stelle (Muster, Seitenteile). Neueste Meldung oben, Lücke 8.
  // aria-live polite; die Meldungen selbst tragen role status oder alert.
  /** @type {{ placement?: 'auto' | 'oben' | 'unten-rechts' | 'unten-mitte' | 'inline', class?: string, children: import('svelte').Snippet }} */
  let { placement = 'auto', class: className = '', children } = $props();

  const places = {
    auto: 'pointer-events-none fixed z-30 grid gap-2 max-[599px]:inset-x-4 max-[599px]:top-[calc(3.25rem+env(safe-area-inset-top,0px)+0.5rem)] min-[600px]:max-[1023px]:bottom-6 min-[600px]:max-[1023px]:left-1/2 min-[600px]:max-[1023px]:w-[min(24rem,calc(100%-2rem))] min-[600px]:max-[1023px]:-translate-x-1/2 min-[1024px]:right-6 min-[1024px]:bottom-6 min-[1024px]:w-[23.75rem]',
    oben: 'pointer-events-none fixed inset-x-4 top-[calc(3.25rem+env(safe-area-inset-top,0px)+0.5rem)] z-[5] grid gap-2',
    'unten-rechts': 'pointer-events-none fixed right-6 bottom-6 z-30 grid w-[min(23.75rem,calc(100%-3rem))] gap-2',
    'unten-mitte': 'pointer-events-none fixed bottom-6 left-1/2 z-30 grid w-[min(24rem,calc(100%-2rem))] -translate-x-1/2 gap-2',
    inline: 'grid w-full max-w-[23.75rem] gap-2',
  };
</script>

<section data-el="kiste/toast-stack" aria-live="polite" aria-label="Meldungen" class={[places[placement], className]}>
  {@render children()}
</section>
