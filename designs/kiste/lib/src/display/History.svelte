<script>
  // kiste/history - Verlauf (B20, C24): wer, wann, was in klarer Sprache ("1 Tab verbraucht, 89 übrig"). Eine Kennung,
  // zwei Fassungen nach der eigenen Breite: schmal Zeit und Person in Mono winzig oben, Satz darunter (Handy); ab 32rem
  // Feldbreite drei Spalten Zeit (112 px, Mono), Satz, Person (Rechner). Gestrichelte Linie zwischen den Zeilen.
  // Ein Pfeil im Satz (from, to) steht klein und leise als fa-arrow-right-long.
  import Icon from '../foundations/Icon.svelte';

  /**
   * @type {{ items: { when: string, who?: string, text: string, from?: string, to?: string, datetime?: string }[],
   *   label?: string, class?: string }}
   */
  let { items = [], label = 'Verlauf', class: className = '' } = $props();
</script>

<div data-el="kiste/history" class={['@container min-w-0', className]}>
  <ol aria-label={label} class="m-0 grid list-none p-0">
    {#each items as item, i (item.when + i)}
      <li class="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3 gap-y-0.5 border-b border-dashed border-ki-papier-linie py-3 last:border-b-0 @min-[32rem]:grid-cols-[7rem_minmax(0,1fr)_auto] @min-[32rem]:gap-x-4 @min-[32rem]:py-2">
        <time datetime={item.datetime} class="col-start-1 row-start-1 font-ki-code text-ki-winzig whitespace-nowrap text-ki-tinte-leise @min-[32rem]:text-ki-klein">{item.when}</time>
        {#if item.who}<span class="col-start-2 row-start-1 font-ki-code text-ki-winzig whitespace-nowrap text-ki-tinte-leise @min-[32rem]:col-start-3 @min-[32rem]:text-ki-klein">{item.who}</span>{/if}
        <p class="col-span-2 row-start-2 min-w-0 ki-umbruch @min-[32rem]:col-span-1 @min-[32rem]:col-start-2 @min-[32rem]:row-start-1">
          {item.text}{#if item.from && item.to}{' '}<span class="whitespace-nowrap">{item.from}<Icon name="arrow-right-long" class="mx-1 text-ki-winzig text-ki-tinte-leise" />{item.to}</span>{/if}
        </p>
      </li>
    {/each}
  </ol>
</div>
