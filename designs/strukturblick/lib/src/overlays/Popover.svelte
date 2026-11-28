<script>
  // strukturblick/popover - Infofenster (Vorgabe Abschnitt 4 popover): schwebende Karte 320 px breit, 4 px am
  // Auslöser, Titel als Etikett, Inhalt in --sb-klein. Nicht modal: öffnet per Klick, der Fokus wandert ins
  // Fenster, Tab läuft normal weiter. Escape schließt und gibt den Fokus an den Auslöser zurück, Klick außerhalb
  // schließt. Bleibt im Fenster und in abschneidenden Vorfahren (keepInViewport, auch senkrecht).
  // Der Auslöser kommt als Snippet mit fertigen Eigenschaften zum Ausbreiten:
  //   <Popover title="Pfad">{#snippet trigger(attrs)}<Button {...attrs}>Pfad</Button>{/snippet} ... </Popover>
  // open ist bindbar; preview hält es offen, ohne den Fokus zu nehmen.
  import { tick } from 'svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import { onPointerOutside } from '../helpers/focus.js';
  import { keepInViewport } from '../helpers/viewport.js';
  import { LAYER } from './classes.js';

  /**
   * @type {{
   *   title: string, open?: boolean, preview?: boolean, align?: 'start' | 'end',
   *   trigger: import('svelte').Snippet<[{ onclick: () => void, 'aria-expanded': boolean, 'aria-controls': string, 'aria-haspopup': 'dialog' }]>,
   *   children: import('svelte').Snippet, class?: string
   * }}
   */
  let { title, open = $bindable(false), preview = false, align = 'start', trigger, children, class: className = '' } = $props();

  const id = $props.id();
  /** @type {HTMLElement | undefined} */
  let wrap = $state();
  /** @type {HTMLElement | undefined} */
  let panel = $state();
  const shown = $derived(open || preview);
  // Im Fenster halten nur, wenn es geöffnet wurde; die Vorschau bleibt am Auslöser
  /** @param {HTMLElement} node @param {boolean} on */
  // Senkrecht nur korrigieren, wenn der Auslöser (Träger) selbst im Fenster steht; sonst nur waagrecht
  const floating = (node, on) => {
    if (!on) return undefined;
    const anchor = node.parentElement?.getBoundingClientRect();
    const visible = !!anchor && anchor.bottom > 0 && anchor.top < document.documentElement.clientHeight;
    return keepInViewport(node, { axis: visible ? 'both' : 'x' });
  };

  async function toggle() {
    open = !open;
    if (open) {
      await tick();
      panel?.focus();
    }
  }

  function returnFocus() {
    open = false;
    /** @type {HTMLElement | null | undefined} */ (wrap?.querySelector('[aria-controls]'))?.focus();
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (event.key === 'Escape' && open) {
      event.preventDefault();
      event.stopPropagation();
      returnFocus();
    }
  }

  $effect(() => {
    if (!open || preview) return;
    return onPointerOutside(() => [wrap], () => (open = false));
  });
</script>

<span bind:this={wrap} class={['relative inline-flex', className]} role="presentation" {onkeydown}>
  {@render trigger({ onclick: toggle, 'aria-expanded': shown, 'aria-controls': id, 'aria-haspopup': 'dialog' })}
  {#if shown}
    <div
      bind:this={panel}
      {id}
      data-el="strukturblick/popover"
      role="dialog"
      aria-labelledby="{id}-titel"
      tabindex="-1"
      use:floating={!preview}
      class={[
        'absolute top-[calc(100%+0.25rem)] flex w-80 max-w-[calc(100vw-1rem)] flex-col gap-2 bg-sb-panel p-3 text-sb-klein outline-none sb-schwebend',
        align === 'end' ? 'right-0' : 'left-0',
        LAYER.floating,
      ]}
    >
      <div class="flex items-center gap-2">
        <h2 id="{id}-titel" class="m-0 min-w-0 flex-1 truncate sb-etikett">{title}</h2>
        {#if !preview}<CloseButton size="xs" label="Schließen (Esc)" onclick={returnFocus} />{/if}
      </div>
      <div class="text-sb-text-2 [overflow-wrap:anywhere]">{@render children()}</div>
    </div>
  {/if}
</span>
