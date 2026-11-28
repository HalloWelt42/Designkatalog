<script>
  // kiste/tristate - Dreiwahl (C7 .r-dreiwahl, r29): an, aus oder nicht gesetzt. Nicht gesetzt erbt vom Baustein oder
  // der Vorgabe; daneben steht der wirksame Wert als Zustandsmarke mit Herkunft ("an, von Lebensmittel"). Als
  // Wahlreihe (radiogroup) mit Pfeiltasten; gewählt Tintenfläche.
  import Segmented from '../actions/Segmented.svelte';
  import Badge from '../display/Badge.svelte';

  /**
   * @type {{ value?: 'an' | 'aus' | 'offen', inherited?: { on: boolean, from: string }, label: string,
   *   onchange?: (value: string) => void, class?: string }}
   */
  let { value = $bindable('offen'), inherited = { on: false, from: 'Vorgabe' }, label, onchange, class: className = '' } = $props();

  const on = $derived(value === 'offen' ? inherited.on : value === 'an');
  const effective = $derived(value === 'offen' ? `${inherited.on ? 'an' : 'aus'}, von ${inherited.from}` : value === 'an' ? 'an, hier gesetzt' : 'aus, hier gesetzt');
</script>

<div data-el="kiste/tristate" class={['flex flex-wrap items-center gap-x-3 gap-y-2', className]}>
  <Segmented
    {label}
    bind:value
    {onchange}
    options={[
      { value: 'an', label: 'an' },
      { value: 'aus', label: 'aus' },
      { value: 'offen', label: 'nicht gesetzt' },
    ]}
  />
  <Badge tone={on ? 'gut' : 'neutral'} icon={on ? 'check' : 'minus'}>{effective}</Badge>
</div>
