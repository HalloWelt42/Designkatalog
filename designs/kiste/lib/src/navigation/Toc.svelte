<script>
  // kiste/toc - Inhaltsverzeichnis (Abschnitt 4): die Themenliste links im Hilfefenster (220 breit), Einträge wie die
  // Navigation (NavItem) ohne Symbol, eingerückt um 12 je Ebene (level 0 bis 2), das aktive Thema als Tintenfläche mit
  // aria-current="location". Über der Liste eine Mono-Beschriftung (title). Verweise auf Anker oder Tasten (onselect).
  import NavItem from './NavItem.svelte';
  import { EYEBROW } from '../foundations/classes.js';

  /**
   * @type {{ items: { id: string, label: string, level?: number, href?: string }[], value?: string, title?: string,
   *   label?: string, onselect?: (id: string) => void, class?: string }}
   */
  let { items, value = $bindable(), title = 'Themen', label = 'Inhalt', onselect, class: className = '' } = $props();
</script>

<nav data-el="kiste/toc" aria-label={label} class={['grid content-start gap-0.5', className]}>
  {#if title}<p class={[EYEBROW, 'px-3 pb-1 tracking-[0.14em]']}>{title}</p>{/if}
  {#each items as item (item.id)}
    <NavItem
      label={item.label}
      href={item.href}
      level={item.level ?? 0}
      active={item.id === value}
      current="location"
      onclick={(/** @type {MouseEvent} */ e) => {
        if (item.href?.startsWith('#')) e.preventDefault();
        value = item.id;
        onselect?.(item.id);
      }}
    />
  {/each}
</nav>
