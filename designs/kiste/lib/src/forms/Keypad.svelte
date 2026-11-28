<script>
  // kiste/keypad - Ziffernblock (B23 .h-ziffern) für Datum und Mengen am Telefon: drei Spalten, Tasten 56 hoch in
  // Titel 2 mit Tabellenziffern auf Papier weich, Nebentasten (Punkt oder Komma, Löschen) auf Papier in weicher
  // Tinte; gedrückt Papier tief, Fokus Messing. Meldet jede Taste (onkey: Ziffer, Trenner oder "loeschen").
  // Nimmt auch Ziffern der Tastatur an, solange der Block den Fokus hat.
  import Icon from '../foundations/Icon.svelte';
  import { KEY, KEY_MAIN, KEY_SIDE } from './classes.js';

  /** @type {{ onkey: (key: string) => void, separator?: string, label?: string, class?: string }} */
  let { onkey, separator = '.', label = 'Ziffernblock', class: className = '' } = $props();

  const DIGITS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (/^\d$/.test(event.key) || event.key === separator) {
      event.preventDefault();
      onkey(event.key);
    } else if (event.key === 'Backspace') {
      event.preventDefault();
      onkey('loeschen');
    }
  }
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<div data-el="kiste/keypad" role="group" aria-label={label} class={['grid grid-cols-3 gap-2', className]} {onkeydown}>
  {#each DIGITS as d (d)}
    <button type="button" class={[KEY, KEY_MAIN]} onclick={() => onkey(d)}>{d}</button>
  {/each}
  <button type="button" class={[KEY, KEY_SIDE]} aria-label={separator === ',' ? 'Komma' : 'Punkt'} onclick={() => onkey(separator)}>{separator}</button>
  <button type="button" class={[KEY, KEY_MAIN]} onclick={() => onkey('0')}>0</button>
  <button type="button" class={[KEY, KEY_SIDE]} aria-label="Löschen" onclick={() => onkey('loeschen')}><Icon name="delete-left" /></button>
</div>
