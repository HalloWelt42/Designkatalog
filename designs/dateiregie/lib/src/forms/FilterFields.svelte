<script>
  // dateiregie/filter-fields - Filterfelder (Vorgabe C4) in einer Formtabelle: Endungen (Kacheln an und aus),
  // Name enthält (Listenfeld, jeder Teil muss vorkommen), Enthält nicht (keiner der Teile darf vorkommen),
  // Beginnt mit (Eingabefeld). Groß und klein egal; Leerzeichen, Unterstrich, Bindestrich, Apostroph gelten gleich.
  // Jede Änderung meldet den ganzen Filter nach 150 ms (onchange). Unter den Feldern über beide Spalten steht
  // wahlweise ein Hinweis (Snippet notice: Prüfung des Modells, Fehler bei 0 Treffern; Bauteile der Gruppe feedback).
  import FormTable from './FormTable.svelte';
  import FormRow from './FormRow.svelte';
  import ExtensionTiles from './ExtensionTiles.svelte';
  import ListInput from './ListInput.svelte';
  import Input from './Input.svelte';

  /**
   * @typedef {{ endungen: string[], enthaelt: string[], ohne: string[], beginnt: string }} Filter
   * @type {{
   *   endings: { ending: string, count: number }[], value?: Filter, open?: boolean, disabled?: boolean,
   *   delay?: number, onchange?: (value: Filter) => void, notice?: import('svelte').Snippet, class?: string
   * }}
   */
  let {
    endings,
    value = $bindable({ endungen: [], enthaelt: [], ohne: [], beginnt: '' }),
    open = $bindable(false),
    disabled = false,
    delay = 150,
    onchange,
    notice,
    class: className = '',
  } = $props();

  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let timer;
  function changed() {
    clearTimeout(timer);
    timer = setTimeout(() => onchange?.($state.snapshot(value)), delay);
  }
</script>

<div data-el="dateiregie/filter-fields" class={['min-w-0', className]}>
  <FormTable label="Filter">
    <FormRow label="Endungen" labelAs="span" top>
      {#snippet children()}
        <ExtensionTiles {endings} bind:selected={value.endungen} bind:open {disabled} onchange={changed} />
      {/snippet}
    </FormRow>
    <FormRow label="Name enthält">
      {#snippet children({ id })}
        <ListInput
          {id}
          bind:values={value.enthaelt}
          placeholder="anna, 2026"
          help="Jeder Teil muss im Namen vorkommen; mehrere Teile mit Komma trennen."
          {disabled}
          onchange={changed}
        />
      {/snippet}
    </FormRow>
    <FormRow label="Enthält nicht">
      {#snippet children({ id })}
        <ListInput {id} bind:values={value.ohne} placeholder="kopie, entwurf" help="Keiner der Teile darf im Namen vorkommen." {disabled} onchange={changed} />
      {/snippet}
    </FormRow>
    <FormRow label="Beginnt mit">
      {#snippet children({ id })}
        <Input {id} bind:value={value.beginnt} placeholder="IMG_" title="Der Name beginnt mit dem Text; Groß und klein egal." {disabled} oninput={changed} />
      {/snippet}
    </FormRow>
    {#if notice}
      <FormRow full>
        {#snippet children()}{@render notice()}{/snippet}
      </FormRow>
    {/if}
  </FormTable>
</div>
