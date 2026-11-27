<script>
  // mirage/faq-item - aufklappbare Frage (Vorgabe E8), eigenes Aufklappen dieser Gruppe: Raster aus Nummer
  // (28.8 px, hell und leicht), Frage (fett) und Pfeilkreis (36 px). Die ganze Karte ist klickbar; die Frage
  // ist ein Knopf mit aria-expanded. Offen: Ring dunkler, Fläche gray-100 (dunkel gray-900 50 %), Pfeil dreht
  // sich (300 ms), die Antwort klappt in 250 ms auf. Geschlossen färbt Überfahren die Fläche ein.
  import { slide } from 'svelte/transition';
  import { prefersReducedMotion } from '../effects/easing.js';
  import { CHEVRON } from './glyphs.js';

  /**
   * @type {{
   *   number?: string,
   *   question: string,
   *   answer?: string,
   *   open?: boolean,
   *   children?: import('svelte').Snippet
   * }}
   */
  let { number = '', question, answer = '', open = $bindable(false), children } = $props();

  const uid = $props.id();
  const collapse = (node) => slide(node, { duration: prefersReducedMotion() ? 0 : 250 });
</script>

<!-- Die ganze Karte klickt wie in der Vorlage; für Tastatur und Vorleser ist die Frage ein Knopf. -->
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions (die Frage ist der Knopf für Tastatur und Vorleser) -->
<div
  data-el="mirage/faq-item"
  class={[
    'group/faq-card grid cursor-pointer grid-cols-[1.8rem_minmax(0,1fr)_2.5rem] gap-x-3 rounded-2xl px-5 py-5 ring-1 transition-all duration-200 select-none has-focus-visible:ring-2 has-focus-visible:ring-indigo-400/70',
    open
      ? 'bg-gray-100 ring-black/10 dark:bg-gray-900/50 dark:ring-white/20'
      : 'ring-gray-200 hover:bg-gray-100 dark:ring-white/20 dark:hover:bg-gray-900/50',
  ]}
  onclick={() => (open = !open)}
>
  <div class="self-center text-lg font-light text-gray-400" aria-hidden="true">{number}</div>
  <button
    type="button"
    id="{uid}-q"
    class="cursor-pointer self-center text-left font-semibold focus-visible:outline-none"
    aria-expanded={open}
    aria-controls="{uid}-a"
  >
    {question}
  </button>
  <div aria-hidden="true">
    <div
      class={[
        'grid size-9 shrink-0 place-items-center rounded-full transition duration-300',
        open
          ? 'bg-gray-200 dark:bg-gray-900/70'
          : 'bg-gray-100 text-[#767981] group-hover/faq-card:bg-gray-200 dark:bg-gray-900/70 dark:text-gray-400 dark:group-hover/faq-card:bg-gray-900/70',
      ]}
    >
      <div class={['transition-transform duration-300 will-change-transform', open && 'rotate-180']}>
        <svg class="size-6" viewBox={CHEVRON.viewBox} fill="none">
          <path d={CHEVRON.d} stroke="currentColor" stroke-width={CHEVRON.stroke} stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
    </div>
  </div>
  {#if open}
    <div id="{uid}-a" role="region" aria-labelledby="{uid}-q" class="col-start-2 text-gray-600 dark:text-gray-500" transition:collapse>
      {#if children}{@render children()}{:else}<p>{answer}</p>{/if}
    </div>
  {/if}
</div>
