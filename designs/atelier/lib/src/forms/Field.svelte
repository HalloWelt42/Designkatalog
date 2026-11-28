<script>
  // atelier/field - Feld mit Beschriftung, Hilfe und Meldung (Vorgabe 4 field, E5 .feld im Maß der Werkbank):
  // Beschriftung 12,5 px in --at-text-2 über dem Feld, rechts wahlweise ein Zusatz (Zähler, "optional"), darunter
  // die Hilfe 11 px leise oder die Meldung (FieldMessage). Das Feld kommt als Snippet und bekommt Kennung,
  // aria-describedby und invalid gereicht, damit Beschriftung, Hilfe und Fehler verbunden sind.
  // Gesperrt mit Grund: die Hilfe nennt den Grund, das Feld selbst trägt die Sperre.
  import FieldMessage from './FieldMessage.svelte';
  import { FIELD_STACK, FIELD_HELP, ROW_LABEL } from './classes.js';

  /**
   * @type {{
   *   label: string, help?: string, error?: string, warning?: string, optional?: boolean, id?: string,
   *   as?: 'div' | 'fieldset', class?: string, aside?: import('svelte').Snippet,
   *   children: import('svelte').Snippet<[{ id: string, describedby: string | undefined, invalid: boolean }]>
   * }}
   */
  let { label, help, error, warning, optional = false, id, as = 'div', class: className = '', aside, children } = $props();

  const uid = $props.id();
  const fieldId = $derived(id ?? `feld-${uid}`);
  const noteId = $derived(`hinweis-${uid}`);
  const describedby = $derived(error || warning || help ? noteId : undefined);
</script>

<svelte:element this={as} data-el="atelier/field" class={[FIELD_STACK, as === 'fieldset' && 'm-0 border-0 p-0', className]}>
  <div class="flex min-w-0 items-baseline gap-at-l6">
    {#if as === 'fieldset'}
      <legend class={[ROW_LABEL, 'p-0']}>{label}</legend>
    {:else}
      <label for={fieldId} class={ROW_LABEL}>{label}</label>
    {/if}
    {#if optional}<span class="text-at-einheit text-at-text-3">optional</span>{/if}
    {#if aside}<span class="ml-auto inline-flex items-center gap-at-l4 text-at-einheit whitespace-nowrap text-at-text-3">{@render aside()}</span>{/if}
  </div>
  {@render children({ id: fieldId, describedby, invalid: !!error })}
  {#if error}
    <FieldMessage id={noteId} text={error} />
  {:else if warning}
    <FieldMessage id={noteId} tone="warn" text={warning} />
  {:else if help}
    <p id={noteId} class={FIELD_HELP}>{help}</p>
  {/if}
</svelte:element>
