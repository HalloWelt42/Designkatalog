<script>
  // Formelzeile der Tabelle (Vorgabe 5.2): links das Namenfeld mit der Adresse der aktiven Zelle oder Spanne (tippen
  // und Enter springt dorthin), dann das Formelzeichen, beim Bearbeiten Verwerfen und Übernehmen, rechts die Eingabe
  // der Zelle über die ganze Breite. Enter übernimmt und geht nach unten, Tab nach rechts, Esc verwirft.
  import { Toolbar, TextInput, IconButton, Icon } from '@designkatalog/atelier';

  /**
   * @type {{ name: string, entwurf: string, bearbeiten: boolean, onname: (text: string) => void,
   *   onstart: () => void, oncommit: (richtung: 'unten' | 'rechts' | 'bleibt' | 'keine') => void, oncancel: () => void,
   *   eingabe?: HTMLInputElement, namenEingabe?: HTMLInputElement }}
   */
  let { name, entwurf = $bindable(''), bearbeiten, onname, onstart, oncommit, oncancel, eingabe = $bindable(), namenEingabe = $bindable() } = $props();

  /** @type {HTMLElement} */
  let wurzel;
  let namenText = $state('');
  let namenFokus = $state(false);
  $effect(() => {
    if (!namenFokus) namenText = name;
  });

  /** @param {KeyboardEvent} e */
  function namenTaste(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      onname(namenText);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      namenText = name;
      onname(name);
    }
  }

  /** @param {KeyboardEvent} e */
  function formelTaste(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      oncommit('unten');
    } else if (e.key === 'Tab') {
      e.preventDefault();
      oncommit('rechts');
    } else if (e.key === 'Escape') {
      e.preventDefault();
      oncancel();
    }
  }
</script>

<!-- Verlässt der Fokus die Formelzeile, gilt die Eingabe (wie ein Klick in eine andere Zelle) -->
<div
  bind:this={wurzel}
  data-el="atelier/tabelle-formelzeile"
  onfocusout={(e) => {
    if (bearbeiten && !wurzel.contains(/** @type {Node | null} */ (e.relatedTarget))) oncommit('keine');
  }}
>
  <Toolbar label="Formelzeile" arrows={false}>
    <span class="inline-flex flex-none items-center gap-at-l6">
      <TextInput
        label="Namenfeld: Zelle oder Bereich, Enter springt dorthin"
        bind:value={namenText}
        bind:ref={namenEingabe}
        width="b100"
        numeric
        onfocus={(e) => {
          namenFokus = true;
          /** @type {HTMLInputElement} */ (e.currentTarget).select();
        }}
        onblur={() => (namenFokus = false)}
        onkeydown={namenTaste}
      />
      <Icon name="square-root-variable" label="Formel" class="text-at-text-2" />
      <!-- Verwerfen und Übernehmen nehmen den Fokus nicht, damit die Eingabe nicht vorher gilt -->
      <!-- svelte-ignore a11y_no_static_element_interactions -->
      <span class="inline-flex gap-at-l1" onmousedown={(e) => e.preventDefault()}>
        <IconButton label="Verwerfen" shortcut="Esc" icon="xmark" disabled={!bearbeiten} reason="Nur beim Bearbeiten einer Zelle" onclick={oncancel} />
        <IconButton label="Übernehmen" shortcut="Enter" icon="check" disabled={!bearbeiten} reason="Nur beim Bearbeiten einer Zelle" onclick={() => oncommit('bleibt')} />
      </span>
    </span>
    <span class="min-w-[calc(12rem*var(--at-faktor))] flex-1">
      <TextInput
        label="Inhalt der Zelle"
        bind:value={entwurf}
        bind:ref={eingabe}
        placeholder="Wert oder Formel, etwa =SUMME(B2:B9)"
        numeric
        onfocus={onstart}
        onkeydown={formelTaste}
      />
    </span>
  </Toolbar>
</div>
