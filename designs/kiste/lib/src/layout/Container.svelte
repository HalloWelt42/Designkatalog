<script>
  // kiste/container - Inhaltsbreite der Vorgabe (1.8): anmeldung 420 px, fenster 460, fenster-mittel 640,
  // fenster-breit 920, seite 1180 (.r-breite: breiter wird nur Luft), voll ohne Höchstbreite.
  // Seitenrand aus der Größenleiter (Telefon 16, Tablet 24, Rechner 32); oben und unten bestimmt der Aufrufer.
  /** @type {{ size?: 'anmeldung' | 'fenster' | 'fenster-mittel' | 'fenster-breit' | 'seite' | 'voll', gutter?: boolean,
   *   as?: string, class?: string, children: import('svelte').Snippet }} */
  let { size = 'seite', gutter = true, as = 'div', class: className = '', children } = $props();

  const sizes = {
    anmeldung: 'max-w-[26.25rem]',
    fenster: 'max-w-[28.75rem]',
    'fenster-mittel': 'max-w-[40rem]',
    'fenster-breit': 'max-w-[57.5rem]',
    seite: 'max-w-ki-breite',
    voll: '',
  };
</script>

<svelte:element this={as} data-el="kiste/container" class={['mx-auto w-full min-w-0', gutter && 'px-ki-seitenrand', sizes[size], className]}>
  {@render children()}
</svelte:element>
