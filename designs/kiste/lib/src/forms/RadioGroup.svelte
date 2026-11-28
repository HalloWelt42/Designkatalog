<script>
  // kiste/radio-group - Gruppe von Optionsfeldern (B8, C8, Abschnitt 4 radio): genau eine Wahl, Pfeiltasten wechseln
  // in der Gruppe, Tab springt hinaus. look plain: schlichte Punkte untereinander oder nebeneinander (orientation);
  // look cards: Wahlkarten, untereinander oder in columns Spalten (Raum, Behälter, Ding im Fenster Anlegen), die
  // nach der eigenen Breite auf eine Spalte zurückfallen. Gewählt zeigt im Muster die deutsche Beschriftung.
  import Radio from './Radio.svelte';
  import ChoiceCard from './ChoiceCard.svelte';

  /**
   * @typedef {{ value: string, label: string, note?: string, icon?: string, disabled?: boolean }} Option
   * @type {{ options: Option[], value?: string, label: string, name?: string, look?: 'plain' | 'cards',
   *   orientation?: 'vertical' | 'horizontal', columns?: 1 | 2 | 3, onchange?: (value: string) => void, class?: string }}
   */
  let {
    options,
    value = $bindable(),
    label,
    name,
    look = 'plain',
    orientation = 'vertical',
    columns = 1,
    onchange,
    class: className = '',
  } = $props();

  const uid = $props.id();
  const groupName = $derived(name ?? `wahl-${uid}`);
  const COLUMNS = {
    1: 'grid grid-cols-1 gap-2',
    2: 'grid grid-cols-1 gap-2 @lg:grid-cols-2 @lg:gap-3',
    3: 'grid grid-cols-1 gap-2 @2xl:grid-cols-3 @2xl:gap-3',
  };
  const layout = $derived(
    look === 'cards' ? COLUMNS[columns] : orientation === 'horizontal' ? 'flex flex-wrap items-center gap-x-6 gap-y-1' : 'grid justify-items-start gap-0.5',
  );

  /** @param {string} next */
  function select(next) {
    value = next;
    onchange?.(next);
  }
</script>

<div data-el="kiste/radio-group" class={['@container min-w-0', className]}>
  <div role="radiogroup" aria-label={label} class={layout}>
    {#each options as option (option.value)}
      {#if look === 'cards'}
        <ChoiceCard name={groupName} {...option} checked={option.value === value} onselect={select} />
      {:else}
        <Radio name={groupName} {...option} checked={option.value === value} onselect={select} />
      {/if}
    {/each}
  </div>
</div>
