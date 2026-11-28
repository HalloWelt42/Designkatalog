<script>
  // kiste/form - Formularaufbau (Vorgabe C3 .r-formular, Handy einspaltig, Abschnitt 4 form-layout). layout side:
  // Beschriftung links (120 bis 180 breit, auf Höhe des Felds), Feld rechts, alle Felder schließen rechts bündig ab;
  // in einem Container unter 520 px steht die Beschriftung über dem Feld (Containerabfrage, nie Fensterbreite).
  // stacked: einspaltig mit Beschriftung oben (Handy, Anmeldung). inline: Felder nebeneinander, umbrechend, unten
  // bündig (Filterzeile). footer: Knopfreihe unter den Feldern. Kein Feld ist Pflicht (r44); onsubmit erhält das Ereignis.
  import { setForm } from './context.js';

  /**
   * @type {{ layout?: 'side' | 'stacked' | 'inline', onsubmit?: (event: SubmitEvent) => void, label?: string,
   *   footer?: import('svelte').Snippet, class?: string, children: import('svelte').Snippet, [key: string]: any }}
   */
  let { layout = 'side', onsubmit, label, footer, class: className = '', children, ...rest } = $props();

  setForm({
    get layout() {
      return layout;
    },
  });

  const LAYOUTS = {
    side: 'grid grid-cols-[minmax(7.5rem,11.25rem)_minmax(0,1fr)] items-start gap-x-4 gap-y-3 @max-[32.5rem]:grid-cols-1 @max-[32.5rem]:gap-y-1',
    stacked: 'grid grid-cols-1 gap-4',
    inline: 'flex flex-wrap items-end gap-3 [&>*]:min-w-40 [&>*]:flex-1',
  };

  /** @param {SubmitEvent} event */
  function submit(event) {
    event.preventDefault();
    onsubmit?.(event);
  }
</script>

<form data-el="kiste/form" aria-label={label} novalidate onsubmit={submit} class={['@container grid min-w-0 gap-5', className]} {...rest}>
  <div class={LAYOUTS[layout]}>
    {@render children()}
  </div>
  {#if footer}{@render footer()}{/if}
</form>
