<script>
  // dateiregie/file-input - Dateiauswahl mit Ablegefläche (Vorgabe B4, H2; Abschnitt 4 file-input): Leerzustand mit
  // gestricheltem Rand 1,5 px --dr-rand-stark und Ecke 6 px, großes Ordnersymbol (36 px, --dr-ordner), Titel 16 px,
  // Satz in --dr-text-2 und ein Knopf, der die Systemauswahl öffnet. Beim Ziehen: Fläche weicher Akzent, Schrift
  // Akzent (over, bindbar). Gewählte Dateien stehen darunter als Liste mit Art-Schildchen, Größe in Chakra Petch und Entfernen.
  // error legt den weichen Gefahrgrund unter (Rand bleibt neutral) und zeigt den Grund als Meldung (etwa zu groß); gesperrt Deckkraft 0,5 ohne Ziehen. Der Fokus liegt auf dem Knopf.
  import Icon from '../foundations/Icon.svelte';
  import Button from '../actions/Button.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import FileKindBadge from '../display/FileKindBadge.svelte';
  import FieldMessage from './FieldMessage.svelte';
  import { DROPZONE, DROPZONE_IDLE, DROPZONE_OVER, DROPZONE_ERROR } from './classes.js';
  import { formatGroesse, endungVon } from '../display/format.js';

  /**
   * @typedef {{ name: string, size: number }} Datei
   * @type {{
   *   files?: Datei[], multiple?: boolean, accept?: string, title?: string, text?: string, buttonLabel?: string,
   *   icon?: string, error?: string, disabled?: boolean, over?: boolean, onfiles?: (files: File[]) => void, class?: string
   * }}
   */
  let {
    files = $bindable([]),
    multiple = true,
    accept,
    title = 'Dateien hierher ziehen',
    text = 'oder über den Knopf auswählen.',
    buttonLabel = 'Dateien wählen',
    icon = 'folder-open',
    error,
    disabled = false,
    over = $bindable(false),
    onfiles,
    class: className = '',
  } = $props();

  const uid = $props.id();
  /** @type {HTMLInputElement | null} */
  let input = $state(null);

  /** @param {FileList | null | undefined} list */
  function take(list) {
    if (!list?.length || disabled) return;
    const picked = [...list];
    const next = picked.map((f) => ({ name: f.name, size: f.size }));
    files = multiple ? [...files, ...next] : next.slice(0, 1);
    onfiles?.(picked);
  }

  /** @param {DragEvent} event */
  function ondragover(event) {
    if (disabled) return;
    event.preventDefault();
    over = true;
  }

  /** @param {DragEvent} event */
  function ondrop(event) {
    event.preventDefault();
    over = false;
    take(event.dataTransfer?.files);
  }

</script>

<div data-el="dateiregie/file-input" class={['grid min-w-0 gap-2', disabled && 'opacity-50', className]}>
  <div
    role="group"
    aria-labelledby="{uid}-titel"
    aria-describedby={error ? uid + '-meldung' : undefined}
    {ondragover}
    ondragleave={() => (over = false)}
    {ondrop}
    class={[DROPZONE, 'border-dr-rand-stark', over ? DROPZONE_OVER : error ? DROPZONE_ERROR : DROPZONE_IDLE]}
  >
    <Icon name={icon} variant="regular" class={['text-[2.25rem]', over ? 'text-dr-akzent' : 'text-dr-ordner']} />
    <strong id="{uid}-titel" class={['text-dr-gross', over ? 'text-dr-akzent' : 'text-dr-text']}>{over ? 'Zum Ablegen loslassen' : title}</strong>
    <span class="text-dr-klein">{text}</span>
    <Button icon="folder-open" iconVariant="regular" {disabled} onclick={() => input?.click()}>{buttonLabel}</Button>
    <input bind:this={input} type="file" class="dr-nur-vorleser" tabindex="-1" aria-hidden="true" {multiple} {accept} {disabled} onchange={(e) => take(/** @type {HTMLInputElement} */ (e.currentTarget).files)} />
  </div>
  {#if error}<FieldMessage id="{uid}-meldung" live>{error}</FieldMessage>{/if}
  {#if files.length}
    <ul class="m-0 grid list-none gap-0 rounded-dr-r3 border border-dr-rand bg-dr-flaeche p-0" aria-label="Gewählte Dateien">
      {#each files as file, i (file.name + i)}
        <li class="grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-3 border-t border-dr-rand px-3 py-1.5 first:border-t-0">
          <FileKindBadge ending={endungVon(file.name)} />
          <span class="dr-umbruch text-dr-klein">{file.name}</span>
          <span class="dr-zahl text-dr-marke whitespace-nowrap text-dr-text-2">{formatGroesse(file.size)}</span>
          <CloseButton label="{file.name} entfernen" {disabled} onclick={() => (files = files.filter((_, k) => k !== i))} />
        </li>
      {/each}
    </ul>
  {/if}
</div>
