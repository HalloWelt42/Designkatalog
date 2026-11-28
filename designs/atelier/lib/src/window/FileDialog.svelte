<script>
  // atelier/file-dialog - Datei öffnen und sichern (G3): Dialog 860 px. Oben eine Leiste mit Zurück und Vor
  // (Symbolknöpfe, gesperrt mit Grund), dem Pfad als Brotkrumen (G5) und rechts der Ansicht als Segment (Symbole,
  // Liste, Spalten); links eine Spalte 180 px mit den Orten (atelier/sidebar-nav), in der Mitte der Inhalt des Ordners
  // (Snippet browser: Spalten- oder Symbolansicht aus data), unten Name und Format (Snippet fields), Fuß Abbrechen und
  // Öffnen bzw. Sichern als Hauptknopf; der Hauptknopf nennt seinen Grund, solange er nicht geht (confirmReason).
  // Enter in einem Feld bestätigt. preview zeigt ihn in der Musterfläche.
  import Dialog from '../overlays/Dialog.svelte';
  import Button from '../actions/Button.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import Segmented from '../actions/Segmented.svelte';
  import Breadcrumb from '../navigation/Breadcrumb.svelte';
  import SidebarNav from '../navigation/SidebarNav.svelte';
  import { WINDOW_SIDE, WINDOW_SPLIT } from './classes.js';

  /**
   * @type {{
   *   open?: boolean, mode?: 'open' | 'save', title?: string,
   *   path: import('../navigation/Breadcrumb.svelte').Crumb[], places: { title?: string, items: any[] }[], place?: string,
   *   view?: string, canBack?: boolean, canForward?: boolean, onback?: () => void, onforward?: () => void,
   *   onnavigate?: (item: import('../navigation/Breadcrumb.svelte').Crumb, index: number) => void,
   *   confirmLabel?: string, confirmDisabled?: boolean, confirmReason?: string, preview?: boolean,
   *   onconfirm?: () => void, onclose?: () => void,
   *   browser: import('svelte').Snippet<[string]>, fields?: import('svelte').Snippet, class?: string
   * }}
   */
  let {
    open = $bindable(false),
    mode = 'open',
    title,
    path,
    places,
    place = $bindable(),
    view = $bindable('spalten'),
    canBack = false,
    canForward = false,
    onback,
    onforward,
    onnavigate,
    confirmLabel,
    confirmDisabled = false,
    confirmReason,
    preview = false,
    onconfirm,
    onclose,
    browser,
    fields,
    class: className = '',
  } = $props();

  const views = [
    { value: 'symbole', label: 'Symbole', icon: 'table-cells-large' },
    { value: 'liste', label: 'Liste', icon: 'list' },
    { value: 'spalten', label: 'Spalten', icon: 'table-columns' },
  ];
  const heading = $derived(title ?? (mode === 'save' ? 'Sichern unter' : 'Öffnen'));
  const confirmText = $derived(confirmLabel ?? (mode === 'save' ? 'Sichern' : 'Öffnen'));

  function confirm() {
    if (confirmDisabled) return;
    onconfirm?.();
  }
</script>

<Dialog bind:open title={heading} size="datei" flush {preview} {onclose} onconfirm={confirm} class={className}>
  <div data-el="atelier/file-dialog" class="flex min-h-0 flex-col">
    <div class="flex min-h-at-reiterzeile flex-wrap items-center gap-at-l4 bg-at-leiste px-at-l6 py-at-l2 shadow-[inset_0_-1px_0_var(--at-rand)]">
      <IconButton label="Zurück" icon="chevron-left" disabled={!canBack} reason="Noch kein vorheriger Ordner" onclick={onback} />
      <IconButton label="Vor" icon="chevron-right" disabled={!canForward} reason="Kein nächster Ordner" onclick={onforward} />
      <Breadcrumb items={path} max={4} {onnavigate} class="min-w-0 flex-1" />
      <Segmented options={views} bind:value={view} label="Ansicht" iconOnly />
    </div>
    <div class={[WINDOW_SPLIT, 'h-[min(calc(20rem*var(--at-faktor)),55vh)]']}>
      <div class={WINDOW_SIDE}><SidebarNav groups={places} bind:value={place} label="Orte" /></div>
      <div class="min-h-0 min-w-0 overflow-auto bg-at-feld">{@render browser(view)}</div>
    </div>
    {#if fields}
      <div class="grid gap-at-l6 px-at-l12 py-at-l8 shadow-[inset_0_1px_0_var(--at-rand)] @container">{@render fields()}</div>
    {/if}
  </div>
  {#snippet footer()}
    <Button onclick={() => ((open = false), onclose?.())}>Abbrechen</Button>
    <Button variant="primary" disabled={confirmDisabled} reason={confirmReason} onclick={confirm}>{confirmText}</Button>
  {/snippet}
</Dialog>
