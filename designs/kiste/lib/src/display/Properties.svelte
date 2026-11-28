<script>
  // kiste/properties - Eigenschaften (B20, C24): Begriffsliste der Werte eines Eintrags. Schlüssel klein in Mono
  // Großbuchstaben (mindestens 96 px, 38 %), Wert blau 600 (--ki-wert), errechneter Wert in --ki-wert-errechnet (ruhiges Blau,
  // Entscheidung zu Frage 11) mit dem Zusatz "errechnet" kursiv, Herkunft (Quelle, KI, Produkt) leise darunter; gestrichelte Linie zwischen den
  // Zeilen, ohne Hover. Werte brechen um (overflow-wrap anywhere), nichts rollt seitlich.
  import { PROPERTY_ROW } from './classes.js';

  /**
   * @type {{ items: { key: string, value: string, computed?: boolean, note?: string }[], label?: string, class?: string }}
   */
  let { items = [], label, class: className = '' } = $props();
</script>

<dl data-el="kiste/properties" aria-label={label} class={['m-0 grid min-w-0 @container', className]}>
  {#each items as item, i (item.key + i)}
    <div class={PROPERTY_ROW}>
      <dt class="font-ki-code text-ki-winzig tracking-[0.06em] uppercase text-ki-tinte-leise">{item.key}</dt>
      <dd class={['m-0 ki-umbruch font-semibold', item.computed ? 'text-ki-wert-errechnet' : 'text-ki-wert']}>
        {item.value}
        {#if item.computed}<small class="ml-1 text-ki-klein font-normal italic text-ki-tinte-leise">errechnet</small>{/if}
        {#if item.note}<small class="block text-ki-klein font-normal text-ki-tinte-leise">{item.note}</small>{/if}
      </dd>
    </div>
  {/each}
</dl>
