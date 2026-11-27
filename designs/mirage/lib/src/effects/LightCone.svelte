<script>
  // mirage/light-cone - gedrehter Lichtkegel (Vorgabe D6): Streifen 480 x 120 px, oben weiß 50 % nach unten
  // transparent, seitlich ab 70 % ausgeblendet, um 45 Grad gedreht. Dunkel kaum sichtbar (slate-500 5 %).
  // class setzt Lage und Ebene; Standard ist die Lage im Startseiten-Kopf.
  /** @type {{ class?: string }} */
  let { class: placement = 'top-25 -left-30 -z-17' } = $props();
</script>

<div data-el="mirage/light-cone" class={['pointer-events-none absolute rotate-45', placement]} aria-hidden="true">
  <div class="h-30 w-120 bg-gradient-to-b from-white/50 to-transparent mask-x-from-70% dark:from-slate-500/5"></div>
</div>
