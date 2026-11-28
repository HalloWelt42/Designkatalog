<script>
  // kiste/phone-header - Kopf der Handy-Hülle (.h-kopf, 3.1): 52 hoch, Papier mit Linie unten. Links Zurück mit dem
  // Namen des Elternteils (back: Verweis mit Symbol fa-chevron-left aus actions, 44 hoch, Name gekürzt) oder das Markenzeichen
  // (brand). In der Mitte der kurze Titel, erst sichtbar, wenn der große Titel hinausgerollt ist (scrolled, von der
  // Hülle gemeldet). Rechts höchstens zwei Symbolknöpfe (actions, nackt: Hilfe, Bearbeiten). Bei großer Schrift zeigt
  // Zurück nur den Pfeil (Containerbreite unter 18rem, ab etwa 140 %, 5.5); der Name bleibt Beschriftung.
  // Die Spalte der Symbole ist nie schmaler als ihr Inhalt, die erste Spalte gibt nach: Symbole laufen nie über das
  // Markenzeichen. Markenzeichen und kurzer Titel brechen bei Platzmangel um, statt abgeschnitten zu werden.
  import Link from '../actions/Link.svelte';
  import Brand from './Brand.svelte';

  /**
   * @type {{ title?: string, scrolled?: boolean, back?: { label: string, href: string, onclick?: () => void },
   *   brand?: string, class?: string, actions?: import('svelte').Snippet }}
   */
  let { title, scrolled = false, back, brand, class: className = '', actions } = $props();

  // mit kurzem Titel in der Mitte gleich breite Seiten (der Titel steht mittig); ohne ihn bekommt die erste Spalte
  // allen Platz neben den Symbolen
  const COLS = $derived(scrolled && title ? 'grid-cols-[minmax(0,1fr)_auto_minmax(auto,1fr)]' : 'grid-cols-[minmax(0,1fr)_auto_auto]');

</script>

<header
  data-el="kiste/phone-header"
  class={['@container grid min-h-[3.25rem]', COLS, 'items-center gap-2 border-b border-ki-papier-linie bg-ki-papier px-2 py-1', className]}
>
  <div class="min-w-0">
    {#if back}
      <Link
        href={back.href}
        icon="chevron-left"
        aria-label="Zurück zu {back.label}"
        onclick={(/** @type {MouseEvent} */ e) => {
          if (back.href.startsWith('#')) e.preventDefault();
          back.onclick?.();
        }}
        class="max-w-full min-w-0 px-2"
      >
        <span class="min-w-0 truncate @max-[18rem]:hidden">{back.label}</span>
      </Link>
    {:else if brand}
      <Brand name={brand} wrap class="max-w-full pl-2 @max-[18rem]:text-ki-gross" />
    {/if}
  </div>
  {#if scrolled && title}
    <div class="col-start-2 max-w-[50vw] min-w-0 truncate text-center font-semibold @max-[18rem]:overflow-visible @max-[18rem]:whitespace-normal @max-[18rem]:leading-tight @max-[18rem]:[overflow-wrap:break-word] @max-[18rem]:hyphens-auto">{title}</div>
  {/if}
  <div class="col-start-3 inline-flex items-center justify-self-end gap-1">{@render actions?.()}</div>
</header>
