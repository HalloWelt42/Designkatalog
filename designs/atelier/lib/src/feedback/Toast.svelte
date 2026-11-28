<script>
  // atelier/toast - Meldung (G8 .at-meldung): Kasten 320 px auf --at-flaeche mit 1 px Rand und dem Schatten der Menüs,
  // Raster Symbol 16 px, Text, Schließen. Töne gut (erledigt), gefahr (Fehler), warn und flieder (Leitstelle); Titel 600,
  // Satz in --at-text-2 mit Folge im Klartext, wahlweise ein Knopf (Snippet action, etwa Rückgängig). Ohne Bewegung.
  // Die Lage im Fenster und das Verschwinden übernimmt die Meldungsleiste (atelier/toast-stack).
  import Icon from '../foundations/Icon.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import { FEEDBACK_TONES } from './classes.js';

  /**
   * @type {{ tone?: 'gut' | 'gefahr' | 'warn' | 'flieder' | 'info', title: string, text?: string, onclose?: () => void,
   *   class?: string, action?: import('svelte').Snippet }}
   */
  let { tone = 'gut', title, text, onclose, class: className = '', action } = $props();

  const t = $derived(FEEDBACK_TONES[tone]);
</script>

<div
  data-el="atelier/toast"
  role={tone === 'gefahr' ? 'alert' : 'status'}
  class={[
    'grid w-[calc(20rem*var(--at-faktor))] max-w-full grid-cols-[calc(1rem*var(--at-faktor))_minmax(0,1fr)_auto] items-start gap-at-l8 border border-at-rand bg-at-flaeche px-at-l10 py-at-l8 text-at-text shadow-at-menue',
    className,
  ]}
>
  <Icon name={t.icon} class={['mt-px', t.iconCls]} label={t.name} />
  <div class="grid min-w-0 gap-at-l2">
    <p class="font-semibold at-umbruch">{title}</p>
    {#if text}<p class="text-at-status text-at-text-2 at-umbruch">{text}</p>{/if}
    {#if action}<div class="flex flex-wrap gap-at-l6 pt-at-l4">{@render action()}</div>{/if}
  </div>
  {#if onclose}<CloseButton size="xs" label="Meldung schließen" onclick={onclose} />{/if}
</div>
