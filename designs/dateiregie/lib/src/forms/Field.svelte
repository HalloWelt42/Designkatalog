<script>
  // dateiregie/field - Feld mit Beschriftung und sichtbarer Hilfe (Abschnitt 4 field): Bezeichnung oben
  // (14 px 600 --dr-text-2), darunter das Feld, darunter die Hilfe (13 px Nebentext) und die Meldung bei Fehler.
  // Für Formtabellen mit Bezeichnung links gibt es dateiregie/form-row. Das Feld bekommt über das Snippet
  // id, describedby und invalid; so verweist es auf Hilfe und Meldung. Pflicht und freiwillig stehen als Wort.
  import FieldMessage from './FieldMessage.svelte';
  import { FORM_LABEL, HELP } from './classes.js';

  /**
   * @type {{
   *   label: string, help?: string, error?: string, required?: boolean, optional?: boolean, class?: string,
   *   children: import('svelte').Snippet<[{ id: string, describedby: string | undefined, invalid: boolean }]>
   * }}
   */
  let { label, help, error, required = false, optional = false, class: className = '', children } = $props();
  const uid = $props.id();
  const describedby = $derived([help && uid + '-hilfe', error && uid + '-meldung'].filter(Boolean).join(' ') || undefined);
</script>

<div data-el="dateiregie/field" class={['grid min-w-0 gap-1', className]}>
  <label for="{uid}-feld" class={[FORM_LABEL, 'flex items-baseline gap-2']}>
    {label}
    {#if required}<span class="text-dr-marke font-medium text-dr-text-3">Pflicht</span>{/if}
    {#if optional}<span class="text-dr-marke font-medium text-dr-text-3">freiwillig</span>{/if}
  </label>
  {@render children({ id: uid + '-feld', describedby, invalid: !!error })}
  {#if help}<p id="{uid}-hilfe" class={HELP}>{help}</p>{/if}
  {#if error}<FieldMessage id="{uid}-meldung">{error}</FieldMessage>{/if}
</div>
