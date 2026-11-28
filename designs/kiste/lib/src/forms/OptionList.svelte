<script>
  // kiste/option-list - Liste der Werte einer Auswahl (C4 .r-auswahlliste mit .r-option, B25 .h-wahlzeile) in zwei
  // Fassungen: compact (Rechner, Liste unter dem Feld): Option in Griffhöhe 34 mit Symbol, Name gekürzt und rechts
  // Nebentext oder Haken; rows (Telefon, Wahl-Blatt): Zeile 56 hoch mit Symbol, Name und Unterzeile, rechts der Haken
  // in Moos, Linie zwischen den Zeilen. Gewählt 600 mit Haken; die aktive Option (Tastatur, Zeiger) liegt auf der
  // Messingfläche wie jeder Fokus, gesperrte Werte sind blass und nicht wählbar. Die Liste selbst ist role listbox;
  // den Fokus hält der Aufrufer (aria-activedescendant), die Liste meldet nur Zeiger und Wahl.
  import Icon from '../foundations/Icon.svelte';
  import { OPTION_COMPACT, OPTION_ROW, OPTION_IDLE, OPTION_ACTIVE, OPTION_SELECTED, OPTION_DISABLED } from './classes.js';

  /**
   * @typedef {{ value: string, label: string, icon?: string, note?: string, disabled?: boolean }} Option
   * @type {{
   *   options: Option[], selected?: string[], active?: number, look?: 'compact' | 'rows', multiple?: boolean,
   *   label: string, id?: string, onpick?: (option: Option) => void, onhover?: (index: number) => void,
   *   tabindex?: number, element?: HTMLElement, empty?: string, class?: string, [key: string]: any
   * }}
   */
  let {
    options,
    selected = [],
    active = -1,
    look = 'compact',
    multiple = false,
    label,
    id,
    onpick,
    onhover,
    tabindex,
    element = $bindable(),
    empty = 'Nichts gefunden.',
    class: className = '',
    ...rest
  } = $props();

  const uid = $props.id();
  const listId = $derived(id ?? `liste-${uid}`);
  const rows = $derived(look === 'rows');

  /** Kennung einer Option für aria-activedescendant */
  const optionId = (index) => `${listId}-${index}`;

  $effect(() => {
    if (active < 0 || !element) return;
    element.querySelector(`#${CSS.escape(optionId(active))}`)?.scrollIntoView({ block: 'nearest' });
  });
</script>

<div
  bind:this={element}
  data-el="kiste/option-list"
  role="listbox"
  id={listId}
  aria-label={label}
  aria-multiselectable={multiple || undefined}
  aria-activedescendant={active >= 0 ? optionId(active) : undefined}
  {tabindex}
  class={['grid min-w-0 content-start', className]}
  {...rest}
>
  {#each options as option, i (option.value)}
    {@const isSelected = selected.includes(option.value)}
    <!-- Tastatur liegt beim Besitzer der Liste (aria-activedescendant), die Option meldet nur Zeiger -->
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <div
      id={optionId(i)}
      tabindex="-1"
      role="option"
      aria-selected={isSelected}
      aria-disabled={option.disabled || undefined}
      class={[
        rows ? OPTION_ROW : OPTION_COMPACT,
        option.disabled ? OPTION_DISABLED : i === active ? OPTION_ACTIVE : OPTION_IDLE,
        isSelected && OPTION_SELECTED,
      ]}
      onpointermove={() => !option.disabled && i !== active && onhover?.(i)}
      onpointerdown={(e) => e.preventDefault()}
      onclick={() => !option.disabled && onpick?.(option)}
    >
      <span class={['text-center', rows ? 'text-ki-icon' : 'text-ki-icon', i === active && !option.disabled ? 'text-ki-auf-messing' : 'text-ki-tinte-leise']}>
        {#if option.icon}<Icon name={option.icon} />{/if}
      </span>
      {#if rows}
        <span class="grid min-w-0 gap-0.5">
          <span class="truncate">{option.label}</span>
          {#if option.note}<small class={['truncate text-ki-klein font-normal', i === active && !option.disabled ? 'text-ki-auf-messing' : 'text-ki-tinte-leise']}>{option.note}</small>{/if}
        </span>
        <Icon name="check" class={['text-ki-icon', isSelected ? (i === active ? 'text-ki-auf-messing' : 'text-ki-moos') : 'text-transparent']} />
      {:else}
        <span class="truncate">{option.label}</span>
        {#if isSelected}
          <Icon name="check" class="text-ki-icon-klein" />
        {:else if option.note}
          <small class={['whitespace-nowrap text-ki-klein font-normal', i === active && !option.disabled ? 'text-ki-auf-messing' : 'text-ki-tinte-leise']}>{option.note}</small>
        {:else}
          <span></span>
        {/if}
      {/if}
    </div>
  {:else}
    <p class="px-2 py-3 text-ki-klein text-ki-tinte-leise">{empty}</p>
  {/each}
</div>
