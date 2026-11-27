<script>
  // mirage/field-message - Meldung unter einem Feld (Vorgabe E4): Fehler rot und fett, Erfolg smaragd,
  // Warnung bernstein, Hinweis gedämpft. Fehler werden Bildschirmlesern sofort vorgelesen.
  import { MESSAGE } from './classes.js';

  /** @type {{ tone?: 'error' | 'success' | 'warning' | 'hint', id?: string, class?: string, children: import('svelte').Snippet }} */
  let { tone = 'error', id, class: className = '', children } = $props();
</script>

<p
  data-el="mirage/field-message"
  {id}
  role={tone === 'error' ? 'alert' : undefined}
  aria-live={tone === 'error' ? 'polite' : undefined}
  aria-atomic={tone === 'error' ? 'true' : undefined}
  class={[MESSAGE[tone], className]}
>
  {@render children()}
</p>
