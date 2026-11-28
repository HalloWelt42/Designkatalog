<script>
  // strukturblick/shell - App-Raster der Schale (Vorgabe B1, B12, 7.13): Kopf über allem, darunter Leiste,
  // Hauptbereich und Inspektor, unten der Fuß. Die Seite rollt nie, nur die Felder darin. Höhe gibt der Träger vor
  // (Vorgabe 100vh). Ist der Container "schale" und schaltet nach der eigenen Breite (Lehre 8):
  //   unter 80rem     Inspektor fest 300 px
  //   unter 68,75rem  Inspektor klappt als Tafel über den Inhalt: aus, bis der Auslöser ihn öffnet; dann rechts
  //                   zwischen Kopf und Fuß, schwebend über einem Abdunkeln, mit Fokusfalle und Escape
  //   unter 56,25rem  Leiste 56 px, nur Symbole (die Seitenleiste schaltet selbst über ihren Container)
  // Der Auslöser kommt als Snippet in main und erscheint nur, wenn der Inspektor als Tafel klappt:
  //   {#snippet main(inspectorToggle)} ... {@render inspectorToggle()} ... {/snippet}
  import IconButton from '../actions/IconButton.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import Backdrop from '../overlays/Backdrop.svelte';
  import { modal } from '../overlays/modal.js';
  import { BAR_INSPECTOR } from './classes.js';

  /**
   * @type {{
   *   header: import('svelte').Snippet, sidebar: import('svelte').Snippet,
   *   main: import('svelte').Snippet<[import('svelte').Snippet]>, inspector?: import('svelte').Snippet,
   *   footer?: import('svelte').Snippet, inspectorOpen?: boolean, inspectorLabel?: string, class?: string
   * }}
   */
  let {
    header,
    sidebar,
    main,
    inspector,
    footer,
    inspectorOpen = $bindable(false),
    inspectorLabel = 'Inspektor',
    class: className = 'h-screen',
  } = $props();

  // Breite, ab der der Inspektor als Tafel klappt (68,75rem = 1100 px bei 16 px)
  const PANEL_BELOW_REM = 68.75;
  let width = $state(0);
  let rem = $state(16);
  const asPanel = $derived(width > 0 && width < PANEL_BELOW_REM * rem);
  const panelOpen = $derived(asPanel && inspectorOpen);
  // Fokusfalle nur, wenn jemand die Tafel geöffnet hat; offen eingehängt nimmt sie der Seite nie den Fokus
  let opened = $state(false);

  function toggle() {
    inspectorOpen = !inspectorOpen;
    opened = inspectorOpen;
  }

  function closePanel() {
    inspectorOpen = false;
    opened = false;
  }

  $effect(() => {
    rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  });

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (event.key === 'Escape' && panelOpen) {
      event.preventDefault();
      event.stopPropagation();
      closePanel();
    }
  }
</script>

{#snippet inspectorToggle()}
  {#if inspector}
    <span class="hidden @max-[68.75rem]/schale:contents">
      <IconButton
        icon="table-columns"
        label="{inspectorLabel} zeigen"
        pressed={inspectorOpen}
        aria-expanded={inspectorOpen}
        onclick={toggle}
      />
    </span>
  {/if}
{/snippet}

<div data-el="strukturblick/shell" bind:clientWidth={width} class={['@container/schale relative min-h-0 overflow-hidden', className]}>
  <div
    class={[
      'grid h-full grid-cols-[var(--sb-leiste-breite)_minmax(0,1fr)_var(--sb-inspektor-breite)] grid-rows-[auto_minmax(0,1fr)_auto]',
      "[grid-template-areas:'kopf_kopf_kopf'_'leiste_haupt_inspektor'_'fuss_fuss_fuss']",
      '@max-[80rem]/schale:grid-cols-[var(--sb-leiste-breite)_minmax(0,1fr)_18.75rem]',
      "@max-[68.75rem]/schale:grid-cols-[var(--sb-leiste-breite)_minmax(0,1fr)] @max-[68.75rem]/schale:[grid-template-areas:'kopf_kopf'_'leiste_haupt'_'fuss_fuss']",
      '@max-[56.25rem]/schale:grid-cols-[3.5rem_minmax(0,1fr)]',
    ]}
  >
    <div class="relative z-3 min-w-0 [grid-area:kopf]">{@render header()}</div>
    <div class="grid min-h-0 min-w-0 [grid-area:leiste]">{@render sidebar()}</div>
    <main class="flex min-h-0 min-w-0 flex-col bg-sb-panel [grid-area:haupt]">{@render main(inspectorToggle)}</main>
    {#if inspector}
      <aside
        aria-label={inspectorLabel}
        role={panelOpen ? 'dialog' : undefined}
        aria-modal={panelOpen ? 'true' : undefined}
        use:modal={{ active: panelOpen && opened }}
        {onkeydown}
        class={[
          'flex min-h-0 min-w-0 flex-col [grid-area:inspektor]',
          BAR_INSPECTOR,
          '@max-[68.75rem]/schale:absolute @max-[68.75rem]/schale:top-(--sb-kopf-hoehe) @max-[68.75rem]/schale:right-0 @max-[68.75rem]/schale:bottom-(--sb-fuss-hoehe)',
          '@max-[68.75rem]/schale:w-(--sb-inspektor-breite) @max-[68.75rem]/schale:max-w-[calc(100%-2rem)] @max-[68.75rem]/schale:sb-schwebend',
          '@max-[68.75rem]/schale:z-25',
          !inspectorOpen && '@max-[68.75rem]/schale:hidden',
        ]}
      >
        {#if panelOpen}
          <div class="flex flex-none items-center gap-2 pt-2 pr-2 pl-3">
            <span class="min-w-0 flex-1 truncate sb-etikett">{inspectorLabel}</span>
            <CloseButton label="{inspectorLabel} schließen (Esc)" onclick={closePanel} />
          </div>
        {/if}
        <div class="min-h-0 flex-1 overflow-y-auto px-3 pb-4 [overflow-wrap:anywhere]">{@render inspector()}</div>
      </aside>
      {#if panelOpen}
        <Backdrop contained onclick={closePanel} />
      {/if}
    {/if}
    {#if footer}<div class="relative z-3 min-w-0 [grid-area:fuss]">{@render footer()}</div>{/if}
  </div>
</div>
