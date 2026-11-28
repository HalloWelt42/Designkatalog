<script>
  // atelier/sheet-dialog - Rückfrage am Fenster (G3): oben an der Arbeitsfläche hängender Kasten 420 px (mittig im
  // nächsten relativen Bereich), Fläche --at-flaeche, Linie --at-rand, Schatten der Menüs, Ecken nur unten.
  // Satz mit Folge ("3 Ebenen werden gelöscht: Licht, Farbe, Pfeil"), darunter die betroffenen Objekte mit Pfad
  // (Folgenvorschau), Knöpfe Abbrechen und Hauptknopf; tone danger nimmt die volle Gefahrfläche (nur endgültiges
  // Löschen). Hält den Fokus, bis entschieden ist; der Fokus steht zuerst auf Abbrechen, Esc bricht ab, danach
  // kehrt er zum Auslöser zurück. preview zeigt sie ohne Fokusfalle (Musterfläche). Jeder Eintrag der Folgenvorschau
  // trägt sein eigenes Schlüsselfeld key (Kennung des Objekts); ohne key gilt die Lage in der Liste mit Pfad oder Namen,
  // so stören gleichnamige Objekte nicht.
  import Icon from '../foundations/Icon.svelte';
  import Button from '../actions/Button.svelte';
  import { modal } from '../overlays/modal.js';
  import { LAYER } from '../overlays/classes.js';
  import { TRUNCATE_START } from '../helpers/classes.js';
  import { SHEET } from './classes.js';

  /**
   * @type {{
   *   open?: boolean, title: string, message: string, items?: { key?: string, label: string, path?: string, icon?: string }[],
   *   confirmLabel: string, cancelLabel?: string, tone?: 'primary' | 'danger', preview?: boolean,
   *   onconfirm?: () => void, oncancel?: () => void, class?: string
   * }}
   */
  let {
    open = $bindable(false),
    title,
    message,
    items = [],
    confirmLabel,
    cancelLabel = 'Abbrechen',
    tone = 'primary',
    preview = false,
    onconfirm,
    oncancel,
    class: className = '',
  } = $props();

  const uid = $props.id();

  function cancel() {
    open = false;
    oncancel?.();
  }
  function confirm() {
    open = false;
    onconfirm?.();
  }
</script>

{#if open}
  <div
    data-el="atelier/sheet-dialog"
    role="alertdialog"
    aria-modal={preview ? undefined : 'true'}
    aria-labelledby="{uid}-titel"
    aria-describedby="{uid}-satz"
    tabindex="-1"
    use:modal={{ active: !preview, initial: '[data-abbrechen]', lock: false }}
    onkeydown={(e) => {
      if (e.key === 'Escape' && !preview) {
        e.preventDefault();
        e.stopPropagation();
        cancel();
      }
    }}
    class={[SHEET, LAYER.dialog, 'outline-none', className]}
  >
    <div class="grid gap-at-l6 px-at-l12 pt-at-l10 pb-at-l8">
      <h2 id="{uid}-titel" class="flex items-center gap-at-l6 font-semibold">
        {#if tone === 'danger'}<Icon name="triangle-exclamation" class="text-at-gefahr" />{/if}{title}
      </h2>
      <p id="{uid}-satz" class="text-at-text-2">{message}</p>
      {#if items.length}
        <ul class="m-0 grid max-h-[calc(8rem*var(--at-faktor))] list-none overflow-y-auto border border-at-rand bg-at-feld p-0">
          {#each items as item, i (item.key ?? `${i}:${item.path ?? item.label}`)}
            <li class="grid min-h-at-zeile grid-cols-[calc(1rem*var(--at-faktor))_auto_minmax(0,1fr)] items-center gap-x-at-l6 px-at-l6 py-at-l2">
              <span class="text-center text-at-text-3"><Icon name={item.icon ?? 'layer-group'} /></span>
              <span class="whitespace-nowrap">{item.label}</span>
              {#if item.path}<span class={[TRUNCATE_START, 'font-at-code text-at-einheit text-at-text-3']} title={item.path}><bdi>{item.path}</bdi></span>{/if}
            </li>
          {/each}
        </ul>
      {/if}
    </div>
    <div class="flex flex-wrap justify-end gap-at-l6 border-t border-at-rand px-at-l12 py-at-l8">
      <Button data-abbrechen onclick={cancel}>{cancelLabel}</Button>
      <Button variant={tone === 'danger' ? 'dangerSolid' : 'primary'} onclick={confirm}>{confirmLabel}</Button>
    </div>
  </div>
{/if}
