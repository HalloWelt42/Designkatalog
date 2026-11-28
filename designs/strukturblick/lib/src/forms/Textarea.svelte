<script>
  // strukturblick/textarea - Textbereich (Vorgabe A5 .ez-frage, Einfügefeld H4): beschreibbare Mulde über die volle
  // Breite, mindestens 2,4 Zeilen hoch, senkrecht ziehbar. size md (Grundschrift), lg (Frage in Titelgröße),
  // mono (Einfügefeld für Daten, Mono klein). Mit maxlength steht ein Zähler darunter rechts.
  // Zustände wie das Feld: Fokus Akzentrahmen außen, Fehler und gültig mit innerer Linie, gesperrt 0,45.
  import { FIELD_STATES, FIELD_DISABLED } from './classes.js';

  /**
   * @type {{
   *   value?: string, id?: string, label?: string, placeholder?: string, rows?: number, maxlength?: number,
   *   size?: 'md' | 'lg', mono?: boolean, invalid?: boolean, valid?: boolean, disabled?: boolean, readonly?: boolean,
   *   describedby?: string, class?: string, [key: string]: any
   * }}
   */
  let {
    value = $bindable(''),
    id,
    label,
    placeholder,
    rows = 3,
    maxlength,
    size = 'md',
    mono = false,
    invalid = false,
    valid = false,
    disabled = false,
    readonly = false,
    describedby,
    class: className = '',
    ...rest
  } = $props();

  const counterId = $derived(id ? `${id}-zaehler` : undefined);
  const state = $derived(invalid ? 'error' : valid ? 'success' : 'idle');
  const sizes = { md: 'text-sb-gross leading-[1.4]', lg: 'text-sb-titel leading-[1.4]' };
</script>

<div data-el="strukturblick/textarea" class={['flex min-w-0 flex-col gap-1', className]}>
  <textarea
    bind:value
    {id}
    {placeholder}
    {rows}
    {maxlength}
    {disabled}
    {readonly}
    aria-label={label}
    aria-invalid={invalid ? 'true' : undefined}
    aria-describedby={[describedby, maxlength && counterId].filter(Boolean).join(' ') || undefined}
    class={[
      'block min-h-[calc(var(--sb-zeile)*2.4)] w-full resize-y appearance-none rounded-none border-0 bg-sb-eingabe px-3 py-2 text-sb-text-1 outline-none placeholder:text-sb-text-3 max-sm:text-[max(1rem,1em)]',
      mono ? 'font-sb-mono text-sb-klein leading-[1.55]' : sizes[size],
      FIELD_STATES[state],
      disabled && FIELD_DISABLED,
    ]}
    {...rest}
  ></textarea>
  {#if maxlength}
    <span id={counterId} class="self-end font-sb-mono text-sb-marke whitespace-nowrap text-sb-text-3">
      {value.length.toLocaleString('de-DE')} von {maxlength.toLocaleString('de-DE')} Zeichen
    </span>
  {/if}
</div>
