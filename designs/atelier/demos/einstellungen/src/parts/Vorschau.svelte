<script>
  // Vorschau des Erscheinungsbilds: je Thema ein kleines Fenster der Werkbank (Leiste, Seitenleiste, Zeilen, Knopf)
  // in seinen echten Marken (Teilbaum .at-hell und .at-dunkel), System halb und halb. Das gewählte trägt --at-wahl
  // unter dem Namen. Reine Anzeige; gewählt wird im Segment darüber.
  import { Icon } from '@designkatalog/atelier';

  /** @type {{ wert: string }} */
  let { wert } = $props();

  const KACHELN = [
    { value: 'light', label: 'Hell', teile: ['at-hell'] },
    { value: 'dark', label: 'Dunkel', teile: ['at-dunkel'] },
    { value: 'system', label: 'System', teile: ['at-hell', 'at-dunkel'] },
  ];
</script>

<div data-el="atelier/einstellungen-vorschau" class="grid grid-cols-3 gap-at-l12" aria-hidden="true">
  {#each KACHELN as k (k.value)}
    {@const an = k.value === wert}
    <div class="grid min-w-0 gap-at-l4">
      <div class="flex aspect-[16/10] overflow-hidden rounded-at-r2 border border-at-rand">
        {#each k.teile as teil (teil)}
          <div class={[teil, 'flex min-w-0 flex-1 flex-col bg-at-grund']}>
            <div class="h-[14%] bg-at-leiste shadow-[0_1px_0_var(--at-rand)]"></div>
            <div class="flex min-h-0 flex-1">
              <div class="w-[22%] bg-at-feld shadow-[1px_0_0_var(--at-rand)]">
                <div class="mx-[12%] mt-[18%] h-[7%] bg-at-wahl"></div>
                <div class="mx-[12%] mt-[10%] h-[5%] bg-at-hover"></div>
                <div class="mx-[12%] mt-[10%] h-[5%] bg-at-hover"></div>
              </div>
              <div class="flex min-w-0 flex-1 flex-col gap-[8%] bg-at-flaeche p-[8%]">
                <div class="h-[8%] w-3/4 bg-at-text-3"></div>
                <div class="h-[6%] w-full bg-at-rand-stark"></div>
                <div class="h-[6%] w-5/6 bg-at-rand-stark"></div>
                <div class="mt-auto h-[14%] w-[38%] self-end rounded-at-r1 bg-at-akzent-flaeche"></div>
              </div>
            </div>
          </div>
        {/each}
      </div>
      <span class={['inline-flex items-center justify-center gap-at-l4 py-at-l1', an ? 'bg-at-wahl font-semibold text-at-text' : 'text-at-text-2']}>
        {#if an}<Icon name="check" />{/if}{k.label}
      </span>
    </div>
  {/each}
</div>
