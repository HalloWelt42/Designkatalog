<script>
  // dateiregie/root-folder - Stammordner-Karte (.stamm, Vorgabe B4): großes offenes Ordnersymbol in der Ordnerfarbe,
  // Name fett, darunter der volle Pfad in der Code-Schrift (bricht an jeder Stelle um, statt gekürzt zu werden) und
  // ein Knopf über die ganze Breite. Ohne Stammordner (name leer): "Noch keiner gewählt", Knopf "Wählen", kein Pfad.
  // Im Band der Seitenleiste entfällt der Pfad. Gesperrt (disabled) mit sichtbarem Grund (reason) unter dem Knopf.
  import Icon from '../foundations/Icon.svelte';
  import Button from '../actions/Button.svelte';
  import { CODE } from '../foundations/classes.js';
  import { ROOT_CARD } from './classes.js';

  /**
   * @type {{
   *   name?: string, path?: string, onchoose?: () => void, disabled?: boolean, reason?: string,
   *   emptyName?: string, chooseLabel?: string, changeLabel?: string, buttonTitle?: string, class?: string
   * }}
   */
  let {
    name,
    path,
    onchoose,
    disabled = false,
    reason,
    emptyName = 'Noch keiner gewählt',
    chooseLabel = 'Wählen',
    changeLabel = 'Wechseln',
    buttonTitle = 'Arbeitet nur in diesem Ordner und seinen Unterordnern (⌘O)',
    class: className = '',
  } = $props();
</script>

<div data-el="dateiregie/root-folder" class={[ROOT_CARD, className]}>
  <Icon name="folder-open" class="text-[2rem] text-dr-ordner" />
  <b class="min-w-0 font-semibold dr-umbruch">{name || emptyName}</b>
  {#if name && path}
    <span class={[CODE, 'col-span-full min-w-0 text-dr-text-3 dr-umbruch group-data-band/seite:hidden']} title={path}>{path}</span>
  {/if}
  <Button block icon="folder-open" iconVariant="regular" class="col-span-full" {disabled} title={buttonTitle} onclick={onchoose}>
    {name ? changeLabel : chooseLabel}
  </Button>
  {#if disabled && reason}<p class="col-span-full text-dr-marke text-dr-text-2">{reason}</p>{/if}
</div>
