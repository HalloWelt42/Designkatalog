<script>
  // strukturblick/faq - Häufige Fragen (Abschnitt 4, ergänzt): Akkordeon (display) in einer Tafel (Karte, .vw-tafel).
  // Je Frage ein Kopf, die Antwort darunter klein im Nebentext, ohne Bewegung. Mehrere offen erlaubt (multiple),
  // offene Fragen bindbar (open). Unter der Tafel optional ein Fuß (Snippet footer, etwa ein Verweis zur Hilfe).
  import Accordion from '../display/Accordion.svelte';
  import Card from '../display/Card.svelte';
  import SectionHead from './SectionHead.svelte';

  /**
   * @typedef {{ id: string, question: string, answer: string, disabled?: boolean }} Item
   * @type {{ items: Item[], open?: string[], multiple?: boolean, eyebrow?: string, title?: string, lead?: string, icon?: string,
   *   class?: string, footer?: import('svelte').Snippet }}
   */
  let { items, open = $bindable([]), multiple = true, eyebrow, title, lead, icon, class: className = '', footer } = $props();

  const uid = $props.id();
  const headingId = `fragen-${uid}`;
  const heads = $derived(items.map((q) => ({ id: q.id, title: q.question, disabled: q.disabled })));
  const answers = $derived(new Map(items.map((q) => [q.id, q.answer])));
</script>

<section data-el="strukturblick/faq" aria-labelledby={title ? headingId : undefined} class={['min-w-0', className]}>
  <SectionHead {eyebrow} {title} {lead} {icon} id={headingId} />
  <!-- eigene Hülle: die Karte nimmt h-full und liefe sonst über den Kopf hinaus -->
  <div class="min-w-0">
    <Card as="div" {footer}>
      <Accordion items={heads} bind:open {multiple} size="gross">
        {#snippet panel(item)}
          <p class="m-0 max-w-[75ch] py-2.5 pr-3 pl-[1.875rem] text-sb-klein leading-[1.5] text-sb-text-2">{answers.get(item.id)}</p>
        {/snippet}
      </Accordion>
    </Card>
  </div>
</section>
