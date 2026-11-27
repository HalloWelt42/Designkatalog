<script>
  // mirage/mobile-menu-link - großer Link im Menü-Glasblatt (A9): gedämpft (70 %, dunkel 50 %),
  // beim Überfahren voll sichtbar und 4 px nach rechts. Aktive Seite ungedämpft, mittelfett, mit Icon.
  // Optional Neu-Marke; desktopHidden blendet ihn ab lg aus (dort steht er in der Kopfleiste).
  import Icon from '../icons/Icon.svelte';
  import { FOCUS_RING } from '../overlays/classes.js';

  /**
   * @type {{ href?: string, label: string, active?: boolean, badge?: string, icon?: string, desktopHidden?: boolean, onclick?: () => void }}
   */
  let { href = '#', label, active = false, badge = '', icon = 'circle-dot', desktopHidden = false, onclick } = $props();
</script>

<div class={desktopHidden ? 'lg:hidden' : ''}>
  <a
    data-el="mirage/mobile-menu-link"
    {href}
    aria-current={active ? 'page' : undefined}
    class={[
      'flex items-center gap-2 rounded-lg py-3 transition duration-200 hover:translate-x-1 hover:opacity-100',
      active ? 'font-medium' : 'opacity-70 dark:opacity-50',
      FOCUS_RING,
    ]}
    {onclick}
  >
    {#if active}<Icon name={icon} class="text-[1rem]" />{/if}
    <div class="inline-flex items-center gap-2">
      {label}
      {#if badge}
        <span class="rounded-full bg-emerald-500 px-1.5 py-px text-[10px] leading-tight font-bold text-white">{badge}</span>
      {/if}
    </div>
  </a>
</div>
