<script>
  // kiste/field - Feld mit Beschriftung und sichtbarer Hilfe (B3, C3). Beschriftung in Großbuchstaben (winzig 600,
  // gesperrt 0,08em, leise), dahinter wahlweise der Hilfepunkt (help: Satz, onhelp: öffnet die Hilfe). Darunter genau
  // eine Zeile: Fehler vor Deutung vor Hinweis. Im Fokus wird die Beschriftung Messing 700 (statt Messingrand und
  // Schein, 1.15), bei Fehler Ochsenblut 700, und die Eingabe färbt ihren Grund (Context: id, aria-describedby,
  // invalid, disabled). Telefon: Beschriftung über dem Feld, Lücke 8; Rechner: Lücke 4. In einem Formular mit
  // layout side steht die Beschriftung links auf Höhe des Felds (Formular schaltet unter 520 px Breite um).
  // Gesperrt mit reason nennt den Grund unter dem Feld. group setzt die Beschriftung für eine Gruppe (Kästchen, Wahl).
  import HelpDot from '../actions/HelpDot.svelte';
  import DisabledReason from '../actions/DisabledReason.svelte';
  import FieldMessage from './FieldMessage.svelte';
  import { setField, getForm } from './context.js';
  import { LABEL_ROW, LABEL_TEXT, LABEL_FOCUS, LABEL_ERROR } from './classes.js';

  /**
   * @type {{
   *   label: string, id?: string, help?: string, onhelp?: () => void, hint?: string, meaning?: string, error?: string,
   *   disabled?: boolean, reason?: string, group?: boolean, aside?: import('svelte').Snippet, class?: string,
   *   children: import('svelte').Snippet<[{ id: string, describedby: string | undefined, invalid: boolean, labelId: string }]>
   * }}
   */
  let {
    label,
    id,
    help,
    onhelp,
    hint,
    meaning,
    error,
    disabled = false,
    reason,
    group = false,
    aside,
    class: className = '',
    children,
  } = $props();

  const uid = $props.id();
  const form = getForm();
  const fieldId = $derived(id ?? `feld-${uid}`);
  const labelId = `name-${uid}`;
  const messageId = `meldung-${uid}`;
  const reasonId = `grund-${uid}`;
  const message = $derived(
    error ? { tone: 'error', text: error } : meaning ? { tone: 'meaning', text: meaning } : hint ? { tone: 'hint', text: hint } : null,
  );
  const describedby = $derived(
    [message && messageId, disabled && reason && reasonId].filter(Boolean).join(' ') || undefined,
  );
  const side = $derived(form?.layout === 'side');

  setField({
    get id() {
      return fieldId;
    },
    get describedby() {
      return describedby;
    },
    get invalid() {
      return !!error;
    },
    get disabled() {
      return disabled;
    },
    labelId,
  });
</script>

<div
  data-el="kiste/field"
  role={group ? 'group' : undefined}
  aria-labelledby={group ? labelId : undefined}
  class={['group/feld', side ? 'contents' : 'grid min-w-0 content-start gap-ki-feld-luecke', className]}
>
  <div
    class={[
      LABEL_ROW,
      side && 'min-h-ki-griff @max-[32.5rem]:mt-2 @max-[32.5rem]:min-h-0',
    ]}
  >
    {#if group}
      <span id={labelId} class={[LABEL_TEXT, error ? LABEL_ERROR : LABEL_FOCUS]}>{label}</span>
    {:else}
      <label id={labelId} for={fieldId} class={[LABEL_TEXT, error ? LABEL_ERROR : LABEL_FOCUS]}>{label}</label>
    {/if}
    {#if help}<HelpDot label={help} onclick={onhelp} />{/if}
    {#if aside}<span class="ml-auto">{@render aside()}</span>{/if}
  </div>
  <div class="grid min-w-0 gap-1">
    {@render children({ id: fieldId, describedby, invalid: !!error, labelId })}
    {#if message}<FieldMessage id={messageId} tone={message.tone} text={message.text} />{/if}
    {#if disabled && reason}<DisabledReason id={reasonId} text={reason} />{/if}
  </div>
</div>
