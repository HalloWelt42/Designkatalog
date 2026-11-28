<script>
  // dateiregie/rule - Regel (Vorgabe D1) in einer Formtabelle: Neuer Name (Vorgabe {name}), Einfügen (Raster vier aus
  // kleinen Knöpfen, die den Platzhalter an der Schreibmarke einsetzen), Ersetzen (Liste aus Ersetzungen D2, darunter
  // "Ersetzung"), Nummer (Raster drei aus Teilfeldern ab, Schritt, Stellen 1 bis 12), Reihenfolge und Schreibweise
  // (Segment), Endung (Raster zwei: Auswahl und Feld "Neue Endung", frei nur bei "ändern zu").
  // resting: das Modell benennt je Datei, alle Felder sind gesperrt und der Hinweis (Snippet notice) steht oben.
  // Ein Fehler der Regel (Snippet error) steht über beide Spalten am Ende. Jede Änderung meldet die Regel nach 150 ms.
  import { tick } from 'svelte';
  import Button from '../actions/Button.svelte';
  import Segmented from '../actions/Segmented.svelte';
  import Raster from '../layout/Raster.svelte';
  import FormTable from './FormTable.svelte';
  import FormRow from './FormRow.svelte';
  import Input from './Input.svelte';
  import Select from './Select.svelte';
  import PartField from './PartField.svelte';
  import Replacement from './Replacement.svelte';
  import { RASTER_LEFT } from '../layout/classes.js';

  /**
   * @typedef {{ suchen: string, ersetzen: string, muster: boolean }} Ersetzung
   * @typedef {{
   *   vorlage: string, ersetzungen: Ersetzung[], ab: number, schritt: number, stellen: number,
   *   reihenfolge: string, schreibweise: string, endung: string, neueEndung: string
   * }} Regel
   * @type {{
   *   value?: Regel, resting?: boolean, invalid?: boolean, delay?: number, onchange?: (value: Regel) => void,
   *   notice?: import('svelte').Snippet, error?: import('svelte').Snippet, class?: string
   * }}
   */
  let {
    value = $bindable({ vorlage: '{name}', ersetzungen: [], ab: 1, schritt: 1, stellen: 3, reihenfolge: 'name', schreibweise: 'wie', endung: 'behalten', neueEndung: '' }),
    resting = false,
    invalid = false,
    delay = 150,
    onchange,
    notice,
    error,
    class: className = '',
  } = $props();

  const PLATZHALTER = [
    { label: 'Name', token: '{name}' },
    { label: 'Nummer', token: '{nr}' },
    { label: 'Datum', token: '{datum}' },
    { label: 'Ordner', token: '{ordner}' },
  ];
  const REIHENFOLGE = [
    { value: 'name', label: 'Name' },
    { value: 'datum', label: 'Datum' },
    { value: 'groesse', label: 'Größe' },
  ];
  const SCHREIBWEISE = [
    { value: 'wie', label: 'wie sie ist' },
    { value: 'klein', label: 'klein' },
    { value: 'gross', label: 'GROSS' },
    { value: 'woerter', label: 'Wortanfänge' },
  ];
  const ENDUNG = [
    { value: 'behalten', label: 'behalten' },
    { value: 'klein', label: 'klein schreiben' },
    { value: 'gross', label: 'groß schreiben' },
    { value: 'aendern', label: 'ändern zu' },
  ];

  /** @type {HTMLInputElement | null} */
  let nameField = $state(null);
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let timer;
  function changed() {
    clearTimeout(timer);
    timer = setTimeout(() => onchange?.($state.snapshot(value)), delay);
  }

  /** Platzhalter an der Schreibmarke einsetzen und die Marke dahinter setzen @param {string} token */
  async function insert(token) {
    const el = nameField;
    const text = value.vorlage;
    const start = el?.selectionStart ?? text.length;
    const end = el?.selectionEnd ?? text.length;
    value.vorlage = text.slice(0, start) + token + text.slice(end);
    changed();
    await tick();
    el?.focus();
    el?.setSelectionRange(start + token.length, start + token.length);
  }

  function addReplacement() {
    value.ersetzungen = [...value.ersetzungen, { suchen: '', ersetzen: '', muster: false }];
    changed();
  }
</script>

<div data-el="dateiregie/rule" class={['grid min-w-0 gap-3', className]}>
  {#if notice}{@render notice()}{/if}
  <FormTable label="Regel">
    <FormRow label="Neuer Name">
      {#snippet children({ id })}
        <Input
          {id}
          bind:ref={nameField}
          bind:value={value.vorlage}
          code
          {invalid}
          disabled={resting}
          title="Platzhalter: {'{name}'} alter Name, {'{nr}'} Nummer, {'{datum}'} Datum der Änderung, {'{ordner}'} Name des Ordners."
          oninput={changed}
        />
      {/snippet}
    </FormRow>
    <FormRow label="Einfügen" labelAs="span">
      {#snippet children()}
        <Raster teile={4}>
          {#each PLATZHALTER as p (p.token)}
            <Button size="sm" block disabled={resting} onclick={() => insert(p.token)} title="{p.token} an der Schreibmarke einsetzen">{p.label}</Button>
          {/each}
        </Raster>
      {/snippet}
    </FormRow>
    <FormRow label="Ersetzen" labelAs="span" top>
      {#snippet children()}
        <div class="grid min-w-0 gap-2">
          {#each value.ersetzungen as ersetzung, i (i)}
            <Replacement
              bind:search={ersetzung.suchen}
              bind:replace={ersetzung.ersetzen}
              bind:pattern={ersetzung.muster}
              disabled={resting}
              onchange={changed}
              onremove={() => {
                value.ersetzungen = value.ersetzungen.filter((_, k) => k !== i);
                changed();
              }}
            />
          {/each}
          <Button size="sm" icon="plus" class={RASTER_LEFT + ' justify-self-start'} disabled={resting} onclick={addReplacement}>Ersetzung</Button>
        </div>
      {/snippet}
    </FormRow>
    <FormRow label="Nummer" labelAs="span">
      {#snippet children()}
        <Raster teile={3}>
          <PartField label="ab" bind:value={value.ab} min={0} disabled={resting} oninput={changed} />
          <PartField label="Schritt" bind:value={value.schritt} min={1} disabled={resting} oninput={changed} />
          <PartField label="Stellen" bind:value={value.stellen} min={1} max={12} disabled={resting} oninput={changed} />
        </Raster>
      {/snippet}
    </FormRow>
    <FormRow label="Reihenfolge" labelAs="span">
      {#snippet children()}
        <Segmented label="Reihenfolge" full bind:value={value.reihenfolge} options={REIHENFOLGE.map((o) => ({ ...o, disabled: resting }))} onchange={changed} />
      {/snippet}
    </FormRow>
    <FormRow label="Schreibweise" labelAs="span">
      {#snippet children()}
        <Segmented label="Schreibweise" full bind:value={value.schreibweise} options={SCHREIBWEISE.map((o) => ({ ...o, disabled: resting }))} onchange={changed} />
      {/snippet}
    </FormRow>
    <FormRow label="Endung">
      {#snippet children({ id })}
        <Raster teile={2}>
          <Select {id} bind:value={value.endung} options={ENDUNG} disabled={resting} onchange={changed} />
          <Input
            bind:value={value.neueEndung}
            aria-label="Neue Endung"
            placeholder="etwa txt"
            code
            disabled={resting || value.endung !== 'aendern'}
            oninput={changed}
          />
        </Raster>
      {/snippet}
    </FormRow>
    {#if error}
      <FormRow full>
        {#snippet children()}{@render error()}{/snippet}
      </FormRow>
    {/if}
  </FormTable>
</div>
