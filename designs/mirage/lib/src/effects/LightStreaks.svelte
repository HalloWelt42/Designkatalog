<script>
  // mirage/light-streaks - drei schräge, weich gezeichnete Lichtstreifen hinter dem Inhalt einer Karte
  // (Werbekarte der Seitenleiste): ein weißer Streifen und zwei farbige (Himmel, Violett), um 30 Grad gedreht.
  // Die Karte braucht relative z-0 overflow-hidden.
  /** @type {{ class?: string }} */
  let { class: className = '' } = $props();
</script>

<div data-el="mirage/light-streaks" class={['pointer-events-none absolute inset-0 -z-5', className]} aria-hidden="true">
  <div class="absolute top-5 -right-10 z-1">
    <div class="h-5 w-36 rotate-30 rounded-full bg-white/80 blur-md dark:bg-white/5"></div>
  </div>
  <div class="absolute top-5 -right-20 z-0">
    <div class="h-15 w-36 rotate-30 rounded-full bg-sky-300 blur-xl dark:bg-sky-500/30"></div>
  </div>
  <div class="absolute -top-10 -right-5 z-0">
    <div class="h-15 w-36 rotate-30 rounded-full bg-violet-300 blur-xl dark:bg-violet-400/30"></div>
  </div>
</div>
