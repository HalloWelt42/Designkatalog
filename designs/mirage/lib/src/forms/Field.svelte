<script>
  // mirage/field - Feld mit Beschriftung, Beschreibung und Meldung (Vorgabe E4, Aufbau der UI-Bibliothek):
  // Beschriftung 14 px mittel, 12 px Abstand zum Feld (mit Beschreibung 8 px, Beschreibung dann 12 px),
  // Fehler 12 px darunter. Das Feld kommt als Snippet und bekommt id, describedby, invalid, valid und disabled.
  import FieldMessage from './FieldMessage.svelte';
  import { LABEL, DESCRIPTION } from './classes.js';

  /**
   * @typedef {{ id: string, describedby: string | undefined, invalid: boolean, valid: boolean, disabled: boolean }} FieldContext
   * @type {{
   *   label?: string, description?: string, error?: string, success?: string, required?: boolean,
   *   disabled?: boolean, id?: string, class?: string, children: import('svelte').Snippet<[FieldContext]>
   * }}
   */
  let { label, description, error, success, required = false, disabled = false, id, class: className = '', children } = $props();

  const uid = $props.id();
  const controlId = $derived(id ?? `${uid}-control`);
  const descriptionId = `${uid}-description`;
  const messageId = `${uid}-message`;
  const describedby = $derived([description && descriptionId, (error || success) && messageId].filter(Boolean).join(' ') || undefined);
  const context = $derived({ id: controlId, describedby, invalid: !!error, valid: !error && !!success, disabled });
</script>

<div data-el="mirage/field" class={['block min-w-0', className]}>
  {#if label}
    <label for={controlId} class={[LABEL, description ? 'mb-2' : 'mb-3', disabled && 'opacity-50']}>
      {label}
      {#if required}<span class="ms-0.5 text-red-500 dark:text-red-400" aria-hidden="true">*</span>{/if}
    </label>
  {/if}
  {#if description}
    <p id={descriptionId} class={[DESCRIPTION, 'mb-3', disabled && 'opacity-50']}>{description}</p>
  {/if}
  {@render children(context)}
  {#if error}
    <FieldMessage id={messageId} tone="error" class="mt-3">{error}</FieldMessage>
  {:else if success}
    <FieldMessage id={messageId} tone="success" class="mt-3">{success}</FieldMessage>
  {/if}
</div>
