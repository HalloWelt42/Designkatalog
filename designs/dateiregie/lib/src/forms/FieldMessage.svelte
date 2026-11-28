<script>
  // dateiregie/field-message - Meldung zum Feld (Abschnitt 4 validation, .problem.klein): Satz unter dem Feld,
  // 14 px in der Gefahrfarbe mit fa-triangle-exclamation; tone warn in Bernstein mit fa-circle-exclamation.
  // Das Feld verweist über aria-describedby auf die id; live meldet Änderungen dem Vorleser (role alert).
  import Icon from '../foundations/Icon.svelte';
  import { MESSAGE, MESSAGE_TONES } from './classes.js';

  /** @type {{ tone?: 'gefahr' | 'warn', id?: string, live?: boolean, class?: string, children: import('svelte').Snippet }} */
  let { tone = 'gefahr', id, live = false, class: className = '', children } = $props();
  const icons = { gefahr: 'triangle-exclamation', warn: 'circle-exclamation' };
</script>

<p data-el="dateiregie/field-message" {id} role={live ? 'alert' : undefined} class={[MESSAGE, MESSAGE_TONES[tone], className]}>
  <Icon name={icons[tone]} class="flex-none" /><span class="min-w-0">{@render children()}</span>
</p>
