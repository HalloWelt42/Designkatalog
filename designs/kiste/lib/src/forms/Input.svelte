<script>
  // kiste/text-input - Eingabefeld (B3 .h-eingabe, C3 .r-eingabe): Telefon 48 hoch mit Innenrand 12/16 und 16 px
  // Schrift, Rechner 34 hoch mit Innenrand 12 und 15 px. size lg: Name eines Eintrags (56 / 44, Titelschrift Titel 2).
  // align end für Zahlen (Tabellenziffern), mono für Codes und Muster, narrow 112 breit. readonly zeigt Papier weich
  // mit leiser Linie, plain den Wert ohne Rahmen (Klartext). Fokus: Feldgrund Messing getönt, nie Ring oder Schein;
  // Fehler: Feldgrund Ochsenblut getönt (aus dem Feld oder invalid). Gesperrt mit Papier tief, Grund im Feld genannt.
  import { getField } from './context.js';
  import { FIELD_BASE, FIELD_SIZE, FIELD_INSET, FIELD_PAD, FIELD_BLOCK, FIELD_NARROW, FIELD_NUMBER, FIELD_MONO, fieldSurface } from './classes.js';

  /**
   * @type {{
   *   value?: string | number, type?: 'text' | 'email' | 'tel' | 'url' | 'password' | 'search' | 'number',
   *   size?: 'md' | 'lg', align?: 'start' | 'end', mono?: boolean, narrow?: boolean, readonly?: boolean, plain?: boolean,
   *   invalid?: boolean, disabled?: boolean, id?: string, element?: HTMLInputElement, class?: string, [key: string]: any
   * }}
   */
  let {
    value = $bindable(''),
    type = 'text',
    size = 'md',
    align = 'start',
    mono = false,
    narrow = false,
    readonly = false,
    plain = false,
    invalid,
    disabled,
    id,
    element = $bindable(),
    class: className = '',
    ...rest
  } = $props();

  const field = getField();
  const isInvalid = $derived(invalid ?? field?.invalid ?? false);
  const isDisabled = $derived(disabled ?? field?.disabled ?? false);
</script>

<input
  bind:this={element}
  bind:value
  data-el="kiste/text-input"
  {type}
  id={id ?? field?.id}
  aria-describedby={field?.describedby}
  aria-invalid={isInvalid || undefined}
  disabled={isDisabled}
  {readonly}
  class={[
    FIELD_BASE,
    FIELD_SIZE[size],
    FIELD_INSET[plain ? 'plain' : 'normal'],
    FIELD_PAD,
    fieldSurface({ invalid: isInvalid, readonly, plain }),
    narrow ? FIELD_NARROW : FIELD_BLOCK,
    align === 'end' && FIELD_NUMBER,
    mono && FIELD_MONO,
    className,
  ]}
  {...rest}
/>
