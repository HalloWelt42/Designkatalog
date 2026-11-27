<script>
  // mirage/faq-section - Fragen-Abschnitt (Vorgabe 5.5 Block 9): Titel 30 px zentriert (fällt 10 px herein,
  // 0.7 s, easeOut), darunter die Fragen untereinander mit 16 px Abstand, höchstens 672 px breit; sie gleiten
  // beim Hereinrollen gestaffelt 50 px von links ein (0.7 s, circOut, 0.1 s). Nummern 01, 02 ... automatisch.
  import { reveal } from '../effects/reveal.js';
  import FaqItem from './FaqItem.svelte';

  /**
   * @type {{
   *   title: string,
   *   items: Array<{ question: string, answer: string, open?: boolean }>,
   *   class?: string
   * }}
   */
  let { title, items, class: className = 'mt-24 pb-24' } = $props();

  const uid = $props.id();
  const headingId = `${uid}-title`;
  const pad = (n) => String(n).padStart(2, '0');
</script>

<section data-el="mirage/faq-section" class={className} aria-labelledby={headingId}>
  <h2 id={headingId} class="text-center text-3xl font-semibold" use:reveal={{ y: -10, duration: 0.7, ease: 'easeOut' }}>{title}</h2>
  <div
    class="mx-auto flex w-full max-w-2xl flex-col items-center gap-4 pt-10"
    use:reveal={{ targets: 'children', x: -50, duration: 0.7, ease: 'circOut', stagger: 0.1 }}
  >
    {#each items as item, i (item.question)}
      <div class="w-full">
        <FaqItem number={pad(i + 1)} question={item.question} answer={item.answer} open={item.open ?? false} />
      </div>
    {/each}
  </div>
</section>
