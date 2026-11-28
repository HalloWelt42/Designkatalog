<script>
  // atelier/file-input - Dateiauswahl (G7): Knopf "Datei wählen" (A1) und dahinter der Name leise, oder als Fläche
  // zum Ablegen (zone) auf --at-feld mit Rand --at-rand. Zieht man Dateien darüber, zeigt die Fläche das Ziel wie der
  // Andockhinweis (B10): Hilfslinienfarbe 25 % ohne inneren Rand, über dem Ziel 45 %. Gewählte Dateien stehen als
  // Chips mit Größe in Chakra Petch und Entfernen. accept prüft die Art und nennt den Grund ("Nur PNG, JPEG oder
  // WebP"); maxSize die Größe. target zeigt den Zustand beim Ziehen fest (ziel 25 %, treffer 45 %). Gesperrt mit Grund als Kurzinfo.
  import Icon from '../foundations/Icon.svelte';
  import Button from '../actions/Button.svelte';
  import Chip from '../display/Chip.svelte';
  import FieldMessage from './FieldMessage.svelte';
  import Reason from '../helpers/Reason.svelte';
  import { sperre } from '../helpers/sperre.js';
  import { TIP_ANCHOR, VISUALLY_HIDDEN } from '../helpers/classes.js';
  import { QUIET } from '../foundations/classes.js';

  /**
   * @type {{
   *   files?: File[], label?: string, accept?: string, acceptLabel?: string, multiple?: boolean, maxSize?: number,
   *   zone?: boolean, target?: 'ziel' | 'treffer', hint?: string, id?: string, error?: string, disabled?: boolean, reason?: string,
   *   onchange?: (files: File[]) => void, class?: string
   * }}
   */
  let {
    files = $bindable([]),
    label = 'Datei wählen',
    accept,
    acceptLabel,
    multiple = false,
    maxSize,
    zone = false,
    target,
    hint = 'Bilder hierher ziehen',
    id,
    error,
    disabled = false,
    reason,
    onchange,
    class: className = '',
  } = $props();

  const uid = $props.id();
  const lock = $derived(sperre(disabled, reason, `grund-${uid}`));
  const noteId = `datei-meldung-${uid}`;
  /** @type {HTMLInputElement | undefined} */
  let picker = $state();
  /** Dateien liegen über dem Ziel */
  let over = $state(false);
  let message = $state('');
  const shownError = $derived(error || message);

  /** @param {number} bytes */
  const groesse = (bytes) =>
    bytes >= 1048576 ? `${(bytes / 1048576).toLocaleString('de-DE', { maximumFractionDigits: 1 })} MB` : `${Math.max(1, Math.round(bytes / 1024)).toLocaleString('de-DE')} KB`;

  /** @param {File} file */
  function passt(file) {
    if (!accept) return true;
    return accept.split(',').some((rule) => {
      const r = rule.trim().toLowerCase();
      return r.startsWith('.') ? file.name.toLowerCase().endsWith(r) : r.endsWith('/*') ? file.type.startsWith(r.slice(0, -1)) : file.type === r;
    });
  }

  /** @param {FileList | File[] | null | undefined} list */
  function take(list) {
    if (lock.on || !list) return;
    const all = [...list];
    const wrong = all.filter((f) => !passt(f));
    const big = maxSize ? all.filter((f) => f.size > maxSize) : [];
    const good = all.filter((f) => passt(f) && (!maxSize || f.size <= maxSize));
    message = wrong.length
      ? `${wrong.map((f) => f.name).join(', ')}: ${acceptLabel ?? 'diese Art geht nicht'}`
      : big.length
        ? `${big.map((f) => f.name).join(', ')}: größer als ${groesse(maxSize ?? 0)}`
        : '';
    if (!good.length) return;
    files = multiple ? [...files, ...good] : good.slice(0, 1);
    onchange?.(files);
  }

  /** @param {File} file */
  function remove(file) {
    files = files.filter((f) => f !== file);
    onchange?.(files);
  }

  /** @param {DragEvent} event */
  function dragover(event) {
    if (lock.on) return;
    event.preventDefault();
    over = true;
  }
  /** @param {DragEvent} event */
  function drop(event) {
    event.preventDefault();
    over = false;
    take(event.dataTransfer?.files);
  }
</script>

<div data-el="atelier/file-input" class={[TIP_ANCHOR, 'grid min-w-0 gap-at-l4', className]}>
  <input
    bind:this={picker}
    {id}
    type="file"
    class={VISUALLY_HIDDEN}
    tabindex="-1"
    aria-hidden="true"
    {accept}
    {multiple}
    onchange={(e) => {
      take(e.currentTarget.files);
      e.currentTarget.value = '';
    }}
  />
  {#if zone}
    <div
      role="group"
      aria-label={label}
      aria-describedby={shownError ? noteId : lock.attrs['aria-describedby']}
      ondragenter={dragover}
      ondragover={dragover}
      ondragleave={() => (over = false)}
      ondrop={drop}
      class={[
        'grid min-w-0 justify-items-center gap-at-l6 border border-at-rand px-at-l12 py-at-l12 text-center',
        over || target === 'treffer'
          ? 'bg-[color-mix(in_srgb,var(--at-hilfslinie)_45%,var(--at-feld))]'
          : target === 'ziel'
            ? 'bg-[color-mix(in_srgb,var(--at-hilfslinie)_25%,var(--at-feld))]'
            : shownError ? 'bg-at-feld-fehler' : 'bg-at-feld',
        lock.on && 'opacity-45',
      ]}
    >
      <Icon name="file-arrow-up" class="text-[calc(1.375rem*var(--at-faktor))] text-at-text-3" />
      <p class={QUIET}>{hint}</p>
      <Button size="sm" icon="folder-open" disabled={lock.on} onclick={() => picker?.click()}>{label}</Button>
    </div>
  {:else}
    <div class="flex min-w-0 flex-wrap items-center gap-x-at-l8 gap-y-at-l4">
      <Button icon="folder-open" disabled={lock.on} aria-describedby={shownError ? noteId : lock.attrs['aria-describedby']} onclick={() => picker?.click()}>{label}</Button>
      {#if !files.length}<span class="text-at-basis text-at-text-3">Keine Datei gewählt</span>{/if}
    </div>
  {/if}
  {#if files.length}
    <ul class="m-0 flex min-w-0 list-none flex-wrap gap-at-l4 p-0" aria-label="Gewählte Dateien">
      {#each files as file (file)}
        <li class="min-w-0"><Chip label={`${file.name} · ${groesse(file.size)}`} icon="file-image" onremove={lock.on ? undefined : () => remove(file)} removeLabel={`${file.name} entfernen`} /></li>
      {/each}
    </ul>
  {/if}
  {#if shownError}<FieldMessage id={noteId} text={shownError} />{/if}
  {#if lock.reason}<Reason id={lock.id} text={lock.reason} />{/if}
</div>
