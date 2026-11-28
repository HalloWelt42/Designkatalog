<script>
  // dateiregie/check-label - Haken mit Beschriftung (Vorgabe A5 .schalter): Haken und Wort in einer Zeile 28 px,
  // Lücke 8 px, 14 px; die ganze Beschriftung ist Klickfläche. Fokus färbt die Beschriftung (weicher Akzent,
  // Schrift Akzent), kein Ring. help steht als kleiner Satz darunter. Gesperrt: leise Schrift, Haken Deckkraft 0,5.
  import Checkbox from './Checkbox.svelte';
  import { CHOICE_LABEL, HELP } from './classes.js';

  /**
   * @type {{
   *   checked?: boolean, indeterminate?: boolean, disabled?: boolean, help?: string,
   *   onchange?: (checked: boolean, event: Event) => void, class?: string, children: import('svelte').Snippet, [key: string]: any
   * }}
   */
  let { checked = $bindable(false), indeterminate = $bindable(false), disabled = false, help, onchange, class: className = '', children, ...rest } = $props();
  const uid = $props.id();
</script>

<span data-el="dateiregie/check-label" class={['inline-grid gap-0.5', className]}>
  <label class={[CHOICE_LABEL, 'whitespace-nowrap']}>
    <Checkbox bind:checked bind:indeterminate {disabled} {onchange} aria-describedby={help ? `${uid}-hilfe` : undefined} {...rest} />
    <span>{@render children()}</span>
  </label>
  {#if help}<span id="{uid}-hilfe" class={[HELP, 'pl-[1.625rem]']}>{help}</span>{/if}
</span>
