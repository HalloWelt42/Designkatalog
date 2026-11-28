<script>
  // strukturblick/field - Feld mit Beschriftung und Hilfe (.ez-angabe, Anmeldung H8): Beschriftung klein und leise
  // über dem Feld, darunter die Hilfe oder die Prüfmeldung (Fehler ersetzt die Hilfe, gültig steht als Abzeichen).
  // Das Feld selbst kommt als Snippet und bekommt id, describedby, invalid und valid, damit Beschriftung, Hilfe und
  // Meldung am Feld hängen. group macht daraus eine Gruppe (fieldset mit legend) für Haken und Wahlgruppen.
  // width: auto (Träger), narrow (9em, .ez-angabe.schmal), wide (wächst ab 14em, .ez-angabe.breit).
  import FieldMessage from './FieldMessage.svelte';
  import { FIELD_LABEL } from './classes.js';

  /**
   * @type {{
   *   label: string, help?: string, error?: string, success?: string, required?: boolean, optional?: boolean,
   *   group?: boolean, width?: 'auto' | 'narrow' | 'wide', id?: string, class?: string,
   *   aside?: import('svelte').Snippet,
   *   children: import('svelte').Snippet<[{ id: string, describedby: string | undefined, invalid: boolean, valid: boolean }]>
   * }}
   */
  let {
    label,
    help,
    error,
    success,
    required = false,
    optional = false,
    group = false,
    width = 'auto',
    id: idProp,
    class: className = '',
    aside,
    children,
  } = $props();

  const uid = $props.id();
  const id = $derived(idProp ?? uid);
  const widths = { auto: '', narrow: 'w-[9em] shrink-0', wide: 'flex-[1_1_14em]' };
  const messageId = $derived(`${id}-meldung`);
  const message = $derived(error || success || help);
  const control = $derived({ id, describedby: message ? messageId : undefined, invalid: !!error, valid: !error && !!success });
</script>

{#snippet title()}
  <span class="inline-flex flex-wrap items-baseline gap-x-2">
    {label}
    {#if required}<span class="text-sb-fehler" aria-hidden="true">*</span><span class="sb-nur-vorleser">Pflichtangabe</span>{/if}
    {#if optional}<span class="font-normal">optional</span>{/if}
  </span>
{/snippet}

{#snippet foot()}
  {#if error}
    <FieldMessage id={messageId} tone="error">{error}</FieldMessage>
  {:else if success}
    <FieldMessage id={messageId} tone="success">{success}</FieldMessage>
  {:else if help}
    <FieldMessage id={messageId} tone="help">{help}</FieldMessage>
  {/if}
{/snippet}

{#if group}
  <fieldset
    data-el="strukturblick/field"
    aria-describedby={control.describedby}
    class={['m-0 flex min-w-0 flex-col gap-1 border-0 p-0', widths[width], className]}
  >
    <legend class={['mb-1 flex w-full items-baseline gap-2 p-0', FIELD_LABEL]}>
      {@render title()}
      {#if aside}<span class="ml-auto font-normal">{@render aside()}</span>{/if}
    </legend>
    {@render children(control)}
    {@render foot()}
  </fieldset>
{:else}
  <div data-el="strukturblick/field" class={['flex min-w-0 flex-col gap-1', widths[width], className]}>
    <span class="flex items-baseline gap-2">
      <label for={id} class={FIELD_LABEL}>{@render title()}</label>
      {#if aside}<span class="ml-auto text-sb-marke text-sb-text-3">{@render aside()}</span>{/if}
    </span>
    {@render children(control)}
    {@render foot()}
  </div>
{/if}
