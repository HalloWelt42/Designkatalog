<script>
  // atelier/menu-button - Knopf mit Aufklappmenü (B3 am Knopf, Palettenmenü der Tafel, ausgelassene Glieder der
  // Brotkrumen): Knopf (Button mit Pfeil) oder Symbolknopf (icon ohne Wort), darunter das Aufklappmenü atelier/menu,
  // linksbündig oder rechtsbündig 1 px unter dem Knopf, immer im Fenster (oberste Ebene, rückt am Rand zurück).
  // Klick, Enter, Leertaste und Pfeil runter öffnen mit Fokus auf der ersten Zeile, Pfeil hoch auf der letzten;
  // Esc, Tab und Klick daneben schließen, der Fokus kehrt zum Knopf zurück. Eine Wahl ruft onselect und schließt.
  import Button from '../actions/Button.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import MenuList from './MenuList.svelte';
  import { onPointerOutside } from '../helpers/focus.js';
  import { keepInViewport, topLayer } from '../helpers/viewport.js';
  import { LAYER } from './classes.js';

  /**
   * @type {{
   *   label: string, items: import('./MenuList.svelte').MenuEntry[], icon?: string, iconOnly?: boolean,
   *   variant?: 'standard' | 'quiet', size?: 'md' | 'sm', iconSize?: 'xs' | 'md' | 'tab' | 'bar',
   *   align?: 'start' | 'end', open?: boolean, keepOpen?: boolean, disabled?: boolean, reason?: string,
   *   onselect?: (entry: import('./MenuList.svelte').MenuEntry) => void, class?: string
   * }}
   */
  let {
    label,
    items,
    icon,
    iconOnly = false,
    variant = 'standard',
    size = 'md',
    iconSize = 'md',
    align = 'start',
    open = $bindable(false),
    keepOpen = false,
    disabled = false,
    reason,
    onselect,
    class: className = '',
  } = $props();

  const uid = $props.id();
  /** @type {HTMLSpanElement | undefined} */
  let anchor = $state();
  /** @type {HTMLDivElement | undefined} */
  let panel = $state();
  /** @type {false | 'first' | 'last'} */
  let start = $state('first');

  const trigger = () => /** @type {HTMLElement | null | undefined} */ (anchor?.querySelector('button, a'));

  /** @param {false | 'first' | 'last'} where */
  function show(where) {
    start = where;
    open = true;
  }
  function hide(refocus = true) {
    open = false;
    if (refocus) trigger()?.focus();
  }

  $effect(() => {
    if (!open) return;
    return onPointerOutside(() => [anchor, panel], () => hide(false));
  });

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (disabled || open) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      show(event.key === 'ArrowDown' ? 'first' : 'last');
    }
  }

  /** @param {import('./MenuList.svelte').MenuEntry} entry */
  function choose(entry) {
    onselect?.(entry);
    if (!keepOpen) hide();
  }
</script>

<span bind:this={anchor} class={['inline-flex', className]}>
  {#if iconOnly && icon}
    <IconButton
      data-el="atelier/menu-button"
      {label}
      {icon}
      size={iconSize}
      {disabled}
      {reason}
      aria-haspopup="menu"
      aria-expanded={open ? 'true' : 'false'}
      aria-controls={open ? `${uid}-menue` : undefined}
      class="aria-expanded:bg-at-hover aria-expanded:text-at-text"
      {onkeydown}
      onclick={() => (open ? hide() : show('first'))}
    />
  {:else}
    <Button
      data-el="atelier/menu-button"
      variant={variant === 'quiet' ? 'quiet' : 'standard'}
      {size}
      {icon}
      iconRight="chevron-down"
      {disabled}
      {reason}
      aria-haspopup="menu"
      aria-expanded={open ? 'true' : 'false'}
      aria-controls={open ? `${uid}-menue` : undefined}
      class="aria-expanded:bg-at-hover"
      {onkeydown}
      onclick={() => (open ? hide() : show('first'))}
    >
      {label}
    </Button>
  {/if}
</span>

{#if open && anchor}
  <div
    bind:this={panel}
    class={['fixed m-0 overflow-visible border-0 bg-transparent p-0 text-at-text', LAYER.menue]}
    use:topLayer
    use:keepInViewport={{ anchor, axis: 'both', align, offset: 1 }}
  >
    <MenuList
      id="{uid}-menue"
      {items}
      {label}
      autofocus={start}
      onselect={choose}
      onclose={(reason) => (reason === 'escape' || reason === 'tab' ? hide() : undefined)}
    />
  </div>
{/if}
