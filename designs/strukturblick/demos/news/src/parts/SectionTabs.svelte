<script>
  // Ressortleiste am Telefon und Tablet: Titelseite und die Ressorts als rollende Segmentwahl ohne Leiste, der
  // gewählte Teil leuchtet im Akzent. Wählen wechselt die Ansicht über die Adresse.
  import { Segmented } from '@designkatalog/strukturblick';
  import { route, href, navigate } from '../lib/router.svelte.js';
  import { mode } from '../lib/screen.svelte.js';
  import { sections, sectionInfoOf } from '../stories.js';

  const options = [{ value: '', label: 'Titelseite', icon: 'newspaper' }, ...sections.map((name) => ({ value: name, label: name, icon: sectionInfoOf(name).icon }))];
  const value = $derived(route.page === 'ressort' ? route.id : route.page === 'start' ? '' : '-');
</script>

<div data-el="strukturblick/news-section-tabs" class="flex min-w-0 bg-sb-panel-2 px-2 py-1.5 sb-linie-unten">
  <Segmented
    {options}
    {value}
    label="Ressorts"
    size={mode() === 'phone' ? 'lg' : 'md'}
    scroll
    onchange={(next) => navigate(next ? href({ seite: 'ressort', id: next }) : href())}
  />
</div>
