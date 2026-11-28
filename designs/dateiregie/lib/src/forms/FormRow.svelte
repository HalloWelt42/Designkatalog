<script>
  // dateiregie/form-row - Zeile der Formtabelle (Vorgabe C1): Bezeichnung (.bez, 14 px 600 --dr-text-2) und Feld.
  // Bei echten Feldern ist die Bezeichnung label for, sonst span (Gruppe aus Kacheln oder Knöpfen, labelAs="span").
  // top richtet die Bezeichnung oben bündig aus (8 px, mehrzeilige Felder); help steht sichtbar unter dem Feld,
  // error als Meldung darunter. full lässt den Inhalt über beide Spalten laufen (Hinweis, Sammelfehler).
  // Das Feld bekommt über das Snippet id, describedby und invalid.
  import FieldMessage from './FieldMessage.svelte';
  import { FORM_LABEL, HELP } from './classes.js';

  /**
   * @type {{
   *   label?: string, labelAs?: 'label' | 'span', top?: boolean, help?: string, error?: string, full?: boolean,
   *   class?: string, children: import('svelte').Snippet<[{ id: string, describedby: string | undefined, invalid: boolean }]>
   * }}
   */
  let { label, labelAs = 'label', top = false, help, error, full = false, class: className = '', children } = $props();
  const uid = $props.id();
  const describedby = $derived([help && uid + '-hilfe', error && uid + '-meldung'].filter(Boolean).join(' ') || undefined);
  const slot = $derived({ id: uid + '-feld', describedby, invalid: !!error });
</script>

{#if full}
  <div data-el="dateiregie/form-row" class={['col-span-full min-w-0', className]}>{@render children(slot)}</div>
{:else}
  <div data-el="dateiregie/form-row" class={['col-span-full grid grid-cols-subgrid items-center gap-y-1', className]}>
    {#if labelAs === 'label'}
      <label id="{uid}-bez" for="{uid}-feld" class={[FORM_LABEL, 'min-w-0', top && '@xs:self-start @xs:pt-2']}>{label}</label>
    {:else}
      <span id="{uid}-bez" class={[FORM_LABEL, 'min-w-0', top && '@xs:self-start @xs:pt-2']}>{label}</span>
    {/if}
    <div class="grid min-w-0 gap-1" role={labelAs === 'span' ? 'group' : undefined} aria-labelledby={labelAs === 'span' ? uid + '-bez' : undefined}>
      {@render children(slot)}
      {#if help}<p id="{uid}-hilfe" class={HELP}>{help}</p>{/if}
      {#if error}<FieldMessage id="{uid}-meldung">{error}</FieldMessage>{/if}
    </div>
  </div>
{/if}
