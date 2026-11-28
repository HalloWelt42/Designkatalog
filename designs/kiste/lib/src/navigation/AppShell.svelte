<script>
  // kiste/app-shell - Hülle einer Ansicht in drei Fassungen über eine Kennung (3.1, 3.2, 5.1 bis 5.4). Die Hülle setzt
  // data-oberflaeche, damit alle Bauteile darin die Größenleiter ihres Geräts nehmen; Grund ist das Karopapier.
  //  - rechner: Spalten Seitenleiste (13rem, eingeklappt 3,5rem), Anfasser 7, Mittelspalte (18,75rem: Baum oder Liste
  //    mit Kopf), Anfasser 7, Inhalt (Seitenkopf, Rollfeld als Container mit Innenrand 24 / 32 / 48, Lücke 32).
  //    noMiddle lässt die Mittelspalte weg (Start, Einstellungen). Die Anfasser ziehen die Breiten (sidebarWidth,
  //    middleWidth in px, bindbar); eingeklappt ist der erste gesperrt.
  //  - tablet (5.3): Seitenleiste als eingeklappte Leiste 4rem, der Baum als Schublade von links (20rem, Schleier),
  //    geöffnet über den Symbolknopf vor dem Seitenkopf (treeIcon, Vorgabe fa-folder-tree; treeOpen, bindbar).
  //  - handy (3.1): eine Spalte, von oben Statusband (Nacht über dem sicheren Bereich), Kopf, Band, Rollfeld
  //    (Innenrand 16 / 16 / 48, Lücke 20), Fuß (Hauptknopf über der Tastatur, Abspielleiste), untere Leiste.
  // Fuß (footer) auch am Tablet und Rechner: eine Zeile unter dem Rollfeld der Inhaltsspalte, haftet also immer unten
  // (Abspielleiste, Auswahlleiste); rendert das Snippet nichts, entfällt die Zeile. Meldungen (toasts) liegen als
  // eigene Ebene über dem Rollfeld in derselben Rasterzelle: am Telefon oben unter dem Kopf, am Tablet unten mittig,
  // am Rechner unten rechts, immer über dem Fuß; der Stapel ist eine ToastStack-Region (aria-live).
  // form auto wählt nach der Fensterbreite (bis 599 Telefon, bis 1023 Tablet, sonst Rechner). Dokument und Körper
  // rollen nie; jede Fassung hat genau ein Rollfeld. preview setzt die Hülle in eine Musterfläche (füllt ihren
  // Behälter statt des Fensters). Snippets bekommen { form, scrolled, collapsed, openTree }.
  import IconButton from '../actions/IconButton.svelte';
  import ResizeHandle from './ResizeHandle.svelte';
  import Drawer from '../overlays/Drawer.svelte';
  import ToastStack from '../feedback/ToastStack.svelte';

  /**
   * @typedef {{ form: 'rechner' | 'tablet' | 'handy', scrolled: boolean, collapsed: boolean, openTree: () => void }} Ctx
   * @type {{
   *   form?: 'auto' | 'rechner' | 'tablet' | 'handy', preview?: boolean, noMiddle?: boolean,
   *   collapsed?: boolean, sidebarWidth?: number, middleWidth?: number, treeOpen?: boolean, treeLabel?: string, treeIcon?: string,
   *   label?: string, class?: string,
   *   sidebar?: import('svelte').Snippet<[Ctx]>, middleHead?: import('svelte').Snippet<[Ctx]>, middle?: import('svelte').Snippet<[Ctx]>,
   *   header?: import('svelte').Snippet<[Ctx]>, band?: import('svelte').Snippet<[Ctx]>, children?: import('svelte').Snippet<[Ctx]>,
   *   footer?: import('svelte').Snippet<[Ctx]>, tabbar?: import('svelte').Snippet<[Ctx]>, toasts?: import('svelte').Snippet<[Ctx]>
   * }}
   */
  let {
    form = 'auto',
    preview = false,
    noMiddle = false,
    collapsed = $bindable(false),
    sidebarWidth = $bindable(),
    middleWidth = $bindable(),
    treeOpen = $bindable(false),
    treeLabel = 'Lager',
    treeIcon = 'folder-tree',
    label = 'Kiste',
    class: className = '',
    sidebar,
    middleHead,
    middle,
    header,
    band,
    children,
    footer,
    tabbar,
    toasts,
  } = $props();

  const uid = $props.id();

  // auto: Fensterbreite nach 5.1 (die App selbst setzt die Fassung über form)
  let widthForm = $state(/** @type {'rechner' | 'tablet' | 'handy'} */ ('rechner'));
  $effect(() => {
    if (form !== 'auto') return;
    const phone = matchMedia('(max-width: 599px)');
    const tablet = matchMedia('(max-width: 1023px)');
    const sync = () => (widthForm = phone.matches ? 'handy' : tablet.matches ? 'tablet' : 'rechner');
    sync();
    phone.addEventListener('change', sync);
    tablet.addEventListener('change', sync);
    return () => {
      phone.removeEventListener('change', sync);
      tablet.removeEventListener('change', sync);
    };
  });
  const shape = $derived(form === 'auto' ? widthForm : form);

  let scrolled = $state(false);
  const ctx = $derived({ form: shape, scrolled, collapsed: shape === 'tablet' || collapsed, openTree: () => (treeOpen = true) });

  const columns = $derived.by(() => {
    if (shape === 'tablet') return '4rem minmax(0, 1fr)';
    const side = collapsed ? 'var(--ki-leiste-zu)' : sidebarWidth ? `${sidebarWidth}px` : 'var(--ki-leiste)';
    const mid = middleWidth ? `${middleWidth}px` : 'var(--ki-mitte)';
    return noMiddle || !middle
      ? `${side} var(--ki-anfasser) minmax(0, 1fr)`
      : `${side} var(--ki-anfasser) ${mid} var(--ki-anfasser) minmax(0, 1fr)`;
  });

  /** @param {Event} event */
  function onscroll(event) {
    scrolled = /** @type {HTMLElement} */ (event.currentTarget).scrollTop > 40;
  }

  // eine Lage je Fall: in der Musterfläche relativ in voller Größe des Behälters, sonst fest über dem ganzen Fenster
  // (Dokument und Körper rollen nie; nur das Rollfeld der Fassung rollt)
  const ROOT = 'ki-karo isolate overflow-hidden text-ki-tinte';
  const PLACE = $derived(preview ? 'relative h-full w-full' : 'fixed inset-0');
  const MIDDLE = 'grid min-w-0 grid-rows-[auto_minmax(0,1fr)] bg-ki-papier';
  const MIDDLE_HEAD = 'grid min-h-16 grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2 border-b border-ki-papier-linie px-4 py-3';
  const MIDDLE_BODY = 'min-h-0 overflow-x-clip overflow-y-auto px-2 pt-3 pb-8';
  const HEADER = 'border-b border-ki-papier-linie bg-ki-papier px-ki-seitenrand py-4';
  const SCROLL_DESK =
    '@container col-start-1 row-start-2 flex min-h-0 flex-col gap-8 overflow-x-clip overflow-y-auto px-ki-seitenrand pt-6 pb-12 [&>*]:min-w-0 [&>*]:flex-none';
  const FOOT_DESK = 'col-start-1 row-start-3 grid gap-2 border-t border-ki-papier-linie bg-ki-papier px-ki-seitenrand py-3 empty:hidden';
  /** Ebene der Meldungen über dem Rollfeld (gleiche Rasterzelle), nach Fassung platziert */
  const TOASTS = {
    handy: 'pointer-events-none z-[5] col-start-1 row-start-4 grid self-start px-4 pt-2 [&>*]:pointer-events-auto',
    tablet: 'pointer-events-none z-30 col-start-1 row-start-2 grid w-[min(24rem,calc(100%-2rem))] self-end justify-self-center mb-6 [&>*]:pointer-events-auto',
    rechner: 'pointer-events-none z-30 col-start-1 row-start-2 grid w-[min(23.75rem,calc(100%-3rem))] self-end justify-self-end mr-6 mb-6 [&>*]:pointer-events-auto',
  };
</script>

{#if shape === 'handy'}
  <div
    data-el="kiste/app-shell"
    data-oberflaeche="handy"
    class={[ROOT, PLACE, 'grid grid-cols-[minmax(0,1fr)] grid-rows-[auto_auto_auto_minmax(0,1fr)_auto_auto] px-[env(safe-area-inset-left,0px)]', className]}
  >
    <div class="h-[env(safe-area-inset-top,0px)] bg-ki-nacht" aria-hidden="true"></div>
    <div class="row-start-2">{@render header?.(ctx)}</div>
    <div class="row-start-3">{@render band?.(ctx)}</div>
    <main aria-label={label} class="col-start-1 row-start-4 flex min-h-0 flex-col gap-5 overflow-x-clip overflow-y-auto overscroll-contain px-4 pt-4 pb-12 [&>*]:min-w-0 [&>*]:flex-none" {onscroll}>
      {@render children?.(ctx)}
    </main>
    {#if toasts}
      <div class={TOASTS.handy}><ToastStack placement="inline">{@render toasts(ctx)}</ToastStack></div>
    {/if}
    {#if footer}
      <div class={['col-start-1 row-start-5 grid gap-2 border-t border-ki-papier-linie bg-ki-papier px-4 pt-3 empty:hidden', tabbar ? 'pb-3' : 'pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))]']}>
        {@render footer(ctx)}
      </div>
    {/if}
    <div class="col-start-1 row-start-6">{@render tabbar?.(ctx)}</div>
  </div>
{:else}
  <div
    data-el="kiste/app-shell"
    data-oberflaeche={shape}
    style:grid-template-columns={columns}
    class={[ROOT, PLACE, 'grid grid-rows-[minmax(0,1fr)]', className]}
  >
    <div class="min-w-0 overflow-hidden">{@render sidebar?.(ctx)}</div>
    {#if shape === 'rechner'}
      <ResizeHandle
        label="Breite der Seitenleiste ziehen"
        value={sidebarWidth ?? 208}
        min={160}
        max={320}
        initial={208}
        disabled={collapsed}
        reason="Die Seitenleiste ist eingeklappt"
        onchange={(v) => (sidebarWidth = v)}
      />
      {#if middle && !noMiddle}
        <aside id="{uid}-mitte" aria-label={treeLabel} class={MIDDLE}>
          <div class={MIDDLE_HEAD}>{@render middleHead?.(ctx)}</div>
          <div class={MIDDLE_BODY}>{@render middle(ctx)}</div>
        </aside>
        <ResizeHandle
          label="Breite des Baums ziehen"
          value={middleWidth ?? 300}
          min={220}
          max={480}
          initial={300}
          controls="{uid}-mitte"
          onchange={(v) => (middleWidth = v)}
        />
      {/if}
    {/if}
    <section aria-label={label} class="grid min-w-0 grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto]">
      <div class={['col-start-1 row-start-1', HEADER, shape === 'tablet' && middle && 'flex items-start gap-3']}>
        {#if shape === 'tablet' && middle && !noMiddle}
          <IconButton icon={treeIcon} label="{treeLabel} öffnen" aria-expanded={treeOpen} onclick={() => (treeOpen = true)} />
        {/if}
        <div class="min-w-0 flex-1">{@render header?.(ctx)}</div>
      </div>
      <main class={SCROLL_DESK}>
        {@render children?.(ctx)}
      </main>
      {#if toasts}
        <div class={TOASTS[shape]}><ToastStack placement="inline">{@render toasts(ctx)}</ToastStack></div>
      {/if}
      {#if footer}
        <div class={FOOT_DESK}>{@render footer(ctx)}</div>
      {/if}
    </section>
    {#if shape === 'tablet' && middle && !noMiddle}
      <Drawer bind:open={treeOpen} side="left" title={treeLabel} {preview} size="baum">
        {#if middleHead}<div class="mb-3 grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2">{@render middleHead(ctx)}</div>{/if}
        {@render middle(ctx)}
      </Drawer>
    {/if}
  </div>
{/if}
