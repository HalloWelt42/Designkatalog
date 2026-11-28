<script>
  // kiste/sidebar - Seitenleiste der Rechner-Hülle (3.2, r08) auf --ki-papier-weich: Kopf 64 mit Markenzeichen und
  // Einklappen, Navigation (Nav) rollt für sich, Fuß mit Vorgängen, Hilfe, Einstellungen, Verwaltung, dem Nutzer
  // (Avatar, Name, Haushalt, Abmelden) und der Fassung mit Leuchte und Themawechsel. Eine Kennung, drei Fassungen:
  // offen (Rechner, 208 breit), eingeklappt (56 breit, nur Symbole, Kopf senkrecht) und Tablet (5.3: immer eingeklappt,
  // 64 breit, Einträge 44 hoch, Zahl als Marke am Symbol, ohne Einklappen). collapsed ist bindbar; der Knopf
  // fa-angles-left / fa-angles-right schaltet. Die Breite trägt die Hülle (AppShell); hier nur der Inhalt.
  import Brand from './Brand.svelte';
  import Nav from './Nav.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import Avatar from '../display/Avatar.svelte';
  import StatusLight from '../display/StatusLight.svelte';
  import { TRUNCATE } from '../helpers/classes.js';
  import {
    SIDEBAR,
    SIDEBAR_HEAD,
    SIDEBAR_HEAD_COLLAPSED,
    SIDEBAR_NAV,
    SIDEBAR_FOOT,
    SIDEBAR_USER,
    SIDEBAR_USER_OPEN,
    SIDEBAR_VERSION,
    SIDEBAR_VERSION_OPEN,
    SIDEBAR_CENTER,
    SIDEBAR_VERSION_CENTER,
  } from './classes.js';

  /**
   * @type {{
   *   items: any[], footerItems?: any[], value?: string, collapsed?: boolean, form?: 'rechner' | 'tablet',
   *   brand?: string, brandHref?: string, label?: string,
   *   user?: { name: string, detail?: string, initial?: string }, onlogout?: () => void,
   *   version?: string, status?: 'verbunden' | 'last' | 'getrennt', statusLabel?: string, ontheme?: () => void,
   *   onselect?: (id: string) => void, class?: string
   * }}
   */
  let {
    items,
    footerItems = [],
    value = $bindable(),
    collapsed = $bindable(false),
    form = 'rechner',
    brand = 'Kiste',
    brandHref,
    label = 'Bereiche',
    user,
    onlogout,
    version,
    status = 'verbunden',
    statusLabel = 'Verbunden mit dem Dienst',
    ontheme,
    onselect,
    class: className = '',
  } = $props();

  const folded = $derived(form === 'tablet' || collapsed);
</script>

<aside data-el="kiste/sidebar" class={[SIDEBAR, className]}>
  <div class={[SIDEBAR_HEAD, folded && SIDEBAR_HEAD_COLLAPSED]}>
    <Brand name={brand} href={brandHref} compact={folded} />
    {#if form === 'rechner'}
      <IconButton
        variant="bare"
        size="sm"
        icon={collapsed ? 'angles-right' : 'angles-left'}
        label={collapsed ? 'Seitenleiste ausklappen' : 'Seitenleiste einklappen'}
        aria-expanded={!collapsed}
        onclick={() => (collapsed = !collapsed)}
      />
    {/if}
  </div>
  <div class={SIDEBAR_NAV}>
    <Nav {items} bind:value {label} collapsed={folded} {onselect} />
  </div>
  <div class={SIDEBAR_FOOT}>
    {#if footerItems.length}
      <Nav items={footerItems} bind:value label="Weitere Bereiche" collapsed={folded} {onselect} />
    {/if}
    {#if user}
      <div class={[SIDEBAR_USER, folded ? SIDEBAR_CENTER : SIDEBAR_USER_OPEN]}>
        <Avatar name={user.name} initial={user.initial} />
        {#if !folded}
          <span class="grid min-w-0 leading-tight">
            <strong class="font-semibold">{user.name}</strong>
            {#if user.detail}<small class={[TRUNCATE, 'text-ki-klein text-ki-tinte-leise']}>{user.detail}</small>{/if}
          </span>
        {/if}
        {#if onlogout}
          <IconButton variant="bare" size="sm" icon="right-from-bracket" label="Abmelden" onclick={onlogout} />
        {/if}
      </div>
    {/if}
    {#if version || ontheme}
      <div class={[SIDEBAR_VERSION, folded ? SIDEBAR_VERSION_CENTER : SIDEBAR_VERSION_OPEN]}>
        <StatusLight state={status} label={statusLabel} />
        {#if !folded && version}<span class="flex-1 whitespace-nowrap">{version}</span>{/if}
        {#if ontheme}
          <IconButton variant="bare" size="sm" icon="circle-half-stroke" label="Zwischen hellem und dunklem Thema wechseln" onclick={ontheme} />
        {/if}
      </div>
    {/if}
  </div>
</aside>
