<script>
  // kiste/photo-add - Kachel "Weiteres Foto" (B19 .h-bild-dazu, C23 .r-bild-dazu): dieselbe Form wie ein Bild der
  // Bildwahl (ratio square am Telefon, photo 4:3 am Rechner) auf Papier tief mit Kamerasymbol und Wort. Ein Tippen
  // öffnet am Telefon die Kamera (capture environment), am Rechner die Dateiwahl; onadd erhält die Bilder. Hover
  // Schrift Tinte, Fokus Messingfläche. Gesperrt nennt den Grund.
  import Icon from '../foundations/Icon.svelte';
  import DisabledReason from '../actions/DisabledReason.svelte';
  import { VISUALLY_HIDDEN } from '../helpers/classes.js';

  /**
   * @type {{ label?: string, ratio?: 'square' | 'photo', multiple?: boolean, capture?: boolean,
   *   disabled?: boolean, reason?: string, onadd?: (files: File[]) => void, class?: string }}
   */
  let { label = 'Weiteres Foto', ratio = 'square', multiple = true, capture = true, disabled = false, reason, onadd, class: className = '' } = $props();

  const uid = $props.id();
  const RATIOS = { square: 'aspect-square', photo: 'aspect-[4/3]' };
</script>

<div data-el="kiste/photo-add" class={['grid min-w-0 content-start gap-1', className]}>
  <label
    class={[
      RATIOS[ratio],
      'self-start',
      'ki-taste grid w-full place-items-center rounded-ki-2 border border-ki-papier-linie bg-ki-papier-tief text-ki-tinte-weich cursor-pointer hover:text-ki-tinte has-[input:focus-visible]:bg-ki-messing has-[input:focus-visible]:text-ki-auf-messing has-[input:disabled]:pointer-events-none has-[input:disabled]:opacity-45',
    ]}
  >
    <input
      type="file"
      accept="image/*"
      capture={capture ? 'environment' : undefined}
      {multiple}
      {disabled}
      class={VISUALLY_HIDDEN}
      aria-describedby={disabled && reason ? `grund-${uid}` : undefined}
      onchange={(e) => onadd?.([.../** @type {HTMLInputElement} */ (e.currentTarget).files ?? []])}
    />
    <span class="grid justify-items-center gap-2 text-ki-klein">
      <Icon name="camera" class="text-ki-icon-gross" />{label}
    </span>
  </label>
  {#if disabled && reason}<DisabledReason id="grund-{uid}" text={reason} />{/if}
</div>
