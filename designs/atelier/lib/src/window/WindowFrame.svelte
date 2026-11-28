<script>
  // atelier/window-frame - Fensterrahmen mit Titelleiste (G1 .at-fenster): neutral gestaltet, kein Betriebssystem
  // nachgeahmt. Titelleiste 28 px in --at-leiste mit Linie unten: links Zeichen und Name der App, mittig der Titel
  // (kürzt mit vollem Namen im Hinweis), rechts die Fensterknöpfe Minimieren, Maximieren und Schließen als neutrale
  // Symbolknöpfe (Schließen überfahren in --at-gefahr-flaeche). Doppelklick auf die Titelleiste maximiert und stellt
  // wieder her. Inaktiv tritt die Leiste zurück (Schrift --at-text-3). Maximiert ohne Ecke und Rand.
  // Darunter der Inhalt (Menüleiste direkt unter der Titelleiste, dann Leisten, Mitte, Statuszeile).
  import Icon from '../foundations/Icon.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import { TRUNCATE } from '../helpers/classes.js';
  import { APP_SIGN, WINDOW_FRAME, WINDOW_TITLEBAR } from './classes.js';

  /**
   * @type {{
   *   title: string, app?: string, appIcon?: string, active?: boolean, maximized?: boolean,
   *   onminimize?: () => void, onclose?: () => void, onmaximize?: (maximized: boolean) => void,
   *   children: import('svelte').Snippet, class?: string
   * }}
   */
  let {
    title,
    app,
    appIcon = 'palette',
    active = true,
    maximized = $bindable(false),
    onminimize,
    onclose,
    onmaximize,
    children,
    class: className = '',
  } = $props();

  function toggle() {
    maximized = !maximized;
    onmaximize?.(maximized);
  }

  /** @param {MouseEvent} event */
  function ondblclick(event) {
    if (/** @type {HTMLElement} */ (event.target).closest('button')) return;
    toggle();
  }
</script>

<div
  data-el="atelier/window-frame"
  role="group"
  aria-label={app ? `${app}: ${title}` : title}
  class={[WINDOW_FRAME, maximized ? 'rounded-none border-0' : 'rounded-t-at-r3', className]}
>
  <!-- Doppelklick ist eine Abkürzung; dieselbe Wirkung hat der Knopf Maximieren -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div class={[WINDOW_TITLEBAR, active ? 'text-at-text-2' : 'text-at-text-3']} {ondblclick}>
    <span class="inline-flex min-w-0 items-center gap-at-l6">
      <span class={[APP_SIGN, !active && 'opacity-60']}><Icon name={appIcon} /></span>
      {#if app}<span class="font-at-zahl font-semibold whitespace-nowrap">{app}</span>{/if}
    </span>
    <span class={[TRUNCATE, 'text-center']} title={title}>{title}</span>
    <span class="inline-flex gap-at-l2">
      <IconButton size="fenster" label="Minimieren" icon="minus" onclick={onminimize} />
      <IconButton size="fenster" label={maximized ? 'Wiederherstellen' : 'Maximieren'} icon={maximized ? 'compress' : 'expand'} onclick={toggle} />
      <CloseButton size="fenster" variant="fensterZu" onclick={onclose} />
    </span>
  </div>
  <div class="flex min-h-0 min-w-0 flex-col">{@render children()}</div>
</div>
