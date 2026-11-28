<script>
  // strukturblick/file-input - Dateiauswahl (Vorgabe G3 .vw-ablagezone, I9 .tz-ablegen, H7): eingelassene Mulde als
  // ständige Einladung mit Symbol, Satz und Knopf "Datei wählen". look zone liegt quer (Rechner), stack steht mittig
  // mit großem Akzentsymbol (Telefon, schmale Spalten). Dateien lassen sich hineinziehen: solange etwas darüber
  // schwebt, zeigt die Mulde einen Akzentrahmen 3 px innen. Gewählte Dateien stehen darunter als Chips mit Größe
  // und lassen sich einzeln entfernen. maxSize weist zu große Dateien mit einer Meldung ab.
  import Icon from '../foundations/Icon.svelte';
  import Button from '../actions/Button.svelte';
  import Chip from '../display/Chip.svelte';
  import FieldMessage from './FieldMessage.svelte';

  /**
   * @type {{
   *   files?: File[], accept?: string, multiple?: boolean, maxSize?: number, look?: 'zone' | 'stack',
   *   title?: string, text?: string, buttonLabel?: string, icon?: string, disabled?: boolean, id?: string,
   *   onfiles?: (files: File[]) => void, class?: string
   * }}
   */
  let {
    files = $bindable([]),
    accept,
    multiple = false,
    maxSize,
    look = 'zone',
    title = 'Datei hierher ziehen',
    text = 'oder wählen; sie bleibt auf diesem Gerät, bis du sie ablegst.',
    buttonLabel = 'Datei wählen',
    icon,
    disabled = false,
    id,
    onfiles,
    class: className = '',
  } = $props();

  const uid = $props.id();
  /** @type {HTMLInputElement | null} */
  let picker = $state(null);
  let over = $state(false);
  let problem = $state('');

  /** @param {number} bytes */
  function size(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024).toLocaleString('de-DE')} KB`;
    return `${(bytes / 1024 / 1024).toLocaleString('de-DE', { maximumFractionDigits: 1 })} MB`;
  }

  /** @param {FileList | File[] | null | undefined} list */
  function take(list) {
    const incoming = [...(list ?? [])];
    if (!incoming.length) return;
    const tooBig = maxSize ? incoming.filter((f) => f.size > maxSize) : [];
    const fitting = incoming.filter((f) => !tooBig.includes(f));
    problem = tooBig.length
      ? `${tooBig.map((f) => f.name).join(', ')} ${tooBig.length === 1 ? 'ist' : 'sind'} größer als ${size(/** @type {number} */ (maxSize))} und ${tooBig.length === 1 ? 'bleibt' : 'bleiben'} draußen.`
      : '';
    if (!fitting.length) return;
    files = multiple ? [...files, ...fitting] : fitting.slice(0, 1);
    onfiles?.(files);
  }

  /** @param {File} file */
  function remove(file) {
    files = files.filter((f) => f !== file);
    onfiles?.(files);
  }

  /** @param {DragEvent} event */
  function ondragover(event) {
    if (disabled || !event.dataTransfer?.types.includes('Files')) return;
    event.preventDefault();
    over = true;
  }

  /** @param {DragEvent} event */
  function ondrop(event) {
    if (disabled) return;
    event.preventDefault();
    over = false;
    take(event.dataTransfer?.files);
  }

  const zoneCls = {
    zone: 'flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3 text-sb-klein',
    stack: 'flex flex-col items-center gap-2 px-3 py-6 text-center text-sb-klein',
  };
</script>

<div data-el="strukturblick/file-input" class={['flex min-w-0 flex-col gap-2', disabled && 'opacity-45', className]}>
  <div
    role="group"
    aria-labelledby="{uid}-titel"
    {ondragover}
    ondragleave={() => (over = false)}
    {ondrop}
    class={[
      'bg-sb-mulde text-sb-text-2',
      zoneCls[look],
      over ? '[box-shadow:var(--sb-vertieft),inset_0_0_0_3px_var(--sb-akzent-flaeche)]' : 'sb-mulde',
    ]}
  >
    {#if look === 'stack'}
      <Icon name={icon ?? 'file-arrow-up'} class="text-sb-kennzahl text-sb-akzent" />
      <strong id="{uid}-titel" class="text-sb-gross font-semibold text-sb-text-1">{over ? 'Loslassen zum Übernehmen' : title}</strong>
      <span>{text}</span>
      <Button icon="folder-open" {disabled} onclick={() => picker?.click()}>{buttonLabel}</Button>
    {:else}
      <Icon name={icon ?? 'cloud-arrow-up'} class={['text-sb-titel', over ? 'text-sb-akzent' : 'text-sb-text-3']} />
      <span class="min-w-0 flex-[1_1_16rem]">
        <strong id="{uid}-titel" class="font-semibold text-sb-text-1">{over ? 'Loslassen zum Übernehmen' : title}</strong>
        {text}
      </span>
      <Button icon="folder-open" class="ml-auto" {disabled} onclick={() => picker?.click()}>{buttonLabel}</Button>
    {/if}
    <input
      bind:this={picker}
      {id}
      type="file"
      class="hidden"
      tabindex="-1"
      {accept}
      {multiple}
      {disabled}
      onchange={(event) => {
        take(event.currentTarget.files);
        event.currentTarget.value = '';
      }}
    />
  </div>
  {#if problem}<FieldMessage tone="error">{problem}</FieldMessage>{/if}
  {#if files.length}
    <ul class="m-0 flex list-none flex-wrap gap-2 p-0" aria-label="Gewählte Dateien">
      {#each files as file (file)}
        <li><Chip icon="file" label="{file.name} · {size(file.size)}" removeLabel="{file.name} entfernen" onremove={() => remove(file)} /></li>
      {/each}
    </ul>
  {/if}
</div>
