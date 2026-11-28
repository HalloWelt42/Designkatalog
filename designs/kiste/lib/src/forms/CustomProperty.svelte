<script>
  // kiste/custom-property - eigene Eigenschaft anlegen (h67, r07): Name mit Vorschlägen vorhandener Felder als
  // Pillen (ein Tippen übernimmt den Namen), Art als Pillenwahl (Text, Zahl, Ganze Zahl, ja oder nein, Datum) und
  // ein Wertfeld, das zur Art passt: Textfeld, Zahl mit deutschem Komma und Prüfung, Mengenstufe, Schalter oder
  // Datumsfeld. "Hinzufügen" ist gesperrt, solange der Name fehlt, und nennt den Grund. onadd erhält Name, Art und
  // Wert; danach leert sich die Eingabe für die nächste Eigenschaft.
  import Button from '../actions/Button.svelte';
  import Segmented from '../actions/Segmented.svelte';
  import { PILL_ROW, PILL_PART, PILL_IDLE } from '../actions/classes.js';
  import Field from './Field.svelte';
  import Input from './Input.svelte';
  import Switch from './Switch.svelte';
  import DateInput from './DateInput.svelte';
  import QuantityStepper from './QuantityStepper.svelte';
  import { checkAmount } from './pruefen.js';
  import { formatDate } from './datum.js';

  /**
   * @type {{ known?: string[], kinds?: { value: string, label: string }[], today?: Date,
   *   onadd?: (property: { name: string, kind: string, value: string }) => void, class?: string }}
   */
  let {
    known = ['Seriennummer', 'Sendernummer', 'Farbe', 'Lagerung', 'Garantie bis'],
    kinds = [
      { value: 'text', label: 'Text' },
      { value: 'zahl', label: 'Zahl' },
      { value: 'ganz', label: 'Ganze Zahl' },
      { value: 'janein', label: 'ja oder nein' },
      { value: 'datum', label: 'Datum' },
    ],
    today = new Date(),
    onadd,
    class: className = '',
  } = $props();

  let name = $state('');
  let kind = $state('text');
  let text = $state('');
  let whole = $state(1);
  let yes = $state(false);
  /** @type {Date | null} */
  let date = $state(null);

  const suggestions = $derived(
    name.trim() ? known.filter((k) => k.toLowerCase().startsWith(name.trim().toLowerCase()) && k !== name.trim()) : [],
  );
  const amount = $derived(kind === 'zahl' ? checkAmount(text) : null);
  const value = $derived(
    kind === 'janein' ? (yes ? 'ja' : 'nein') : kind === 'ganz' ? String(whole) : kind === 'datum' ? formatDate(date) : text.trim(),
  );
  const missing = $derived(!name.trim() ? 'Name fehlt noch' : amount && !amount.ok ? 'Wert erst berichtigen' : '');

  function add() {
    onadd?.({ name: name.trim(), kind, value });
    name = '';
    text = '';
    whole = 1;
    yes = false;
    date = null;
  }
</script>

<div data-el="kiste/custom-property" class={['grid min-w-0 gap-4', className]}>
  <Field label="Name">
    <Input bind:value={name} autocomplete="off" placeholder="etwa Seriennummer" />
  </Field>
  {#if suggestions.length}
    <Field label="Vorhandene Felder" group>
      <div class={PILL_ROW}>
        {#each suggestions as s (s)}
          <button type="button" class={[PILL_PART, PILL_IDLE]} onclick={() => (name = s)}>{s}</button>
        {/each}
      </div>
    </Field>
  {/if}
  <Field label="Art" group>
    <Segmented label="Art der Eigenschaft" look="pills" bind:value={kind} options={kinds} />
  </Field>
  {#if kind === 'janein'}
    <Switch bind:checked={yes} label="Wert" note={yes ? 'ja' : 'nein'} />
  {:else if kind === 'ganz'}
    <Field label="Wert" group>
      <QuantityStepper bind:value={whole} min={0} label="Wert" />
    </Field>
  {:else if kind === 'datum'}
    <Field label="Wert">
      <DateInput bind:value={date} {today} label="Wert" />
    </Field>
  {:else}
    <Field label="Wert" meaning={amount?.ok ? amount.meaning : undefined} error={amount && !amount.ok ? amount.error : undefined}>
      <Input bind:value={text} align={kind === 'zahl' ? 'end' : 'start'} inputmode={kind === 'zahl' ? 'decimal' : 'text'} autocomplete="off" />
    </Field>
  {/if}
  <div class="grid justify-items-start gap-1">
    <Button icon="plus" disabled={!!missing} reason={missing || undefined} onclick={add}>Hinzufügen</Button>
  </div>
</div>
