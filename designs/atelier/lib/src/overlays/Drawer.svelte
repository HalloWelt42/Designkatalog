<script>
  // atelier/drawer - Schublade (Vorgabe 4 drawer): am Rechner eine einschiebbare Tafel, an die rechte oder linke Kante
  // des nächsten relativen Bereichs gedockt (in der Werkbank die Mitte), volle Höhe, 320 px (mal Faktor), Schatten der
  // schwebenden Tafel. Kopf wie eine Tafelreiterzeile (26 px --at-leiste, Titel 600, Schließen rechts), Inhalt rollt für
  // sich, Fuß wahlweise (Snippet footer). Kein Einschieben, sie steht sofort (1.13).
  // modal legt einen Schleier über den Bereich und hält den Fokus in der Schublade; ohne modal bleibt der Bereich
  // bedienbar (Tafel neben der Arbeit). Esc und Schließen schließen, der Fokus kehrt zum Auslöser zurück.
  // preview zeigt sie ohne Fokusfalle (Musterfläche).
  import CloseButton from '../actions/CloseButton.svelte';
  import { modal } from './modal.js';
  import { focusables } from '../helpers/focus.js';
  import { LAYER, BACKDROP, DRAWER, DRAWER_WIDTH, DRAWER_HEAD, DRAWER_BODY, DRAWER_FOOT } from './classes.js';

  /**
   * @type {{
   *   open?: boolean, title: string, side?: 'right' | 'left', modal?: boolean, preview?: boolean, initial?: string,
   *   onclose?: () => void, head?: import('svelte').Snippet, children: import('svelte').Snippet,
   *   footer?: import('svelte').Snippet, class?: string
   * }}
   */
  let {
    open = $bindable(false),
    title,
    side = 'right',
    modal: isModal = false,
    preview = false,
    initial,
    onclose,
    head,
    children,
    footer,
    class: className = '',
  } = $props();

  const uid = $props.id();
  const SIDE = { right: 'right-0', left: 'left-0' };

  // Ohne modal: Fokus beim Öffnen in die Schublade, beim Schließen zurück zum Auslöser (keine Falle)
  /** @param {HTMLElement} node @param {boolean} on */
  function visit(node, on) {
    if (!on) return;
    const before = /** @type {HTMLElement | null} */ (document.activeElement);
    queueMicrotask(() => focusables(node)[0]?.focus());
    return {
      destroy() {
        if (before && document.contains(before)) before.focus();
      },
    };
  }

  function close() {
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
  {#if isModal}
    <div
      class={['absolute', BACKDROP, LAYER.tafel]}
      role="presentation"
      onpointerdown={() => {
        if (!preview) close();
      }}
    ></div>
  {/if}
  <aside
    data-el="atelier/drawer"
    role={isModal ? 'dialog' : 'complementary'}
    aria-modal={isModal && !preview ? 'true' : undefined}
    aria-labelledby="{uid}-titel"
    tabindex="-1"
    use:modal={{ active: !preview && isModal, initial, lock: false }}
    use:visit={!preview && !isModal}
    {onkeydown}
    class={['absolute inset-y-0', SIDE[side], LAYER.tafel, DRAWER, DRAWER_WIDTH, 'outline-none', className]}
  >
    <header class={DRAWER_HEAD}>
      <h2 id="{uid}-titel" class="min-w-0 flex-1 truncate font-semibold">{title}</h2>
      {@render head?.()}
      <CloseButton size="tab" onclick={close} />
    </header>
    <div class={DRAWER_BODY}>{@render children()}</div>
    {#if footer}<footer class={DRAWER_FOOT}>{@render footer()}</footer>{/if}
  </aside>
{/if}
