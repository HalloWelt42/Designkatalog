<script>
  // atelier/prose - Langtext (Vorgabe 4 prose, Hilfetexte der Werkbank): Grundschrift 12,5 px in --at-text-2, Zeilenhöhe
  // 1,5, höchstens 70 Zeichen breit; Absätze mit 12 px Abstand, Zwischentitel 15 und 12,5 px 600 in --at-text, Listen
  // mit Strich, Verweise in Bernstein (unterstrichen beim Überfahren und im Fokus), Code und Tastenkürzel wie im Text.
  // Gestaltet nur den Inhalt (children), keine eigene Fläche.
  /** @type {{ class?: string, children: import('svelte').Snippet }} */
  let { class: className = '', children } = $props();
</script>

<div
  data-el="atelier/prose"
  class={[
    'max-w-[70ch] min-w-0 text-at-basis leading-[1.5] text-at-text-2 at-umbruch',
    '[&_p+p]:mt-at-l12 [&_p+ul]:mt-at-l6 [&_p+ol]:mt-at-l6 [&_ul+p]:mt-at-l12 [&_ol+p]:mt-at-l12',
    '[&_h2]:mt-[calc(1.25rem*var(--at-faktor))] [&_h2]:mb-at-l6 [&_h2]:text-[calc(0.9375rem*var(--at-faktor))] [&_h2]:font-semibold [&_h2]:text-at-text [&_h2:first-child]:mt-0',
    '[&_h3]:mt-at-l12 [&_h3]:mb-at-l4 [&_h3]:font-semibold [&_h3]:text-at-text',
    '[&_ul]:m-0 [&_ul]:list-none [&_ul]:pl-at-l12 [&_ul>li]:relative [&_ul>li]:before:absolute [&_ul>li]:before:-left-at-l12 [&_ul>li]:before:text-at-text-3 [&_ul>li]:before:content-["-"]',
    '[&_ol]:m-0 [&_ol]:pl-[calc(1.25rem*var(--at-faktor))] [&_ol>li]:marker:font-at-zahl [&_ol>li]:marker:text-at-text-3 [&_li+li]:mt-at-l2',
    '[&_strong]:font-semibold [&_strong]:text-at-text',
    '[&_a]:text-at-akzent [&_a]:no-underline [&_a:hover]:underline [&_a:hover]:underline-offset-2 [&_a:focus-visible]:underline [&_a:focus-visible]:bg-transparent',
    '[&_code]:border [&_code]:border-at-rand [&_code]:bg-at-feld [&_code]:px-at-l4 [&_code]:font-at-code [&_code]:text-[0.92em] [&_code]:text-at-text',
    '[&_kbd]:font-at-zahl [&_kbd]:text-at-status [&_kbd]:text-at-text-3',
    className,
  ]}
>
  {@render children()}
</div>
