<script>
  // strukturblick/phone-menu - Telefonmenü "Mehr" (Vorgabe I8): Gruppen mit Etikett, darin Zeilen in 58 px
  // (Symbol, Name, Nebenzeile, rechts Zähler und Pfeil oder ein Knopf wie "Rückgängig") und Einstellungen
  // (Titel mit Symbol, darunter eine Segmentwahl über die volle Breite, etwa Schriftstufe und Thema).
  // Zeilen mit href oder onselect sind Verweise bzw. Knöpfe über die ganze Fläche.
  // Name und Nebenzeile kürzen mit Auslassung; wrap lässt beide umbrechen (große Schrift).
  import Icon from '../foundations/Icon.svelte';
  import Badge from '../display/Badge.svelte';
  import Button from '../actions/Button.svelte';
  import Segmented from '../actions/Segmented.svelte';
  import { FOCUS_RING_INSET, WRAP_WORDS } from '../helpers/classes.js';
  import { PHONE_ROW, PHONE_ROW_ICON, PHONE_GROUP } from './classes.js';

  /**
   * @typedef {{ kind?: 'row', icon: string, label: string, meta?: string, count?: number, href?: string, onselect?: () => void,
   *   action?: { label: string, icon?: string, onclick: () => void } }} MenuRow
   * @typedef {{ kind: 'setting', icon: string, label: string, options: { value: string, label: string }[], value: string,
   *   onchange: (value: string) => void }} MenuSetting
   * @typedef {{ title: string, items: (MenuRow | MenuSetting)[] }} MenuGroup
   * @type {{ groups: MenuGroup[], label?: string, wrap?: boolean, class?: string }}
   */
  let { groups, label = 'Mehr', wrap = false, class: className = '' } = $props();
  const line = $derived(wrap ? WRAP_WORDS : 'truncate');
</script>

<nav data-el="strukturblick/phone-menu" aria-label={label} class={['flex min-w-0 flex-col', className]}>
  {#each groups as group (group.title)}
    <div role="group" aria-label={group.title} class="flex flex-col">
      <p class={['m-0', PHONE_GROUP]} aria-hidden="true">{group.title}</p>
      {#each group.items as item (item.label)}
        {#if item.kind === 'setting'}
          <div class="flex flex-col gap-2 px-3 pt-2 pb-3 sb-linie-unten">
            <span class="flex items-center gap-2 text-sb-klein text-sb-text-2"><Icon name={item.icon} />{item.label}</span>
            <Segmented options={item.options} value={item.value} label={item.label} size="lg" onchange={item.onchange} />
          </div>
        {:else}
          {@const linked = !!(item.href || item.onselect) && !item.action}
          {@const cls = ['w-full', PHONE_ROW, linked && ['cursor-pointer hover:bg-sb-wechsel', FOCUS_RING_INSET]]}
          {#snippet row()}
            <Icon name={item.icon} class={PHONE_ROW_ICON} />
            <span class="flex min-w-0 flex-1 flex-col">
              <span class={line}>{item.label}</span>
              {#if item.meta}<span class={[line, 'text-sb-klein text-sb-text-3']}>{item.meta}</span>{/if}
            </span>
            <span class="flex shrink-0 items-center gap-2 text-sb-text-3">
              {#if item.count !== undefined}<Badge tone="accent" font="mono">{item.count.toLocaleString('de-DE')}</Badge>{/if}
              {#if item.action}
                <Button icon={item.action.icon} onclick={item.action.onclick} size="lg">{item.action.label}</Button>
              {:else if linked}
                <Icon name="chevron-right" />
              {/if}
            </span>
          {/snippet}
          {#if item.href && !item.action}
            <a href={item.href} class={cls}>{@render row()}</a>
          {:else if item.onselect && !item.action}
            <button type="button" onclick={item.onselect} class={cls}>{@render row()}</button>
          {:else}
            <div class={cls}>{@render row()}</div>
          {/if}
        {/if}
      {/each}
    </div>
  {/each}
</nav>
