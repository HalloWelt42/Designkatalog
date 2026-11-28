<script>
  // dateiregie/glow-tint - Hervorhebung statt Leuchten (Abschnitt 4, glow: dem flachen Stil fremd). Ersatz ohne Ring
  // und ohne Schein: eine Leuchte (A7) in der Bedeutungsfarbe vorn und eine weich getönte, deckende Fläche (Regel 1.5);
  // mit art die Tönung der Dateiart (14 %, wie die gewählte Endungskachel) und das Artsymbol statt der Leuchte.
  // Die Form der Leuchte spricht mit (Kreis gut, Dreieck Warnung, Raute Fehler). Fokus und Wahl bleiben Fläche und Schrift.
  import StatusLight from '../display/StatusLight.svelte';
  import Icon from '../foundations/Icon.svelte';
  import { ART_BY_ID, ART_TEXT, ART_TINT_STRONG } from '../foundations/arten.js';

  /**
   * @type {{ tone?: 'gut' | 'warn' | 'fehler' | 'info', art?: import('../foundations/arten.js').Art,
   *   label?: string, as?: string, class?: string, children: import('svelte').Snippet }}
   */
  let { tone = 'gut', art, label, as = 'div', class: className = '', children } = $props();

  const TINT = {
    gut: 'bg-dr-gut-weich',
    warn: 'bg-dr-warn-weich',
    fehler: 'bg-dr-gefahr-weich',
    info: 'bg-dr-info-weich',
  };
</script>

<svelte:element
  this={as}
  data-el="dateiregie/glow-tint"
  data-art={art}
  aria-label={label}
  class={['grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 rounded-dr-r2 px-3 py-2 text-dr-klein text-dr-text', art ? ART_TINT_STRONG : TINT[tone], className]}
>
  {#if art}
    <Icon name={(ART_BY_ID[art] ?? ART_BY_ID.sonst).icon} class={['w-[0.9rem] text-center', ART_TEXT]} />
  {:else}
    <StatusLight {tone} />
  {/if}
  <span class="min-w-0 dr-umbruch">{@render children()}</span>
</svelte:element>
