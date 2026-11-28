<script>
  // strukturblick/phone-sheet - Blatt von unten am Telefon (Vorgabe I4): liegt im Bildschirm des Telefons (absolute,
  // der Träger ist positioniert), über einem Abdunkeln in Schwarz 42 %. Erhaben schwebend, Innenrand 16/12 px,
  // Teile mit 12 px Abstand: Titel in --sb-titel, Inhalt (Snippet), unten die Knopfreihe (Snippet actions, Knöpfe
  // teilen sich die Breite). Tippen aufs Abdunkeln und Escape schließen; Fokusfalle, solange offen.
  // Unten der sichere Rand des Geräts. preview zeigt es in der Musterfläche ohne Fokusfalle.
  import Backdrop from './Backdrop.svelte';
  import { modal } from './modal.js';
  import { LAYER } from './classes.js';

  /**
   * @type {{
   *   open?: boolean, title: string, preview?: boolean, initial?: string, onclose?: () => void,
   *   children: import('svelte').Snippet, actions?: import('svelte').Snippet, class?: string
   * }}
   */
  let { open = $bindable(false), title, preview = false, initial, onclose, children, actions, class: className = '' } = $props();

  const id = $props.id();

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
  <Backdrop variant="phone" contained onclick={preview ? undefined : close} />
  <div
    data-el="strukturblick/phone-sheet"
    role="dialog"
    aria-modal={preview ? undefined : 'true'}
    aria-labelledby="{id}-titel"
    tabindex="-1"
    use:modal={{ active: !preview, initial }}
    {onkeydown}
    class={[
      'absolute right-0 bottom-0 left-0 flex max-h-[calc(100%-3rem)] flex-col gap-3 overflow-y-auto bg-sb-panel px-3 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] outline-none sb-schwebend',
      LAYER.phoneSheet,
      className,
    ]}
  >
    <h2 id="{id}-titel" class="m-0 text-sb-titel font-semibold">{title}</h2>
    {@render children()}
    {#if actions}<div class="flex gap-2 [&>*]:flex-1 [&>*]:justify-center">{@render actions()}</div>{/if}
  </div>
{/if}
