<script>
  // dateiregie/phone-tab-bar - Untere Leiste am Telefon (Vorgabe 5.3): 64 px plus sichere Zone, --dr-leiste,
  // Linie oben, klebt unten. Gleich breite Ziele mit 8 px Abstand: Symbol oder Schrittnummer (Chakra Petch) über
  // dem Wort (13 px 600). Aktuell: weicher Akzentgrund, Schrift Akzent, Nummer als Akzentquadrat wie in den
  // Ablaufschritten; der Stand eines Schritts steht als Leuchte oben rechts am Ziel. Nicht erreichbare Ziele sind
  // gesperrt (Deckkraft 0,5). Ein Ziel ohne Nummer (etwa "Ordner") öffnet eine Tafel (onselect).
  // Bei großer Schrift bricht das Wort um, die Leiste wird höher; nichts wird gekürzt.
  import Icon from '../foundations/Icon.svelte';
  import StatusLight from '../display/StatusLight.svelte';
  import {
    PHONE_TABBAR,
    PHONE_TAB,
    PHONE_TAB_IDLE,
    PHONE_TAB_CURRENT,
    PHONE_TAB_ICON,
    PHONE_TAB_NUMBER,
    PHONE_TAB_LABEL,
    STEP_NUMBER_IDLE,
    STEP_NUMBER_CURRENT,
  } from './classes.js';

  /**
   * @typedef {{ id: string, label: string, icon?: string, iconVariant?: 'solid' | 'regular', number?: number,
   *   light?: 'gut' | 'warn' | 'fehler' | 'info' | 'aus', lightLabel?: string, disabled?: boolean }} Target
   * @type {{ items: Target[], current?: string, onselect?: (id: string) => void, label?: string, class?: string }}
   */
  let { items, current, onselect, label = 'Ablauf', class: className = '' } = $props();
</script>

<nav data-el="dateiregie/phone-tab-bar" aria-label={label} class={[PHONE_TABBAR, className]}>
  {#each items as item (item.id)}
    {@const active = item.id === current}
    <button
      type="button"
      aria-current={active ? 'step' : undefined}
      disabled={item.disabled}
      onclick={() => onselect?.(item.id)}
      class={[PHONE_TAB, active ? PHONE_TAB_CURRENT : PHONE_TAB_IDLE]}
    >
      {#if item.number !== undefined}
        <span class={[PHONE_TAB_NUMBER, active ? STEP_NUMBER_CURRENT : STEP_NUMBER_IDLE]}>{item.number}</span>
      {:else if item.icon}
        <span class={[PHONE_TAB_ICON, item.icon.startsWith('folder') && !active && 'text-dr-ordner']}>
          <Icon name={item.icon} variant={item.iconVariant} />
        </span>
      {/if}
      <span class={PHONE_TAB_LABEL}>{item.label}</span>
      {#if item.light}
        <StatusLight tone={item.light} label={item.lightLabel} class="absolute top-1.5 right-[calc(50%-1.75rem)]" />
      {/if}
    </button>
  {/each}
</nav>
