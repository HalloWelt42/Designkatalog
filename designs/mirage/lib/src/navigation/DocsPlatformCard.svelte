<script>
  // mirage/docs-platform-card - Karte über der Doku-Navigation (G2): zarter Verlauf zu Violett-100
  // (dunkel Slate zu Indigo), Icon, kleine Überzeile und Name der gelesenen Doku. Beim Überfahren fällt der
  // Inhalt nach unten weg und von oben kommt die Wechselzeile "von Pfeil nach" herein (150 ms).
  import Icon from '../icons/Icon.svelte';
  import { FOCUS_RING } from '../overlays/classes.js';
  import NavArrow from './NavArrow.svelte';

  /**
   * @type {{ href?: string, icon?: string, eyebrow?: string, title: string, from: string, to: string, class?: string }}
   */
  let { href = '#', icon = 'book-open', eyebrow = 'Du liest gerade', title, from, to, class: className = '' } = $props();
</script>

<a
  data-el="mirage/docs-platform-card"
  {href}
  class={['group relative mx-0.5 mb-3 block w-full rounded-xl bg-gradient-to-tl from-transparent to-violet-100 px-3.5 py-4 dark:from-slate-900/30 dark:to-indigo-900/35', FOCUS_RING, className]}
>
  <div class="flex items-center gap-3 transition group-hover:translate-y-3 group-hover:opacity-0 group-focus-visible:translate-y-3 group-focus-visible:opacity-0">
    <span class="grid size-6 shrink-0 place-items-center" aria-hidden="true"><Icon name={icon} class="text-[1.25rem]" /></span>
    <div class="text-left">
      <div class="text-xs opacity-50">{eyebrow}</div>
      <div class="text-sm leading-6">{title}</div>
    </div>
  </div>
  <div class="absolute top-1/2 right-1/2 translate-x-1/2 -translate-y-1/2" aria-hidden="true">
    <div class="flex -translate-y-3 items-center justify-center gap-2 whitespace-nowrap opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
      {from}
      <NavArrow class="size-3" />
      {to}
    </div>
  </div>
  <span class="sr-only">Wechseln von {from} zu {to}</span>
</a>
