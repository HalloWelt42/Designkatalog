<script>
  // kiste/dialog - Fenster und Blatt über eine Kennung (3.1, 3.2, 5.2, 5.3). Fassungen:
  //  - fenster (Rechner, Tablet): mittig über dem Schleier, 460 / 640 / 920 breit (size schmal, mittel, breit; am Tablet
  //    höchstens 100 % - 2rem), Ecke 8, Kopf mit Titel 21 und Unterzeile, Rumpf rollt und ist Container, Fuß auf
  //    --ki-papier-weich rechtsbündig (Snippet footer).
  //  - blatt (Telefon): Halbblatt von unten, obere Ecken 24, Griff 40 x 4, Titel 22, Rumpf rollt, Fuß mit Hauptknopf
  //    über der Tastatur; full macht das Vollblatt (ganze Höhe, ohne Griff und Ecken: Anlegen, Bearbeiten, Hilfe).
  // form auto nimmt am Telefon das Blatt, sonst das Fenster; die Blattfassung trägt die Handy-Größenleiter.
  // Verhalten: Fokus springt hinein (initial, sonst Schließen) und beim Schließen zurück zum Auslöser, Tab bleibt im
  // Fenster (Fokusfalle aus helpers), die Seite rollt nicht. Esc schließt Fenster und Halbblatt, Tippen auf den Schleier
  // und Wischen am Griff nach unten schließen das Halbblatt; ein Vollblatt schließt nur über seinen Kopf. locked hält
  // es offen (laufende Arbeit) und nennt lockedReason. Blätter kommen in 160 ms von unten, bei verringerter Bewegung
  // ohne. preview zeigt es in einer Musterfläche (ohne Fokusfalle, ohne Bewegung). Schließen ist CloseButton.
  import { fly } from 'svelte/transition';
  import Icon from '../foundations/Icon.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import Backdrop from './Backdrop.svelte';
  import { modal, motion, isPhoneWidth } from './modal.js';
  import {
    LAYER,
    WINDOW,
    WINDOW_WIDTHS,
    WINDOW_HEAD,
    WINDOW_TITLE,
    WINDOW_SUB,
    WINDOW_BODY,
    WINDOW_FOOT,
    SHEET,
    SHEET_FULL,
    SHEET_HEAD,
    SHEET_GRIP,
    SHEET_BODY,
    SHEET_FOOT,
  } from './classes.js';

  /**
   * @type {{
   *   open?: boolean, title: string, sub?: string, form?: 'auto' | 'fenster' | 'blatt', full?: boolean,
   *   size?: 'schmal' | 'mittel' | 'breit', role?: 'dialog' | 'alertdialog', locked?: boolean, lockedReason?: string,
   *   preview?: boolean, initial?: string, closeLabel?: string, onclose?: () => void, class?: string,
   *   children: import('svelte').Snippet<[{ form: 'fenster' | 'blatt' }]>, footer?: import('svelte').Snippet<[{ form: 'fenster' | 'blatt' }]>
   * }}
   */
  let {
    open = $bindable(false),
    title,
    sub,
    form = 'auto',
    full = false,
    size = 'mittel',
    role = 'dialog',
    locked = false,
    lockedReason,
    preview = false,
    initial = '[data-schliessen]',
    closeLabel = 'Schließen',
    onclose,
    class: className = '',
    children,
    footer,
  } = $props();

  const id = $props.id();
  const shape = $derived(form === 'auto' ? (isPhoneWidth() ? 'blatt' : 'fenster') : form);
  const sheet = $derived(shape === 'blatt');
  const ctx = $derived({ form: shape });

  function close() {
    if (locked) return;
    open = false;
    onclose?.();
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (event.key !== 'Escape' || preview || (sheet && full)) return;
    event.preventDefault();
    event.stopPropagation();
    close();
  }

  // Wischen am Griff nach unten schließt das Halbblatt (ab 80 px)
  let dragStart = 0;
  let drag = $state(0);
  /** @param {PointerEvent} event */
  function gripDown(event) {
    if (locked || preview) return;
    /** @type {HTMLElement} */ (event.currentTarget).setPointerCapture(event.pointerId);
    dragStart = event.clientY;
  }
  /** @param {PointerEvent} event */
  function gripMove(event) {
    if (!dragStart) return;
    drag = Math.max(0, event.clientY - dragStart);
  }
  function gripUp() {
    if (!dragStart) return;
    const far = drag > 80;
    dragStart = 0;
    drag = 0;
    if (far) close();
  }
</script>

{#if open}
  {#if !(sheet && full)}
    <Backdrop contained={preview} onclick={sheet ? close : undefined} />
  {/if}
  <section
    data-el="kiste/dialog"
    data-oberflaeche={sheet && form !== 'auto' ? 'handy' : undefined}
    {role}
    aria-modal={preview ? undefined : 'true'}
    aria-labelledby="{id}-titel"
    aria-describedby={sub ? `${id}-unter` : undefined}
    tabindex="-1"
    use:modal={{ active: !preview, initial }}
    {onkeydown}
    in:fly={{ y: sheet ? 400 : 0, duration: sheet ? motion(160, preview) : 0 }}
    style:translate={drag ? `0 ${drag}px` : undefined}
    class={[
      preview ? 'absolute' : 'fixed',
      LAYER.window,
      sheet
        ? full
          ? SHEET_FULL
          : SHEET
        : [WINDOW, WINDOW_WIDTHS[size], 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'],
      className,
    ]}
  >
    <header class={sheet ? SHEET_HEAD : WINDOW_HEAD}>
      {#if sheet && !full}
        <!-- Griff: Wischen nach unten ist Abkürzung, Schließen und Esc bleiben die bedienbaren Wege -->
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <span
          class={[SHEET_GRIP, 'cursor-grab touch-none']}
          aria-hidden="true"
          onpointerdown={gripDown}
          onpointermove={gripMove}
          onpointerup={gripUp}
          onpointercancel={gripUp}
        ></span>
      {/if}
      <h2 id="{id}-titel" class={WINDOW_TITLE}>{title}</h2>
      <CloseButton label={closeLabel} size={sheet ? 'md' : 'sm'} disabled={locked} title={locked && lockedReason ? lockedReason : closeLabel} data-schliessen onclick={close} />
      {#if sub}<p id="{id}-unter" class={WINDOW_SUB}>{sub}</p>{/if}
    </header>
    <div class={sheet ? SHEET_BODY : WINDOW_BODY}>
      {#if locked && lockedReason}
        <p class="flex items-center gap-2 text-ki-klein text-ki-tinte-leise" role="status"><Icon name="lock" />{lockedReason}</p>
      {/if}
      {@render children(ctx)}
    </div>
    {#if footer}
      <footer class={sheet ? SHEET_FOOT : WINDOW_FOOT}>{@render footer(ctx)}</footer>
    {/if}
  </section>
{/if}
