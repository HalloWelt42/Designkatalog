<script>
  // atelier/form-row - Feldzeile der Tafeln und Dialoge (A6 .be-zeile zwei): Beschriftung links in fester Spalte
  // (78 px, in einer Formtabelle die Spalte der Tabelle), Feld rechts. Die Beschriftung bricht als Ganzes um, statt
  // abgeschnitten zu werden ("Automatisch wählen"); im schmalen Feld steht sie über dem Feld (Containerabfrage).
  // Hilfe und Meldung stehen unter dem Feld in der rechten Spalte. Das Feld kommt als Snippet mit Kennung,
  // aria-describedby und invalid. cols wählt die Spalten je Ort (zwei, dialog). Ohne for (group) ist die Zeile eine
  // benannte Gruppe für mehrere Felder (Lage X und Y).
  import FieldMessage from './FieldMessage.svelte';
  import { ROW_BASE, ROW_COLS, ROW_NARROW, ROW_LABEL, FIELD_HELP } from './classes.js';

  /**
   * @type {{
   *   label: string, help?: string, error?: string, group?: boolean, cols?: 'zwei' | 'dialog', id?: string, align?: 'center' | 'start',
   *   class?: string, children: import('svelte').Snippet<[{ id: string, describedby: string | undefined, invalid: boolean }]>
   * }}
   */
  let { label, help, error, group = false, cols = 'zwei', id, align = 'center', class: className = '', children } = $props();

  const uid = $props.id();
  const fieldId = $derived(id ?? `zeile-${uid}`);
  const labelId = $derived(`beschriftung-${uid}`);
  const noteId = $derived(`hinweis-${uid}`);
  const describedby = $derived(error || help ? noteId : undefined);
  const colsCls = { zwei: ROW_COLS.zwei, dialog: 'grid-cols-[calc(6rem*var(--at-faktor))_minmax(0,1fr)]' };
  const narrowCls = { zwei: ROW_NARROW.zwei, dialog: '@max-[16rem]:grid-cols-1' };
</script>

<div
  data-el="atelier/form-row"
  role={group ? 'group' : undefined}
  aria-labelledby={group ? labelId : undefined}
  class={[ROW_BASE, colsCls[cols], narrowCls[cols], align === 'start' && 'items-start', className]}
>
  {#if group}
    <span id={labelId} class={[ROW_LABEL, align === 'start' && 'pt-at-l3']}>{label}</span>
  {:else}
    <label id={labelId} for={fieldId} class={[ROW_LABEL, align === 'start' && 'pt-at-l3']}>{label}</label>
  {/if}
  <div class="grid min-w-0 gap-at-l2">
    <div class="flex min-w-0 flex-wrap items-center gap-x-at-l6 gap-y-at-l2">
      {@render children({ id: fieldId, describedby, invalid: !!error })}
    </div>
    {#if error}
      <FieldMessage id={noteId} text={error} />
    {:else if help}
      <p id={noteId} class={FIELD_HELP}>{help}</p>
    {/if}
  </div>
</div>
