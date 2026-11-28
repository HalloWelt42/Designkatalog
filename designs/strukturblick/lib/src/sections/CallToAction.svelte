<script>
  // strukturblick/cta - Handlungsaufruf (Abschnitt 4, ergänzt): Leiste wie die Aktionsleiste der Werkzeuge (.wz-aktionen)
  // in voller Breite, erhaben auf der Zweitfläche. Links der Satz in --titel mit Akzentsymbol (Überschrift aus content),
  // darunter optional ein Nebensatz, rechts die Knöpfe (Snippet actions, primär zuerst). Nebeneinander ab 40rem Breite
  // des eigenen Felds, darunter stehen die Knöpfe unter dem Satz.
  import Heading from '../content/Heading.svelte';
  import { SURFACE } from '../foundations/classes.js';

  /**
   * @type {{ title: string, text?: string, icon?: string, level?: 2 | 3, class?: string, actions: import('svelte').Snippet }}
   */
  let { title, text, icon, level = 2, class: className = '', actions } = $props();
</script>

<section data-el="strukturblick/cta" aria-label={title} class={['@container min-w-0', className]}>
  <div class={['flex flex-col items-start gap-3 px-4 py-4 @2xl:flex-row @2xl:items-center @2xl:gap-6 @2xl:px-5', SURFACE['flat-2']]}>
    <div class="min-w-0 flex-1">
      <Heading {level} variant="title" {icon}>{title}</Heading>
      {#if text}<p class="m-0 mt-1 max-w-[75ch] text-sb-klein text-sb-text-2">{text}</p>{/if}
    </div>
    <div class="flex flex-wrap items-center gap-2 @2xl:shrink-0">{@render actions()}</div>
  </div>
</section>
