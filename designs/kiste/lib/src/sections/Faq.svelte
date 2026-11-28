<script>
  // kiste/faq - Häufige Fragen (Abschnitt 4): Abschnittskopf (section-head) und darunter das Akkordeon aus display
  // (kiste/accordion: Kopfzeile als Knopf mit drehendem Chevron, Fokus als Messingfläche). Jede Antwort steht als
  // Lesetext (content/prose); eigener Inhalt je Frage über das Snippet answer. multiple lässt mehrere offen, open ist
  // bindbar (Kennungen der offenen Fragen).
  import SectionHead from './SectionHead.svelte';
  import Accordion from '../display/Accordion.svelte';
  import Prose from '../content/Prose.svelte';

  /**
   * @typedef {{ id: string, question: string, answer?: string, disabled?: boolean, reason?: string }} Question
   * @type {{ items: Question[], title?: string, eyebrow?: string, lead?: string, multiple?: boolean, open?: string[],
   *   class?: string, answer?: import('svelte').Snippet<[Question]> }}
   */
  let { items, title, eyebrow, lead, multiple = false, open = $bindable([]), class: className = '', answer } = $props();

  const entries = $derived(items.map((q) => ({ id: q.id, title: q.question, disabled: q.disabled, reason: q.reason, question: q })));
</script>

<section data-el="kiste/faq" aria-label={title ?? 'Häufige Fragen'} class={['grid min-w-0 gap-6', className]}>
  {#if title}<SectionHead {title} {eyebrow} {lead} />{/if}
  <Accordion items={entries} {multiple} bind:open>
    {#snippet content(entry)}
      {#if answer}{@render answer(entry.question)}{:else}<Prose><p>{entry.question.answer}</p></Prose>{/if}
    {/snippet}
  </Accordion>
</section>
