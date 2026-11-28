<script>
  // dateiregie/list-input - Listenfeld (Vorgabe A3): Eingabefeld für eine Liste von Textteilen, durch Komma getrennt.
  // Behält beim Tippen Komma und Leerzeichen, meldet nach außen die bereinigte Liste (trennen an Komma, trimmen,
  // Leere weg) und übernimmt Änderungen von außen, sobald sie sich vom Getippten unterscheiden. Aussehen wie A2.
  import Input from './Input.svelte';
  import { teile } from './listen.js';

  /**
   * @type {{
   *   values?: string[], onchange?: (values: string[]) => void, placeholder?: string, help?: string,
   *   invalid?: boolean, disabled?: boolean, id?: string, describedby?: string, class?: string, [key: string]: any
   * }}
   */
  let { values = $bindable([]), onchange, placeholder, help, invalid = false, disabled = false, id, describedby, class: className = '', ...rest } = $props();

  let text = $state(values.join(', '));

  // von außen geändert (etwa vom Modell): übernehmen, wenn es vom Getippten abweicht
  $effect(() => {
    const outside = values;
    if (teile(text).join('\u0000') !== outside.join('\u0000')) text = outside.join(', ');
  });

  function oninput() {
    const next = teile(text);
    if (next.join('\u0000') === values.join('\u0000')) return;
    values = next;
    onchange?.(next);
  }
</script>

<span data-el="dateiregie/list-input" class={['contents', className]}>
  <Input bind:value={text} {id} {placeholder} title={help} {invalid} {disabled} {describedby} {oninput} {...rest} />
</span>
