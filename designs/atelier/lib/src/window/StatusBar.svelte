<script>
  // atelier/status-bar - Statuszeile (B12 .wb-status): 24 px in --at-leiste mit Linie oben, 11,5 px in --at-text-2,
  // Teile (atelier/status-item) mit Linie rechts, rechts die Verbindungen mit Lampen (Snippet end, Linie links).
  // Davor der sichtbare Ort für Sperrgründe und Meldungen (F3): message steht 6 s lang links neben den Verbindungen
  // (für Vorleser angesagt), danach meldet onmessageend das Ende. messageTone wählt Farbe und Symbol: normal (ohne
  // Symbol, --at-text-2), hinweis (Kreis mit i), warn (Dreieck, Vorgabe) und gefahr (Fehler, Kreis mit Ausrufezeichen).
  // Reicht die Breite nicht, fallen zuerst die Teile mit prio nebensache, dann mittel weg; gemessen an der eigenen
  // Breite (nicht am Fenster), auch bei großer Schrift; reicht es dann noch nicht, bricht die Zeile um. Nichts wird
  // mitten im Wert abgeschnitten.
  import Icon from '../foundations/Icon.svelte';
  import { STATUSBAR, STATUS_END, STATUS_TONES, STATUS_MESSAGE_ICONS } from './classes.js';

  /**
   * @type {{
   *   label?: string, message?: string, messageTone?: 'normal' | 'hinweis' | 'warn' | 'gefahr', messageTime?: number,
   *   onmessageend?: () => void, children: import('svelte').Snippet, end?: import('svelte').Snippet, class?: string
   * }}
   */
  let { label = 'Statuszeile', message = '', messageTone = 'warn', messageTime = 6000, onmessageend, children, end, class: className = '' } = $props();

  /** @type {HTMLElement} */
  let root;
  /** @type {HTMLElement | undefined} */
  let note = $state();

  // Teile nach Vorrang ausblenden, bis alles passt (erst nebensache, dann mittel)
  function fit() {
    if (!root) return;
    const parts = /** @type {HTMLElement[]} */ ([...root.querySelectorAll('[data-prio]')]);
    parts.forEach((p) => (p.hidden = false));
    delete root.dataset.umbruch;
    // zu eng, wenn die Zeile überläuft oder die Meldung gekürzt würde
    const tight = () => root.scrollWidth > root.clientWidth || (!!note && note.scrollWidth > note.clientWidth + 1);
    for (const prio of ['nebensache', 'mittel']) {
      for (const p of parts.filter((x) => x.dataset.prio === prio).reverse()) {
        if (!tight()) return;
        p.hidden = true;
      }
    }
    // auch ohne Nebensachen zu eng: umbrechen statt abschneiden
    if (tight()) root.dataset.umbruch = '';
  }

  $effect(() => {
    const observer = new ResizeObserver(() => fit());
    observer.observe(root);
    const mutation = new MutationObserver(() => fit());
    mutation.observe(root, { childList: true, subtree: true, characterData: true });
    return () => {
      observer.disconnect();
      mutation.disconnect();
    };
  });

  // Meldung 6 s lang, dann Ende melden
  $effect(() => {
    if (!message) return;
    const timer = setTimeout(() => onmessageend?.(), messageTime);
    return () => clearTimeout(timer);
  });
</script>

<footer bind:this={root} data-el="atelier/status-bar" aria-label={label} class={[STATUSBAR, className]}>
  {@render children()}
  <!-- Meldung: Lebendbereich steht immer da (leer ohne Breite) und schiebt die Verbindungen an den rechten Rand -->
  <span role="status" class={['ml-auto inline-flex min-w-0 items-center gap-at-l6', message && 'px-at-l10', STATUS_TONES[messageTone]]}>
    {#if message}{#if STATUS_MESSAGE_ICONS[messageTone]}<Icon name={STATUS_MESSAGE_ICONS[messageTone]} />{/if}<span bind:this={note} class="truncate">{message}</span>{/if}
  </span>
  {#if end}<span class={STATUS_END}>{@render end()}</span>{/if}
</footer>
