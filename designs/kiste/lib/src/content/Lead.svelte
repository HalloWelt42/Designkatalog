<script>
  // kiste/lead - Einleitung (.h-titelblock-unter, .r-titelunter): Satz unter dem Titel in Schrift groß, --ki-tinte-leise,
  // höchstens 60 Zeichen breit; fett Gesetztes (Zahlen) in --ki-tinte-weich 600.
  /** @type {{ class?: string, children: import('svelte').Snippet }} */
  let { class: className = '', children } = $props();
</script>

<p data-el="kiste/lead" class={['m-0 max-w-[60ch] text-ki-gross text-ki-tinte-leise [&_b]:font-semibold [&_b]:text-ki-tinte-weich [&_strong]:font-semibold [&_strong]:text-ki-tinte-weich', className]}>
  {@render children()}
</p>
