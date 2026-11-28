<script>
  // strukturblick/dialog - Dialog und Blatt (Vorgabe H1, C4): Abdunkeln in der Seitenfarbe 72 %, Fenster mittig,
  // erhaben schwebend. Kopf auf der Zweitfläche mit Akzentsymbol, Titel, Unterzeile und Schließen oben rechts
  // ("(Esc)" im Hinweis); Inhalt rollt; Fuß links mit der Vorschau der Folge (Snippet preview), rechts Abbrechen
  // und Primärknopf (Snippet actions). Breiten: md 640 px (Hinweisfenster), lg 1080 px (Blatt mit Vorschau).
  // Verhalten: Fokus beim Öffnen ins Fenster (initial wählt das Teil), Tab bleibt im Fenster, Escape, Schließen
  // und Klick aufs Abdunkeln schließen ohne Änderung (onclose), Fokus kehrt zum Auslöser zurück, Seite rollt
  // dahinter nicht. dismissible false sperrt Escape, Abdunkeln und Schließen (nur die Knöpfe im Fuß beenden ihn). preview zeigt den
  // Dialog in der Musterfläche (absolute, ohne Fokusfalle).
  import Icon from '../foundations/Icon.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import Backdrop from './Backdrop.svelte';
  import { modal } from './modal.js';
  import { LAYER, WINDOW, WINDOW_HEAD, WINDOW_FOOT, WINDOW_BODY, WINDOW_TITLE, WINDOW_SUBTITLE } from './classes.js';

  /**
   * @type {{
   *   open?: boolean, title: string, subtitle?: string, icon?: string, size?: 'md' | 'lg', role?: 'dialog' | 'alertdialog',
   *   dismissible?: boolean, preview?: boolean, initial?: string, closeLabel?: string, onclose?: () => void,
   *   children: import('svelte').Snippet, footerStart?: import('svelte').Snippet,
   *   actions?: import('svelte').Snippet, kind?: 'dialog' | 'confirm', class?: string
   * }}
   */
  let {
    open = $bindable(false),
    title,
    subtitle,
    icon,
    size = 'md',
    role = 'dialog',
    dismissible = true,
    preview = false,
    initial,
    closeLabel = 'Schließen ohne Änderung (Esc)',
    onclose,
    children,
    footerStart,
    actions,
    kind = 'dialog',
    class: className = '',
  } = $props();

  const ids = { dialog: 'strukturblick/dialog', confirm: 'strukturblick/confirm-dialog' };
  const widths = {
    md: 'w-[min(40rem,calc(100%-2rem))]',
    lg: 'w-[min(67.5rem,calc(100%-2rem))]',
  };
  const id = $props.id();

  function close() {
    open = false;
    onclose?.();
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (event.key === 'Escape' && dismissible && !preview) {
      event.preventDefault();
      event.stopPropagation();
      close();
    }
  }
</script>

{#if open}
  <Backdrop variant="page" contained={preview} onclick={dismissible && !preview ? close : undefined} />
  <section
    data-el={ids[kind]}
    {role}
    aria-modal={preview ? undefined : 'true'}
    aria-labelledby="{id}-titel"
    aria-describedby={subtitle ? `${id}-unter` : undefined}
    tabindex="-1"
    use:modal={{ active: !preview, initial }}
    {onkeydown}
    class={[
      preview ? 'absolute' : 'fixed',
      LAYER.window,
      'top-1/2 left-1/2 max-h-[calc(100%-4rem)] -translate-x-1/2 -translate-y-1/2 outline-none',
      widths[size],
      WINDOW,
      className,
    ]}
  >
    <div class={WINDOW_HEAD}>
      {#if icon}<Icon name={icon} class="text-sb-titel text-sb-akzent" />{/if}
      <div class="min-w-0 flex-1">
        <h2 id="{id}-titel" class={WINDOW_TITLE}>{title}</h2>
        {#if subtitle}<p id="{id}-unter" class={WINDOW_SUBTITLE}>{subtitle}</p>{/if}
      </div>
      {#if dismissible}<CloseButton label={closeLabel} onclick={close} class="ml-auto" />{/if}
    </div>
    <div class={WINDOW_BODY}>
      {@render children()}
    </div>
    {#if footerStart || actions}
      <div class={WINDOW_FOOT}>
        {#if footerStart}<div class="flex min-w-0 flex-[1_1_20rem] flex-wrap items-center gap-2 text-sb-klein text-sb-text-2">{@render footerStart()}</div>{/if}
        {#if actions}<div class="ml-auto flex flex-wrap items-center gap-2">{@render actions()}</div>{/if}
      </div>
    {/if}
  </section>
{/if}
