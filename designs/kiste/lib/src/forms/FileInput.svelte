<script>
  // kiste/file-input - Dateiauswahl (Abschnitt 4 file-input): sieht aus wie eine Auswahl mit Büroklammer und zeigt den
  // Dateinamen, bei mehreren "3 Dateien" mit den Namen gekürzt; Entfernen leert wieder. photo öffnet am Telefon
  // gleich die Kamera (capture environment, nur Bilder) mit Kamerasymbol und "Foto aufnehmen". Fokus und Fehler über
  // den Feldgrund, gesperrt nennt den Grund. onchange erhält die gewählten Dateien.
  import Icon from '../foundations/Icon.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import DisabledReason from '../actions/DisabledReason.svelte';
  import { getField } from './context.js';
  import { VISUALLY_HIDDEN } from '../helpers/classes.js';
  import { PICKER, PICKER_SURFACE, PICKER_ICON, FIELD_BLOCK } from './classes.js';

  /**
   * @type {{ files?: File[], multiple?: boolean, accept?: string, photo?: boolean, placeholder?: string, label?: string,
   *   invalid?: boolean, disabled?: boolean, reason?: string, onchange?: (files: File[]) => void, id?: string, class?: string }}
   */
  let {
    files = $bindable([]),
    multiple = false,
    accept,
    photo = false,
    placeholder,
    label = 'Datei',
    invalid,
    disabled,
    reason,
    onchange,
    id,
    class: className = '',
  } = $props();

  const uid = $props.id();
  const field = getField();
  const isInvalid = $derived(invalid ?? field?.invalid ?? false);
  const isDisabled = $derived(disabled ?? field?.disabled ?? false);
  /** @type {HTMLInputElement | undefined} */
  let input = $state();

  const shown = $derived(
    files.length === 0 ? '' : files.length === 1 ? files[0].name : `${files.length} Dateien: ${files.map((f) => f.name).join(', ')}`,
  );
  const empty = $derived(placeholder ?? (photo ? 'Foto aufnehmen' : multiple ? 'Dateien wählen' : 'Datei wählen'));

  function changed() {
    files = [...(input?.files ?? [])];
    onchange?.(files);
  }

  function clear() {
    if (input) input.value = '';
    files = [];
    onchange?.(files);
  }
</script>

<div data-el="kiste/file-input" class={['relative grid min-w-0', className]}>
  <label
    class={[
      PICKER,
      FIELD_BLOCK,
      PICKER_SURFACE[isInvalid ? 'invalid' : 'field'],
      'justify-start has-[input:focus-visible]:bg-ki-messing-flaeche has-[input:disabled]:cursor-default has-[input:disabled]:bg-ki-papier-tief has-[input:disabled]:text-ki-tinte-leise',
      files.length && 'pr-ki-griff',
    ]}
  >
    <input
      bind:this={input}
      type="file"
      class={VISUALLY_HIDDEN}
      id={id ?? field?.id}
      {multiple}
      accept={photo ? (accept ?? 'image/*') : accept}
      capture={photo ? 'environment' : undefined}
      disabled={isDisabled}
      aria-label={field ? undefined : label}
      aria-describedby={[field?.describedby, isDisabled && reason && `grund-${uid}`].filter(Boolean).join(' ') || undefined}
      aria-invalid={isInvalid || undefined}
      onchange={changed}
    />
    <Icon name={photo ? 'camera' : 'paperclip'} class={PICKER_ICON} />
    <span class={['min-w-0 truncate', !shown && 'text-ki-tinte-leise']}>{shown || empty}</span>
  </label>
  {#if files.length}
    <span class="absolute inset-y-0 right-0 grid place-items-center">
      <CloseButton label={files.length === 1 ? 'Datei entfernen' : 'Dateien entfernen'} onclick={clear} />
    </span>
  {/if}
  {#if isDisabled && reason}<DisabledReason id="grund-{uid}" text={reason} />{/if}
</div>
