<script>
  // mirage/file-input - Dateiauswahl als Ablagefläche: gestrichelter Rand auf grauer Fläche, mintgrüne
  // Symbolkachel (dunkel slate-800), beim Überfahren und Hineinziehen violett. Darunter die gewählten Dateien
  // als Zeilen mit Größe und Schließen-Taste. Prüft Dateityp (accept) und Größe (maxSize) selbst.
  import Icon from '../icons/Icon.svelte';
  import ButtonSpinner from '../actions/ButtonSpinner.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import FieldMessage from './FieldMessage.svelte';
  import { formatBytes, acceptsFile } from './files.js';

  /**
   * @type {{
   *   files?: File[], accept?: string, multiple?: boolean, maxSize?: number, id?: string, hint?: string,
   *   invalid?: boolean, disabled?: boolean, loading?: boolean, describedby?: string,
   *   onchange?: (files: File[]) => void, class?: string
   * }}
   */
  let {
    files = $bindable([]),
    accept,
    multiple = false,
    maxSize,
    id,
    hint,
    invalid = false,
    disabled = false,
    loading = false,
    describedby,
    onchange,
    class: className = '',
  } = $props();

  const uid = $props.id();
  const inputId = $derived(id ?? `${uid}-file`);
  const errorId = `${uid}-error`;

  let dragging = $state(false);
  /** @type {string[]} */
  let rejected = $state([]);
  const inactive = $derived(disabled || loading);

  /** @param {FileList | null | undefined} list */
  function take(list) {
    if (!list || inactive) return;
    const incoming = Array.from(list);
    const problems = [];
    const ok = [];
    for (const file of incoming) {
      if (!acceptsFile(file, accept)) problems.push(`${file.name}: Dateityp nicht erlaubt`);
      else if (maxSize && file.size > maxSize) problems.push(`${file.name}: größer als ${formatBytes(maxSize)}`);
      else ok.push(file);
    }
    rejected = problems;
    if (!ok.length) return;
    files = multiple ? [...files, ...ok] : ok.slice(0, 1);
    onchange?.(files);
  }

  /** @param {number} index */
  function remove(index) {
    files = files.filter((_, i) => i !== index);
    onchange?.(files);
  }

  /** @param {Event & { currentTarget: HTMLInputElement }} event */
  function onInput(event) {
    take(event.currentTarget.files);
    event.currentTarget.value = '';
  }

  /** @param {DragEvent} event */
  function onDrop(event) {
    event.preventDefault();
    dragging = false;
    take(event.dataTransfer?.files);
  }

  /** @param {DragEvent} event */
  function onDragOver(event) {
    event.preventDefault();
    if (!inactive) dragging = true;
  }

  const showError = $derived(invalid || rejected.length > 0);
</script>

<div data-el="mirage/file-input" class={['block w-full', className]}>
  <label
    for={inputId}
    ondragover={onDragOver}
    ondragleave={() => (dragging = false)}
    ondrop={onDrop}
    class={[
      'group flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-6 py-8 text-center transition duration-200',
      'has-focus-visible:ring-2 has-focus-visible:ring-violet-400/70 has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-white dark:has-focus-visible:ring-offset-night',
      inactive ? 'cursor-not-allowed opacity-60' : 'cursor-pointer',
      dragging
        ? 'border-violet-400 bg-violet-100/60 dark:border-violet-400/70 dark:bg-violet-950/50'
        : showError
          ? 'border-red-500/70 bg-gray-100/60 dark:border-red-500/70 dark:bg-mirage'
          : 'border-gray-300 bg-gray-100/60 dark:border-white/15 dark:bg-mirage',
      !inactive && !dragging && 'hover:border-violet-400 hover:bg-violet-100/40 dark:hover:border-violet-400/70 dark:hover:bg-haiti',
    ]}
  >
    <span
      class="grid size-12 place-items-center rounded-xl bg-mint-tile text-gray-800 transition duration-300 will-change-transform group-hover:-translate-y-0.5 dark:bg-slate-800 dark:text-white motion-reduce:group-hover:translate-y-0"
    >
      {#if loading}
        <ButtonSpinner class="size-5" />
      {:else}
        <Icon name="cloud-arrow-up" class="text-lg" />
      {/if}
    </span>
    <span class="text-sm font-medium text-gray-800 dark:text-white">
      {#if loading}
        Wird hochgeladen
      {:else}
        Datei hierher ziehen oder <span class="text-indigo-600 dark:text-indigo-400">auswählen</span>
      {/if}
    </span>
    {#if hint}<span class="text-xs text-gray-500 dark:text-zinc-400">{hint}</span>{/if}
    <input
      type="file"
      id={inputId}
      class="sr-only"
      {accept}
      {multiple}
      disabled={inactive}
      aria-invalid={showError ? 'true' : undefined}
      aria-describedby={[describedby, rejected.length && errorId].filter(Boolean).join(' ') || undefined}
      onchange={onInput}
    />
  </label>

  {#if rejected.length}
    <FieldMessage id={errorId} tone="error" class="mt-3">
      {#each rejected as message, i (i)}<span class="block">{message}</span>{/each}
    </FieldMessage>
  {/if}

  {#if files.length}
    <ul class="mt-3 space-y-2" aria-label="Gewählte Dateien">
      {#each files as file, i (file.name + i)}
        <li class="flex items-center gap-3 rounded-xl bg-white py-2 ps-3 pe-2 ring-1 ring-zinc-200/80 dark:bg-white/5 dark:ring-white/10">
          <span class="grid size-8 shrink-0 place-items-center rounded-lg bg-zinc-100 text-zinc-600 dark:bg-cloud/50 dark:text-zinc-300">
            <Icon name="file-lines" variant="regular" class="text-sm" />
          </span>
          <span class="min-w-0 grow">
            <span class="block truncate text-sm font-medium text-gray-800 dark:text-white">{file.name}</span>
            <span class="block text-xs text-gray-500 tabular-nums dark:text-zinc-400">{formatBytes(file.size)}</span>
          </span>
          <CloseButton size="sm" label="{file.name} entfernen" disabled={inactive} onclick={() => remove(i)} />
        </li>
      {/each}
    </ul>
  {/if}
</div>
