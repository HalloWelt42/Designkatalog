<script>
  // kiste/help-window - Hilfefenster des Rechners (3.2, r39): Fenster ohne Schleier auf Ebene 25, die Seite bleibt
  // bedienbar. Am Kopf verschiebbar (Zeiger move), am Griff unten rechts in der Größe ziehbar, maximiert (füllt den
  // Bereich bis auf 16 Rand) und minimiert (nur der Kopf). Rumpf als Raster: links die Themen (Toc, 220 breit), rechts
  // der Text des gewählten Themas (children); ist das Fenster schmaler als 560 (Container), stehen die Themen über dem
  // Text. Tastatur: fängt den Fokus nicht, F6 wechselt zwischen Seite und Hilfefenster, Esc im Fenster schließt.
  // Schließen ist CloseButton, Minimieren und Maximieren nackte Symbolknöpfe. preview legt es in eine Musterfläche.
  import IconButton from '../actions/IconButton.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import Toc from '../navigation/Toc.svelte';
  import { LAYER, WINDOW_HEAD, WINDOW_TITLE } from './classes.js';

  /**
   * @type {{
   *   open?: boolean, title?: string, topics: { id: string, label: string, level?: number }[], topic?: string,
   *   x?: number, y?: number, width?: number, height?: number, maximized?: boolean, minimized?: boolean,
   *   preview?: boolean, onclose?: () => void, class?: string, children: import('svelte').Snippet<[string | undefined]>
   * }}
   */
  let {
    open = $bindable(false),
    title = 'Hilfe',
    topics,
    topic = $bindable(topics[0]?.id),
    x = $bindable(64),
    y = $bindable(64),
    width = $bindable(720),
    height = $bindable(440),
    maximized = $bindable(false),
    minimized = $bindable(false),
    preview = false,
    onclose,
    class: className = '',
    children,
  } = $props();

  const id = $props.id();
  /** @type {HTMLElement | undefined} */
  let panel = $state();
  /** @type {HTMLElement | null} */
  let pageFocus = null;

  /** @type {{ mode: 'move' | 'size', sx: number, sy: number, ox: number, oy: number } | null} */
  let drag = null;

  /** @param {PointerEvent} event @param {'move' | 'size'} mode */
  function start(event, mode) {
    if (event.button !== 0 || maximized) return;
    if (mode === 'move' && /** @type {HTMLElement} */ (event.target).closest('button')) return;
    /** @type {HTMLElement} */ (event.currentTarget).setPointerCapture(event.pointerId);
    drag = { mode, sx: event.clientX, sy: event.clientY, ox: mode === 'move' ? x : width, oy: mode === 'move' ? y : height };
  }
  /** @param {PointerEvent} event */
  function move(event) {
    if (!drag) return;
    const dx = event.clientX - drag.sx;
    const dy = event.clientY - drag.sy;
    if (drag.mode === 'move') {
      x = Math.max(0, Math.round(drag.ox + dx));
      y = Math.max(0, Math.round(drag.oy + dy));
    } else {
      width = Math.max(320, Math.round(drag.ox + dx));
      height = Math.max(200, Math.round(drag.oy + dy));
    }
  }
  const end = () => (drag = null);

  function close() {
    open = false;
    onclose?.();
    pageFocus?.focus();
  }

  // F6 wechselt zwischen Seite und Hilfefenster (nicht in der Musterfläche)
  $effect(() => {
    if (!open || preview) return;
    const onkey = (/** @type {KeyboardEvent} */ event) => {
      if (event.key !== 'F6' || !panel) return;
      event.preventDefault();
      if (panel.contains(document.activeElement)) pageFocus?.focus();
      else {
        pageFocus = /** @type {HTMLElement | null} */ (document.activeElement);
        panel.focus();
      }
    };
    window.addEventListener('keydown', onkey);
    return () => window.removeEventListener('keydown', onkey);
  });

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (event.key !== 'Escape') return;
    event.stopPropagation();
    close();
  }

  const box = $derived(
    maximized ? 'inset-4' : '',
  );
</script>

{#if open}
  <div
    bind:this={panel}
    data-el="kiste/help-window"
    role="dialog"
    aria-modal="false"
    aria-labelledby="{id}-titel"
    tabindex="-1"
    {onkeydown}
    style:left={maximized ? undefined : `${x}px`}
    style:top={maximized ? undefined : `${y}px`}
    style:width={maximized ? undefined : `${width}px`}
    style:height={maximized || minimized ? undefined : `${height}px`}
    class={[
      preview ? 'absolute' : 'fixed',
      LAYER.help,
      box,
      'grid max-w-[calc(100%-2rem)] grid-cols-[minmax(0,1fr)] rounded-ki-3 border border-ki-papier-linie bg-ki-papier text-ki-tinte shadow-ki-tief outline-none',
      minimized ? 'grid-rows-[auto]' : 'grid-rows-[auto_minmax(0,1fr)]',
      className,
    ]}
  >
    <!-- Kopf: Ziehen verschiebt das Fenster (Zeiger); die Knöpfe darin bleiben bedienbar -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <header
      class={[WINDOW_HEAD, 'grid-cols-[minmax(0,1fr)_auto_auto_auto] touch-none select-none py-2', !maximized && 'cursor-move', minimized && 'border-b-0']}
      onpointerdown={(e) => start(e, 'move')}
      onpointermove={move}
      onpointerup={end}
      onpointercancel={end}
    >
      <h2 id="{id}-titel" class={WINDOW_TITLE}>{title}</h2>
      <IconButton
        variant="bare"
        size="sm"
        icon={minimized ? 'window-maximize' : 'window-minimize'}
        label={minimized ? 'Wiederherstellen' : 'Minimieren'}
        onclick={() => (minimized = !minimized)}
      />
      <IconButton
        variant="bare"
        size="sm"
        icon={maximized ? 'compress' : 'expand'}
        label={maximized ? 'Verkleinern' : 'Maximieren'}
        disabled={minimized}
        onclick={() => (maximized = !maximized)}
      />
      <CloseButton size="sm" onclick={close} />
    </header>
    {#if !minimized}
      <div class="@container min-h-0 overflow-x-clip overflow-y-auto p-5">
        <div class="grid grid-cols-[minmax(0,1fr)] items-start gap-5 @[35rem]:grid-cols-[13.75rem_minmax(0,1fr)]">
          <Toc items={topics} bind:value={topic} label="Themen der Hilfe" />
          <div class="min-w-0">{@render children(topic)}</div>
        </div>
      </div>
      {#if !maximized}
        <!-- Griff: Ziehen ändert die Größe (Zeiger), Maximieren ist der Weg für die Tastatur -->
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <span
          class="absolute right-0 bottom-0 size-[1.125rem] cursor-nwse-resize touch-none rounded-br-ki-3 bg-[linear-gradient(135deg,transparent_50%,var(--ki-papier-linie)_50%)]"
          aria-hidden="true"
          onpointerdown={(e) => start(e, 'size')}
          onpointermove={move}
          onpointerup={end}
          onpointercancel={end}
        ></span>
      {/if}
    {/if}
  </div>
{/if}
