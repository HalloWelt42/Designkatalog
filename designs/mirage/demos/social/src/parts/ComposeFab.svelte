<script>
  // Seitenteil mirage/social-compose-fab - schwebender Schreib-Knopf am Telefon unten rechts über der unteren Leiste:
  // Verlauf Lila-Indigo wie der Verlaufsknopf der Vorlage, farbiger Schatten, öffnet das Schreibblatt.
  import { Icon } from '@designkatalog/mirage';
  import { ui } from '../lib/ui.svelte.js';
  import { FOCUS } from '../lib/classes.js';
</script>

<button
  type="button"
  data-el="mirage/social-compose-fab"
  aria-label="Beitrag verfassen"
  aria-haspopup="dialog"
  onclick={() => (ui.composeOpen = true)}
  class={[
    'fixed right-4 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-40 grid size-14 place-items-center rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 text-white shadow-lg shadow-violet-500/30 transition duration-200 will-change-transform active:scale-95 md:hidden dark:shadow-violet-900/40',
    FOCUS,
  ]}
>
  <Icon name="pen" class="text-lg" />
</button>
