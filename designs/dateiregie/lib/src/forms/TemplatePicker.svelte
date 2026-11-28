<script>
  // dateiregie/template-picker - Vorlagenwahl am Tafelkopf (Vorgabe C5 .vorlagenwahl): Profil abrufen (wirkt sofort und
  // bleibt), Vorlage einsetzen (Gruppen "Profil ...", "Zuletzt ..."; die Auswahl springt nach dem Einsetzen auf
  // "Vorlagen" zurück) und ein Quadratknopf mit Lesezeichen, der die jetzigen Eingaben als Vorlage speichert.
  // Raster minmax(7rem, 10rem) minmax(8rem, 14rem) 36 px, rechtsbündig im Tafelkopf. In einer Tafel unter 24rem
  // (Container tafel) steht das Profil in eigener Zeile, darunter Vorlagen und Lesezeichen über die volle Breite.
  // Gesperrt: Lesezeichen ohne Eingaben, Vorlagen ohne Einträge; der Grund steht als Satz darunter.
  import IconButton from '../actions/IconButton.svelte';
  import Select from './Select.svelte';
  import { SMALL } from '../foundations/classes.js';

  /**
   * @typedef {{ value: string, label: string, disabled?: boolean }} Option
   * @typedef {{ group: string, options: Option[] }} Group
   * @type {{
   *   profiles: Option[], profile?: string, templates?: Group[], canSave?: boolean, saveReason?: string,
   *   onprofile?: (value: string) => void, onapply?: (value: string) => void, onsave?: () => void, disabled?: boolean, class?: string
   * }}
   */
  let {
    profiles,
    profile = $bindable(profiles[0]?.value ?? ''),
    templates = [],
    canSave = true,
    saveReason = 'Erst Eingaben setzen.',
    onprofile,
    onapply,
    onsave,
    disabled = false,
    class: className = '',
  } = $props();

  let template = $state('');
  const empty = $derived(!templates.some((g) => g.options.length));
  const reasons = $derived([!canSave && !disabled && saveReason, empty && !disabled && 'Noch keine Vorlagen gespeichert.'].filter(Boolean));

  /** @param {string} value */
  function apply(value) {
    if (!value) return;
    onapply?.(value);
    template = '';
  }
</script>

<div data-el="dateiregie/template-picker" class={['ml-auto grid min-w-0 justify-items-end gap-1 @max-[24rem]/tafel:ml-0 @max-[24rem]/tafel:w-full', className]}>
  <div class="grid grid-cols-[minmax(7rem,10rem)_minmax(8rem,14rem)_var(--dr-h2)] gap-2 @max-[24rem]/tafel:w-full @max-[24rem]/tafel:grid-cols-[minmax(0,1fr)_var(--dr-h2)]">
    <Select aria-label="Profil abrufen" bind:value={profile} options={profiles} {disabled} onchange={(v) => onprofile?.(v)} class="@max-[24rem]/tafel:col-span-full" />
    <Select aria-label="Vorlage einsetzen" bind:value={template} placeholder="Vorlagen" options={templates} disabled={disabled || empty} onchange={apply} />
    <IconButton label="Als Vorlage speichern" icon="bookmark" iconVariant="regular" disabled={disabled || !canSave} onclick={() => onsave?.()} />
  </div>
  {#if reasons.length}
    <p class={[SMALL, 'text-dr-marke']}>{reasons.join(' ')}</p>
  {/if}
</div>
