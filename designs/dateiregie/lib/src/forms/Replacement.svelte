<script>
  // dateiregie/replacement - Ersetzung (Vorgabe D2): Suchen und Ersatz als Paar mit Pfeil dazwischen
  // (fa-arrow-right in --dr-text-3), dahinter "Muster" (regulärer Ausdruck, Gruppen als $1) und Entfernen als stiller
  // Quadratknopf. Ohne Haken wörtlich und ohne Rücksicht auf Groß und klein; leerer Ersatz entfernt den Fund.
  // Das Paar ist mindestens 18rem breit (die Vorlage nennt 14rem, dort schnitt der Platzhalter ab); Muster und Entfernen rücken bei Platzmangel in die nächste Zeile.
  import Icon from '../foundations/Icon.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import Input from './Input.svelte';
  import CheckLabel from './CheckLabel.svelte';

  /**
   * @type {{
   *   search?: string, replace?: string, pattern?: boolean, invalid?: boolean, disabled?: boolean,
   *   onremove?: () => void, onchange?: () => void, class?: string
   * }}
   */
  let {
    search = $bindable(''),
    replace = $bindable(''),
    pattern = $bindable(false),
    invalid = false,
    disabled = false,
    onremove,
    onchange,
    class: className = '',
  } = $props();
</script>

<div data-el="dateiregie/replacement" class={['flex min-w-0 flex-wrap items-center gap-2', className]}>
  <div class="grid min-w-0 flex-[1_1_18rem] grid-cols-[minmax(0,1fr)_1rem_minmax(0,1fr)] items-center gap-2">
    <Input bind:value={search} placeholder="Suchen" aria-label="Suchen" code={pattern} {invalid} {disabled} oninput={onchange} />
    <Icon name="arrow-right" class="text-center text-dr-text-3" />
    <Input bind:value={replace} placeholder="leer entfernt" aria-label="Ersetzen durch" {disabled} oninput={onchange} />
  </div>
  <div class="ml-auto flex items-center gap-2">
    <CheckLabel bind:checked={pattern} {disabled} onchange={onchange}>Muster</CheckLabel>
    {#if onremove}<CloseButton size="md" label="Ersetzung entfernen" {disabled} onclick={onremove} />{/if}
  </div>
</div>
