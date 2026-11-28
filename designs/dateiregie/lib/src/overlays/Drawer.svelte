<script>
  // dateiregie/drawer, dateiregie/sheet - Schublade (Vorgabe 5.4). side="left": von links mit der Seitenleiste
  // (Tablet hochkant), Fläche --dr-bereich, 16.5rem breit, Rand rechts. side="bottom": Tafel von unten (Telefon),
  // Fläche --dr-flaeche, Linie oben, obere Ecken 6 px, Griff 36 x 4 px, höchstens 92 % hoch, mit sicherer Zone unten.
  // Kopf mit Titel und Schließen (CloseButton mit Wort), Inhalt rollt für sich, Kopf steht.
  // Esc, "Schließen" und Tippen aufs Abdunkeln schließen (onclose); der Fokus springt in die Schublade und beim
  // Schließen zurück (Fokusfalle aus helpers). Ohne Bewegung. preview zeigt sie in einer Musterfläche.
  import CloseButton from '../actions/CloseButton.svelte';
  import Backdrop from './Backdrop.svelte';
  import { modal } from './modal.js';
  import { LAYER, DRAWER, DRAWER_GRIP, DRAWER_HEAD, DRAWER_BODY } from './classes.js';

  /**
   * @type {{
   *   open?: boolean, title: string, side?: 'left' | 'bottom', preview?: boolean, initial?: string,
   *   closeLabel?: string, onclose?: () => void, children: import('svelte').Snippet, class?: string
   * }}
   */
  let {
    open = $bindable(false),
    title,
    side = 'left',
    preview = false,
    initial,
    closeLabel = 'Schließen',
    onclose,
    children,
    class: className = '',
  } = $props();

  const id = $props.id();
  const ids = { left: 'dateiregie/drawer', bottom: 'dateiregie/sheet' };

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
  <Backdrop layer="sheet" contained={preview} onclick={preview ? undefined : close} />
  <div
    data-el={ids[side]}
    role="dialog"
    aria-modal={preview ? undefined : 'true'}
    aria-labelledby="{id}-titel"
    tabindex="-1"
    use:modal={{ active: !preview, initial }}
    {onkeydown}
    class={[preview ? 'absolute' : 'fixed', LAYER.sheet, 'outline-none', DRAWER[side], className]}
  >
    {#if side === 'bottom'}<div class={DRAWER_GRIP} aria-hidden="true"></div>{/if}
    <div class={DRAWER_HEAD[side]}>
      <h2 id="{id}-titel" class="min-w-0 truncate text-dr-gross font-bold">{title}</h2>
      <CloseButton showLabel label={closeLabel} size="md" onclick={close} />
    </div>
    <div class={DRAWER_BODY}>
      {@render children()}
    </div>
  </div>
{/if}
