<script>
  // atelier/form-table - Formularaufbau als dichte Formtabelle der Tafeln (A6, B13 .d-felder, G3): Zeilen mit 4 px
  // Lücke, eine gemeinsame Spalte für alle Beschriftungen (regler 78 px, dialog 96 px, breit 140 px, mal Faktor),
  // Abschnitte mit Kopfzeile (B3 .kopfzeile) und Linie (A11 .p-abschnitt). Ist das Feld schmal, stehen die
  // Beschriftungen über den Feldern (Containerabfrage, nicht Fenster). Mit onsubmit ein Formular: Enter in einem
  // Feld schickt ab, der Fuß (Snippet footer) trägt Abbrechen und den Hauptknopf zuletzt.
  import { HEADLINE } from '../foundations/classes.js';
  import { TABLE_LABEL_WIDTH } from './classes.js';

  /**
   * @type {{
   *   title?: string, labelWidth?: 'regler' | 'dialog' | 'breit', line?: boolean, gap?: 'dicht' | 'dialog',
   *   onsubmit?: (event: SubmitEvent) => void, class?: string,
   *   children: import('svelte').Snippet, footer?: import('svelte').Snippet
   * }}
   */
  let { title, labelWidth = 'regler', line = false, gap = 'dicht', onsubmit, class: className = '', children, footer } = $props();

  const uid = $props.id();
  const gaps = { dicht: 'gap-at-l4', dialog: 'gap-at-l6' };

  /** @param {SubmitEvent} event */
  function submit(event) {
    event.preventDefault();
    onsubmit?.(event);
  }
</script>

<svelte:element
  this={onsubmit ? 'form' : 'section'}
  data-el="atelier/form-table"
  aria-labelledby={title ? `formtitel-${uid}` : undefined}
  novalidate={onsubmit ? true : undefined}
  onsubmit={onsubmit ? submit : undefined}
  class={['@container grid min-w-0 content-start', gaps[gap], TABLE_LABEL_WIDTH[labelWidth], line && 'mt-at-l4 border-t border-at-rand-stark pt-at-l6', className]}
>
  {#if title}<h4 id={`formtitel-${uid}`} class={[HEADLINE, 'pt-at-l2']}>{title}</h4>{/if}
  {@render children()}
  {#if footer}<div class="mt-at-l4 flex flex-wrap justify-end gap-at-l6">{@render footer()}</div>{/if}
</svelte:element>
