<script>
  // kiste/drawer - Schublade (.r-schublade, 3.2, r18, r42) über eine Kennung in zwei Fassungen:
  //  - schublade (Rechner, Tablet): rechts 440 breit über die ganze Höhe (Vorgänge, Scanner), Linie links, Papier,
  //    Schatten tief; side left mit size baum (20rem) ist der Baum der Tablet-Hülle (5.3). Kopf mit Titel 21 und
  //    Unterzeile, Rumpf rollt, Fuß wahlweise. tone nacht macht sie zur Nachtfläche (Scanner), in beiden Themen dunkel.
  //  - blatt (Telefon, 5.2): die Schublade wird ein Vollblatt (Dialog full).
  // form auto wählt nach der Fensterbreite. Verhalten: Fokus springt hinein und zurück, Tab bleibt drin, Esc schließt,
  // die Seite rollt nicht. backdrop legt den Schleier darunter (Tippen schließt); ohne Schleier schließt ein Druck
  // außerhalb. Bei erlaubter Bewegung gleitet sie in 160 ms vom Rand herein. preview legt sie in eine Musterfläche.
  import { fly } from 'svelte/transition';
  import CloseButton from '../actions/CloseButton.svelte';
  import Backdrop from './Backdrop.svelte';
  import Dialog from './Dialog.svelte';
  import { onPointerOutside } from '../helpers/focus.js';
  import { modal, motion, isPhoneWidth } from './modal.js';
  import { LAYER, DRAWER, DRAWER_SIDES, DRAWER_WIDTHS, NIGHT, WINDOW_HEAD, WINDOW_TITLE, WINDOW_SUB, WINDOW_BODY } from './classes.js';

  /**
   * @type {{
   *   open?: boolean, title: string, sub?: string, side?: 'right' | 'left', size?: 'grund' | 'baum', tone?: 'papier' | 'nacht',
   *   form?: 'auto' | 'schublade' | 'blatt', backdrop?: boolean, preview?: boolean, initial?: string, onclose?: () => void,
   *   class?: string, children: import('svelte').Snippet, footer?: import('svelte').Snippet
   * }}
   */
  let {
    open = $bindable(false),
    title,
    sub,
    side = 'right',
    size = 'grund',
    tone = 'papier',
    form = 'auto',
    backdrop = side === 'left',
    preview = false,
    initial = '[data-schliessen]',
    onclose,
    class: className = '',
    children,
    footer,
  } = $props();

  const id = $props.id();
  const shape = $derived(form === 'auto' ? (isPhoneWidth() ? 'blatt' : 'schublade') : form);
  /** @type {HTMLElement | undefined} */
  let panel = $state();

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

  // ohne Schleier: Druck außerhalb schließt (nicht in der Musterfläche)
  $effect(() => {
    if (!open || preview || backdrop || shape !== 'schublade') return;
    return onPointerOutside(() => [panel], close);
  });
</script>

{#if shape === 'blatt'}
  <Dialog bind:open form="blatt" full {title} {sub} {preview} {initial} {onclose} {footer} class={[tone === 'nacht' && NIGHT, className]}>
    {@render children()}
  </Dialog>
{:else if open}
  {#if backdrop}<Backdrop contained={preview} onclick={close} />{/if}
  <div
    bind:this={panel}
    data-el="kiste/drawer"
    role="dialog"
    aria-modal={preview ? undefined : 'true'}
    aria-labelledby="{id}-titel"
    tabindex="-1"
    use:modal={{ active: !preview, initial }}
    {onkeydown}
    in:fly={{ x: side === 'right' ? 320 : -320, duration: motion(160, preview) }}
    class={[
      preview ? 'absolute' : 'fixed',
      LAYER.window,
      DRAWER,
      DRAWER_SIDES[side],
      DRAWER_WIDTHS[size],
      tone === 'nacht' && [NIGHT, 'border-ki-nacht-linie'],
      className,
    ]}
  >
    <header class={[WINDOW_HEAD, tone === 'nacht' && 'border-ki-nacht-linie']}>
      <h2 id="{id}-titel" class={WINDOW_TITLE}>{title}</h2>
      <CloseButton size="sm" data-schliessen onclick={close} />
      {#if sub}<p class={[WINDOW_SUB, tone === 'nacht' && 'text-ki-auf-nacht-leise']}>{sub}</p>{/if}
    </header>
    <div class={WINDOW_BODY}>{@render children()}</div>
    {#if footer}
      <footer class={['flex flex-wrap items-center justify-end gap-2 border-t px-5 py-3', tone === 'nacht' ? 'border-ki-nacht-linie' : 'border-ki-papier-linie bg-ki-papier-weich']}>
        {@render footer()}
      </footer>
    {/if}
  </div>
{/if}
