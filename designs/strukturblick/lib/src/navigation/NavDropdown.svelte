<script>
  // strukturblick/nav-dropdown - Menü der Kopfleiste (Vorgabe H2, Aufklappliste am Knopf): Auswahlknopf mit Pfeil,
  // darunter die Aufklappliste (Menü in der Form list) rechts- oder linksbündig. Der Knopf trägt aria-expanded;
  // Klick, Enter, Leertaste oder Pfeil ab öffnen, Escape und Klick außerhalb schließen, der Fokus kehrt zurück.
  // Punkte mit checked sind Haken (die Liste bleibt offen), sonst schließt die Wahl.
  import Button from '../actions/Button.svelte';
  import Menu from '../overlays/Menu.svelte';

  /**
   * @type {{
   *   label: string, icon?: string, items: any[], title?: string,
   *   open?: boolean, align?: 'start' | 'end', count?: number | string, variant?: 'standard' | 'quiet', class?: string
   * }}
   */
  let { label, icon, items, title, open = $bindable(false), align = 'end', count, variant = 'standard', class: className = '' } = $props();

  /** @type {HTMLElement | undefined} */
  let wrap = $state();

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (event.key === 'ArrowDown' && !open) {
      event.preventDefault();
      open = true;
    }
  }
</script>

<div bind:this={wrap} data-el="strukturblick/nav-dropdown" class={['relative inline-flex', className]}>
  <Button {variant} {icon} {count} iconRight="caret-down" aria-haspopup="menu" aria-expanded={open} onclick={() => (open = !open)} {onkeydown}>
    {label}
  </Button>
  {#if open}
    <Menu bind:open {items} {title} label={title ?? label} variant="list" {align} ignore={() => [wrap ?? null]} />
  {/if}
</div>
