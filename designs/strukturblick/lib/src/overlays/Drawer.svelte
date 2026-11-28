<script>
  // strukturblick/drawer - Schublade (Vorgabe Abschnitt 4 drawer, 7.13): Tafel am Rand über dem Inhalt, so breit
  // wie der Inspektor (--sb-inspektor-breite, höchstens Breite minus 2rem), Fläche der Leiste, schwebender Schatten,
  // Abdunkeln in der Seitenfarbe. Kopf mit Etikett und Schließen, Inhalt rollt. side right (Inspektor) oder left.
  // Verhalten wie der Dialog: Fokusfalle, Escape, Schließen und Abdunkeln schließen, Fokus zurück zum Auslöser.
  // preview zeigt sie in der Musterfläche. Die Schale nutzt dieselbe Fläche für den Inspektor als Tafel.
  import Icon from '../foundations/Icon.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import Backdrop from './Backdrop.svelte';
  import { modal } from './modal.js';
  import { LAYER, DRAWER_PANEL } from './classes.js';

  /**
   * @type {{
   *   open?: boolean, title: string, icon?: string, side?: 'right' | 'left', preview?: boolean, closeLabel?: string,
   *   onclose?: () => void, children: import('svelte').Snippet, class?: string
   * }}
   */
  let {
    open = $bindable(false),
    title,
    icon,
    side = 'right',
    preview = false,
    closeLabel = 'Schließen (Esc)',
    onclose,
    children,
    class: className = '',
  } = $props();

  const id = $props.id();
  const sides = { right: 'right-0', left: 'left-0' };

  function close() {
    open = false;
    onclose?.();
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (event.key === 'Escape' && !preview) {
      event.preventDefault();
      event.stopPropagation();
      close();
    }
  }
</script>

{#if open}
  <Backdrop variant="page" contained={preview} onclick={preview ? undefined : close} />
  <div
    data-el="strukturblick/drawer"
    role="dialog"
    aria-modal={preview ? undefined : 'true'}
    aria-labelledby="{id}-titel"
    tabindex="-1"
    use:modal={{ active: !preview }}
    {onkeydown}
    class={[
      preview ? 'absolute' : 'fixed',
      LAYER.window,
      'top-0 bottom-0 w-(--sb-inspektor-breite) max-w-[calc(100%-2rem)] outline-none',
      sides[side],
      DRAWER_PANEL,
      className,
    ]}
  >
    <div class="flex min-h-[calc(var(--sb-knopf-hoehe)+0.625rem)] flex-none items-center gap-2 pr-2 pl-3 sb-linie-unten">
      {#if icon}<Icon name={icon} class="text-sb-akzent" />{/if}
      <h2 id="{id}-titel" class="m-0 min-w-0 flex-1 truncate sb-etikett">{title}</h2>
      <CloseButton label={closeLabel} onclick={close} />
    </div>
    <div class="min-h-0 flex-1 overflow-y-auto px-3 pb-4 [overflow-wrap:anywhere]">
      {@render children()}
    </div>
  </div>
{/if}
