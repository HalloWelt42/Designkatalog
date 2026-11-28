<script>
  // dateiregie/dialog - Fenster (Vorgabe G1): schwebende Fläche mittig über dem Abdunkeln (Dunkel Schwarz 60 %).
  // Kopf 44 px auf --dr-leiste mit Titel 16 px 700 und rechts dem Standardknopf "Schließen" (CloseButton mit Wort,
  // kein Kreuz); Inhalt auf dem Seitengrund mit Tafeln darauf, 16 px Innenrand und Lücke, rollt für sich.
  // Breiten: wide 60rem (Verlauf, Vorlagen), narrow 38rem (Einstellungen), small 28rem (Rückfrage); höchstens 94 %
  // breit und 90 % hoch. Snippet actions setzt eine Knopfreihe ans Ende des Inhalts.
  // Verhalten: Fokus beim Öffnen auf "Schließen" (oder initial), Tab bleibt im Fenster (Fokusfalle aus helpers),
  // Escape und "Schließen" schließen (onclose), der Fokus kehrt zum Auslöser zurück, die Seite rollt dahinter nicht.
  // locked sperrt Escape und "Schließen" (laufende Arbeit). Ein Klick aufs Abdunkeln schließt nicht. Kein Einblenden.
  // preview zeigt das Fenster in einer Musterfläche (absolute, ohne Fokusfalle).
  import CloseButton from '../actions/CloseButton.svelte';
  import Backdrop from './Backdrop.svelte';
  import { modal } from './modal.js';
  import { BUTTON_ROW } from '../actions/classes.js';
  import { LAYER, WINDOW, WINDOW_WIDTHS, WINDOW_HEAD, WINDOW_TITLE, WINDOW_BODY } from './classes.js';

  /**
   * @type {{
   *   open?: boolean, title: string, size?: 'wide' | 'narrow' | 'small', role?: 'dialog' | 'alertdialog',
   *   locked?: boolean, lockedReason?: string, preview?: boolean, initial?: string, closeLabel?: string,
   *   onclose?: () => void, children: import('svelte').Snippet, actions?: import('svelte').Snippet, class?: string
   * }}
   */
  let {
    open = $bindable(false),
    title,
    size = 'wide',
    role = 'dialog',
    locked = false,
    lockedReason,
    preview = false,
    initial = '[data-schliessen]',
    closeLabel = 'Schließen',
    onclose,
    children,
    actions,
    class: className = '',
  } = $props();

  const id = $props.id();

  function close() {
    if (locked) return;
    open = false;
    onclose?.();
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (event.key !== 'Escape' || preview) return;
    event.preventDefault();
    event.stopPropagation();
    close();
  }
</script>

{#if open}
  <Backdrop contained={preview} />
  <section
    data-el="dateiregie/dialog"
    {role}
    aria-modal={preview ? undefined : 'true'}
    aria-labelledby="{id}-titel"
    tabindex="-1"
    use:modal={{ active: !preview, initial }}
    {onkeydown}
    class={[
      preview ? 'absolute' : 'fixed',
      LAYER.window,
      'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 outline-none',
      WINDOW,
      WINDOW_WIDTHS[size],
      className,
    ]}
  >
    <div class={WINDOW_HEAD}>
      <h2 id="{id}-titel" class={WINDOW_TITLE}>{title}</h2>
      <CloseButton showLabel label={closeLabel} size="md" disabled={locked} data-schliessen onclick={close} />
    </div>
    <div class={WINDOW_BODY}>
      {#if locked && lockedReason}<p class="text-dr-marke text-dr-text-2" role="status">{lockedReason}</p>{/if}
      {@render children()}
      {#if actions}<div class={[BUTTON_ROW, 'justify-end']}>{@render actions()}</div>{/if}
    </div>
  </section>
{/if}
