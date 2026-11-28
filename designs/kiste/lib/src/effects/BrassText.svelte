<script>
  // kiste/brass-text - Messingschrift (Abschnitt 4, Ersatz der Verlaufsschrift): ein Wort oder eine Zeile in der
  // Titelschrift Fraunces mit Achsen, Farbe --ki-messing-schrift (lesbar auf Papier in beiden Themen), ohne Verlauf
  // und ohne Schein. Gewicht normal (400), medium (500) oder semibold (600); Größe und Zeilenhöhe erbt sie.
  /** @type {{ weight?: 'normal' | 'medium' | 'semibold', as?: string, class?: string, children: import('svelte').Snippet }} */
  let { weight = 'normal', as = 'span', class: className = '', children } = $props();

  const WEIGHTS = { normal: 'font-normal', medium: 'font-medium', semibold: 'font-semibold' };
</script>

<svelte:element this={as} data-el="kiste/brass-text" class={['ki-titelschrift text-ki-messing-schrift', WEIGHTS[weight], className]}>
  {@render children()}
</svelte:element>
