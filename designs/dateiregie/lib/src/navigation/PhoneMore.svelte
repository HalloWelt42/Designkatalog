<script>
  // dateiregie/phone-more - Tafel "Mehr" am Telefon (Vorgabe 5.3): Einträge mit 44 px und Symbol wie im Kopf
  // (Verlauf, Vorlagen, Einstellungen), darunter der Zustand der Leitstelle als Hinweis mit Leuchte (dateiregie/alert).
  // Steht in einer Tafel von unten (dateiregie/sheet). Gesperrte Einträge nennen den Grund sichtbar darunter.
  import NavItem from './NavItem.svelte';
  import Alert from '../feedback/Alert.svelte';

  /**
   * @typedef {{ id: string, label: string, icon: string, iconVariant?: 'solid' | 'regular', disabled?: boolean, reason?: string }} Entry
   * @type {{
   *   items: Entry[], onselect?: (id: string) => void,
   *   status?: { tone: 'gut' | 'warn' | 'fehler' | 'info' | 'aus', label: string, text?: string }, class?: string
   * }}
   */
  let { items, onselect, status, class: className = '' } = $props();

  // Leuchte der Leitstelle zum Ton des Hinweises
  const alertTone = { gut: 'gut', warn: 'warn', fehler: 'fehler', info: 'info', aus: 'info' };
</script>

<div data-el="dateiregie/phone-more" class={['grid gap-3', className]}>
  <nav aria-label="Mehr" class="grid gap-0.5">
    {#each items as item (item.id)}
      <NavItem label={item.label} icon={item.icon} iconVariant={item.iconVariant} size="lg" disabled={item.disabled} onclick={() => onselect?.(item.id)} />
      {#if item.disabled && item.reason}<p class="pb-1 pl-10 text-dr-marke text-dr-text-2">{item.reason}</p>{/if}
    {/each}
  </nav>
  {#if status}
    <Alert tone={alertTone[status.tone]} led={status.tone}><strong class="font-semibold">{status.label}</strong> {status.text ?? ''}</Alert>
  {/if}
</div>
