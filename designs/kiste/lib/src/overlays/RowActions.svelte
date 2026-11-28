<script>
  // kiste/row-actions - Zeilenaktionen (B10 Tastatur, B25, h09): Symbolknopf fa-ellipsis-vertical am Zeilenende (nackt,
  // klein) öffnet die Handlungen einer Zeile, am Rechner als Menü am Knopf (rechtsbündig), am Telefon als Aktions-Blatt
  // mit dem Namen der Zeile als Titel. Dieselben Handlungen erreicht das lange Drücken der Zeile und Umschalt+F10
  // (contextmenu auf der Zeile ruft openAt). Gefahr ("Löschen") steht unten in Ochsenblut; gesperrte Handlungen
  // nennen ihren Grund. Der Knopf zeigt aria-expanded und erhält den Fokus nach dem Schließen zurück.
  import IconButton from '../actions/IconButton.svelte';
  import Menu from './Menu.svelte';

  /**
   * @type {{ items: any[], name: string, label?: string, presentation?: 'auto' | 'liste' | 'blatt', open?: boolean,
   *   preview?: boolean, onselect?: (id: string) => void, class?: string }}
   */
  let { items, name, label = 'Handlungen', presentation = 'auto', open = $bindable(false), preview = false, onselect, class: className = '' } = $props();

  /** @type {HTMLElement | null} */
  let trigger = $state(null);

  /** Öffnen von außen (Kontextmenü der Zeile, langes Drücken) */
  export function openAt() {
    open = true;
  }
</script>

<span data-el="kiste/row-actions" class={['inline-flex shrink-0', className]}>
  <IconButton
    variant="bare"
    size="sm"
    icon="ellipsis-vertical"
    label="{label}: {name}"
    aria-haspopup="menu"
    aria-expanded={open}
    onclick={(/** @type {MouseEvent} */ e) => {
      trigger = /** @type {HTMLElement} */ (e.currentTarget);
      open = !open;
    }}
  />
</span>
<Menu {items} bind:open anchor={trigger} label="{label}: {name}" title={name} {presentation} align="end" {preview} {onselect} />
