<script>
  // dateiregie/faq - Häufige Fragen (Abschnitt 4, ergänzt): Akkordeon (display/accordion) in einer Tafel, Frage 16 px
  // 600 als Kopf 44 px mit Pfeil, Antwort darunter 14 px Nebentext, ohne Bewegung; mehrere Antworten dürfen offen
  // sein (open bindbar). Darüber der Kopf des Abschnitts.
  import Accordion from '../display/Accordion.svelte';
  import SectionHead from './SectionHead.svelte';

  /**
   * @typedef {{ id: string, question: string, answer: string }} Entry
   * @type {{ items: Entry[], open?: string[], multiple?: boolean, eyebrow?: string, title?: string, lead?: string,
   *   icon?: string, class?: string }}
   */
  let { items, open = $bindable([]), multiple = true, eyebrow, title, lead, icon, class: className = '' } = $props();

  const uid = $props.id();
  const headingId = `fragen-${uid}`;
  const entries = $derived(items.map((e) => ({ id: e.id, title: e.question, text: e.answer })));
</script>

<section data-el="dateiregie/faq" aria-labelledby={title ? headingId : undefined} class={['min-w-0', className]}>
  <SectionHead {eyebrow} {icon} {title} {lead} id={headingId} />
  <Accordion items={entries} bind:open {multiple} size="gross" headingLevel={title ? 3 : 2} />
</section>
