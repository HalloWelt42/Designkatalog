<script>
  // dateiregie/panel-row - Tafeln nebeneinander (Vorgabe B8 .tafeln): links die Tafel von Hand (1,15 Teile), rechts
  // die Leitstelle als zweite Option (0,85 Teile), Lücke 12 px, beide gleich hoch. alone gibt der einzigen Tafel die
  // ganze Breite (ohne Leitstelle). Ist das Feld schmaler als 45rem, stehen die Tafeln untereinander (Containerabfrage).
  /** @type {{ alone?: boolean, class?: string, children: import('svelte').Snippet }} */
  let { alone = false, class: className = '', children } = $props();
</script>

<div data-el="dateiregie/panel-row" class={['@container min-w-0', className]}>
  <div class={['grid items-stretch gap-3', alone ? 'grid-cols-1' : 'grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] @max-[45rem]:grid-cols-1']}>
    {@render children()}
  </div>
</div>
