<script>
  // dateiregie/popover - Infofenster (Abschnitt 4): schwebende Tafel 20rem breit, 6 px am Auslöser, Titel als
  // Etikett, Inhalt 14 px Nebentext, Schließen als kleiner stiller Quadratknopf (CloseButton). Öffnet per Klick
  // auf den Auslöser; Escape und Klick außerhalb schließen, der Fokus geht an den Auslöser zurück. Bleibt im Fenster.
  // Der Auslöser kommt als Snippet und bekommt die nötigen Eigenschaften:
  //   <Popover title="Platzhalter">{#snippet trigger(attrs)}<IconButton {...attrs} icon="circle-info" label="Hilfe" />{/snippet} ...</Popover>
  // preview zeigt es offen im Fluss (Musterfläche).
  import CloseButton from '../actions/CloseButton.svelte';
  import { onPointerOutside } from '../helpers/focus.js';
  import { keepInViewport } from '../helpers/viewport.js';
  import { LAYER, POPOVER } from './classes.js';
  import { LABEL } from '../foundations/classes.js';

  /**
   * @type {{
   *   title: string, open?: boolean, align?: 'start' | 'end', preview?: boolean,
   *   trigger: import('svelte').Snippet<[Record<string, any>]>, children: import('svelte').Snippet,
   *   footer?: import('svelte').Snippet, class?: string
   * }}
   */
  let { title, open = $bindable(false), align = 'start', preview = false, trigger, children, footer, class: className = '' } = $props();

  const id = $props.id();
  /** @type {HTMLElement | undefined} */
  let root = $state();
  const shown = $derived(open || preview);

  function close(returnFocus = true) {
    if (!open) return;
    open = false;
    if (returnFocus) /** @type {HTMLElement | null} */ (root?.querySelector('[aria-controls]'))?.focus();
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (event.key === 'Escape' && open) {
      event.stopPropagation();
      close();
    }
  }

  $effect(() => {
    if (!open || preview) return;
    return onPointerOutside(() => [root], () => close(false));
  });
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div bind:this={root} data-el="dateiregie/popover" class={['relative inline-block max-w-full', className]} {onkeydown}>
  {@render trigger({ 'aria-expanded': shown, 'aria-controls': `${id}-info`, onclick: () => (open ? close() : (open = true)) })}
  {#if shown}
    <div
      id="{id}-info"
      role="dialog"
      aria-labelledby="{id}-titel"
      use:keepInViewport={{ open: shown }}
      class={[POPOVER, preview ? 'relative mt-1.5' : ['absolute top-[calc(100%+6px)]', LAYER.floating], align === 'end' && !preview ? 'right-0' : 'left-0']}
    >
      <div class="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
        <p id="{id}-titel" class={LABEL}>{title}</p>
        {#if !preview}<CloseButton size="sm" onclick={() => close()} />{:else}<CloseButton size="sm" label="Schließen (Muster bleibt offen)" />{/if}
      </div>
      <div class="grid gap-2 text-dr-klein text-dr-text-2">{@render children()}</div>
      {#if footer}<div class="flex flex-wrap items-center gap-2 pt-1">{@render footer()}</div>{/if}
    </div>
  {/if}
</div>
