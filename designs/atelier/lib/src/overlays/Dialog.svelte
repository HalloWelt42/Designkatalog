<script>
  // atelier/dialog - Dialog der Werkbank (B13 .wb-dialog): Schleier, Fläche --at-flaeche mit Rand --at-rand, Ecke 4 px,
  // Schatten des Dialogs; Kopf 30 px in --at-leiste mit Titel 600 und Schließen rechts (CloseButton), Inhalt 12 px,
  // rollt für sich; Fuß rechtsbündig mit Linie oben (Snippet footer: Abbrechen, Hauptknopf zuletzt).
  // Breiten: rueckfrage 420, raster 560, standard 640, kuerzel 720, einstellungen 760, datei 860 px (mal Faktor),
  // nie breiter als der Platz. flush nimmt den Innenrand weg (Einstellungsfenster, Dateidialog).
  // Verhalten (B13, Vorschlag): Fokus beim Öffnen auf das erste Feld (oder initial), Tab bleibt im Dialog, Enter in
  // einem Feld löst onconfirm aus (Hauptknopf), Esc und Klick auf den Schleier schließen, danach kehrt der Fokus zum
  // Auslöser zurück; das Dokument rollt dahinter nicht. draggable lässt ihn am Kopf ziehen (im Fenster gehalten,
  // Doppelklick auf den Kopf setzt zurück). locked sperrt Schließen mit Grund (laufende Arbeit).
  // preview zeigt ihn in einer Musterfläche (absolute im nächsten relativen Vorfahren, ohne Fokusfalle).
  import CloseButton from '../actions/CloseButton.svelte';
  import { modal, draggable as drag } from './modal.js';
  import { LAYER, BACKDROP, DIALOG, DIALOG_WIDTHS, DIALOG_HEAD, DIALOG_TITLE, DIALOG_BODY, DIALOG_FOOT } from './classes.js';

  /**
   * @type {{
   *   open?: boolean, title: string, size?: 'rueckfrage' | 'raster' | 'standard' | 'kuerzel' | 'einstellungen' | 'datei',
   *   role?: 'dialog' | 'alertdialog', draggable?: boolean, flush?: boolean, locked?: boolean, lockedReason?: string,
   *   preview?: boolean, initial?: string, backdropCloses?: boolean, onclose?: () => void, onconfirm?: () => void,
   *   head?: import('svelte').Snippet, children: import('svelte').Snippet, footer?: import('svelte').Snippet,
   *   class?: string, bodyClass?: string
   * }}
   */
  let {
    open = $bindable(false),
    title,
    size = 'standard',
    role = 'dialog',
    draggable = false,
    flush = false,
    locked = false,
    lockedReason,
    preview = false,
    initial,
    backdropCloses = true,
    onclose,
    onconfirm,
    head,
    children,
    footer,
    class: className = '',
    bodyClass = '',
  } = $props();

  const uid = $props.id();
  /** @type {HTMLElement | undefined} */
  let kopf = $state();
  /** @type {HTMLElement | undefined} */
  let box = $state();

  function close() {
    if (locked) return;
    open = false;
    onclose?.();
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (event.key === 'Escape' && !preview) {
      event.preventDefault();
      event.stopPropagation();
      close();
    } else if (event.key === 'Enter' && onconfirm && !event.shiftKey) {
      const target = /** @type {HTMLElement} */ (event.target);
      if (target.matches('input:not([type=checkbox]):not([type=radio]), select')) {
        event.preventDefault();
        onconfirm();
      }
    }
  }

  // Fokus beim Öffnen: erstes Feld im Inhalt, sonst das erste erreichbare Teil
  const FIRST_FIELD = '[data-inhalt] input:not([type=hidden]), [data-inhalt] select, [data-inhalt] textarea';
  const bounds = () => /** @type {HTMLElement | undefined} */ (box?.parentElement)?.getBoundingClientRect() ?? null;
</script>

{#if open}
  <div
    bind:this={box}
    class={[preview ? 'absolute' : 'fixed', BACKDROP, LAYER.dialog, 'grid place-items-center p-at-l12 @container']}
    onpointerdown={(e) => {
      if (backdropCloses && !preview && e.target === e.currentTarget) close();
    }}
    role="presentation"
  >
    <section
      data-el="atelier/dialog"
      {role}
      aria-modal={preview ? undefined : 'true'}
      aria-labelledby="{uid}-titel"
      tabindex="-1"
      use:modal={{ active: !preview, initial: initial ?? FIRST_FIELD }}
      use:drag={{ handle: kopf, enabled: draggable, bounds: preview ? bounds : () => null }}
      {onkeydown}
      class={[DIALOG, DIALOG_WIDTHS[size], 'outline-none', className]}
    >
      <header bind:this={kopf} class={[DIALOG_HEAD, draggable && 'cursor-move']}>
        <h2 id="{uid}-titel" class={DIALOG_TITLE}>{title}</h2>
        {@render head?.()}
        <CloseButton size="md" disabled={locked} reason={lockedReason} onclick={close} />
      </header>
      <div data-inhalt class={[flush ? 'min-h-0 flex-1 overflow-y-auto' : DIALOG_BODY, '@container', bodyClass]}>
        {@render children()}
      </div>
      {#if footer}<footer class={DIALOG_FOOT}>{@render footer()}</footer>{/if}
    </section>
  </div>
{/if}
