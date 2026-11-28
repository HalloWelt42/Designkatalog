<script>
  // strukturblick/confirm-dialog - Bestätigung vor dem Entfernen (Vorgabe H1, Hausregel "letzte Entscheidung"):
  // Blatt mit Folgenvorschau. Der Inhalt nennt die Folge in einem Satz und listet jedes betroffene Objekt mit
  // Symbol, Name, Pfad (vorn gekürzt, Ende sichtbar) und Angabe rechts. Im Fuß links die Folge als Marke
  // ("endgültig" bzw. "über den Verlauf zurückholbar"), rechts Abbrechen und die ausdrückliche Bestätigung,
  // die die Anzahl nennt. Den Fokus bekommt beim Öffnen Abbrechen, damit Enter nie versehentlich entfernt;
  // erst ein Klick oder Enter auf der Bestätigung ruft onconfirm. Escape und Schließen brechen ab.
  import Icon from '../foundations/Icon.svelte';
  import Button from '../actions/Button.svelte';
  import Badge from '../display/Badge.svelte';
  import Dialog from './Dialog.svelte';
  import { TRUNCATE_START } from '../helpers/classes.js';

  /**
   * @typedef {{ icon?: string, name: string, path?: string, meta?: string }} Affected
   * @type {{
   *   open?: boolean, title: string, consequence: string, items: Affected[], undoable?: boolean,
   *   confirmLabel: string, confirmIcon?: string, cancelLabel?: string, preview?: boolean,
   *   onconfirm?: () => void, oncancel?: () => void, class?: string
   * }}
   */
  let {
    open = $bindable(false),
    title,
    consequence,
    items,
    undoable = false,
    confirmLabel,
    confirmIcon = 'trash-can',
    cancelLabel = 'Abbrechen',
    preview = false,
    onconfirm,
    oncancel,
    class: className = '',
  } = $props();

  const subtitle = $derived(`${items.length.toLocaleString('de-DE')} ${items.length === 1 ? 'Objekt' : 'Objekte'} betroffen`);

  function cancel() {
    open = false;
    oncancel?.();
  }

  function confirm() {
    open = false;
    onconfirm?.();
  }
</script>

<Dialog
  bind:open
  kind="confirm"
  role="alertdialog"
  {title}
  {subtitle}
  icon="triangle-exclamation"
  size="md"
  {preview}
  initial="[data-start]"
  onclose={oncancel}
  class={className}
>
  <p class="m-0 mb-3 text-sb-text-1">{consequence}</p>
  <ul class="m-0 list-none bg-sb-panel-2 p-0 sb-lichtkante" aria-label="Betroffen">
    {#each items as item, i (i)}
      <li class="flex min-w-0 items-center gap-3 px-3 py-2 sb-linie-unten last:shadow-none">
        <Icon name={item.icon ?? 'file'} class="w-5 shrink-0 text-center text-sb-text-3" />
        <span class="flex min-w-0 flex-1 flex-col">
          <span class="truncate font-semibold">{item.name}</span>
          {#if item.path}<span class={['font-sb-mono text-sb-klein text-sb-text-3', TRUNCATE_START]} title={item.path}><bdi>{item.path}</bdi></span>{/if}
        </span>
        {#if item.meta}<span class="shrink-0 font-sb-mono text-sb-klein whitespace-nowrap text-sb-text-3">{item.meta}</span>{/if}
      </li>
    {/each}
  </ul>
  {#snippet footerStart()}
    {#if undoable}
      <Badge tone="warn" icon="clock-rotate-left">Zurückholbar</Badge> Über den Verlauf wiederherstellbar.
    {:else}
      <Badge tone="error" icon="triangle-exclamation">Endgültig</Badge> Lässt sich nicht rückgängig machen.
    {/if}
  {/snippet}
  {#snippet actions()}
    <Button data-start onclick={cancel}>{cancelLabel}</Button>
    <Button variant="primary" icon={confirmIcon} onclick={confirm}>{confirmLabel}</Button>
  {/snippet}
</Dialog>
