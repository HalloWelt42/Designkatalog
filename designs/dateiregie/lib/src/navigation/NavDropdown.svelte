<script>
  // dateiregie/nav-dropdown - Menü der Kopfleiste (Abschnitt 4, wie das Menü der App "Dateien" und "Darstellung"):
  // randloser Kopfknopf (500) mit fa-chevron-down öffnet die schwebende Tafel des Menüs mit Einträgen und Kürzeln
  // rechts in Chakra Petch. Verhalten und Tastatur wie dateiregie/menu (overlays), dessen Bauteil hier genutzt wird.
  import Menu from '../overlays/Menu.svelte';

  /** @type {Record<string, any> & { label: string, items: any[] }} */
  let { open = $bindable(false), ...props } = $props();
</script>

<Menu variant="nav" bind:open {...props} />
