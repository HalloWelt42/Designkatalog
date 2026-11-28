<script>
  // kiste/search-input - Suchfeld (B6, C6): Lupe vorn (nicht klickbar), Leeren hinten als Knopf in Griffbreite (das
  // Leeren des Browsers ist ausgeblendet). Esc leert, Eingabe startet die Suche (onsearch). Fokus als Messing
  // getönter Feldgrund. In langen Listen steht es in der haftenden Zeile, am Rechner im Kopf der Mittelspalte.
  import Icon from '../foundations/Icon.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import { getField } from './context.js';
  import { FIELD_BASE, FIELD_SIZE, FIELD_PAD, FIELD_BLOCK, fieldSurface } from './classes.js';

  /**
   * @type {{ value?: string, label?: string, placeholder?: string, onsearch?: (value: string) => void,
   *   disabled?: boolean, id?: string, class?: string, [key: string]: any }}
   */
  let { value = $bindable(''), label = 'Suchen', placeholder, onsearch, disabled, id, class: className = '', ...rest } = $props();

  const field = getField();
  /** @type {HTMLInputElement | undefined} */
  let input = $state();

  function clear() {
    value = '';
    input?.focus();
    onsearch?.('');
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (event.key === 'Escape' && value) {
      event.preventDefault();
      clear();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      onsearch?.(value);
    }
  }
</script>

<div data-el="kiste/search-input" role="search" class={['relative grid min-w-0', className]}>
  <Icon name="magnifying-glass" class="pointer-events-none absolute inset-y-0 left-ki-feld-innen-x my-auto h-fit text-ki-icon-klein text-ki-tinte-leise" />
  <input
    bind:this={input}
    bind:value
    type="search"
    id={id ?? field?.id}
    aria-label={field ? undefined : label}
    aria-describedby={field?.describedby}
    placeholder={placeholder ?? label}
    disabled={disabled ?? field?.disabled}
    autocomplete="off"
    enterkeyhint="search"
    class={[FIELD_BASE, FIELD_SIZE.md, FIELD_PAD, fieldSurface(), FIELD_BLOCK, 'ki-suche pr-ki-griff pl-ki-suche-vorn']}
    {onkeydown}
    {...rest}
  />
  {#if value}
    <span class="absolute inset-y-0 right-0 grid place-items-center">
      <CloseButton label="Suche leeren" size="md" onclick={clear} class="text-ki-tinte-leise" />
    </span>
  {/if}
</div>
