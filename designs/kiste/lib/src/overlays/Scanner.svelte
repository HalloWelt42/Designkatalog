<script>
  // kiste/scanner - Scanner (B29, h17, r42) als Nachtfläche in beiden Themen, damit das Kamerabild ruhig steht. Eine
  // Kennung, zwei Fassungen:
  //  - handy: Vollfläche über allem (Ebene 15) mit fester Rasterzeile je Teil (fehlt der Zielort, rutscht nichts nach
  //    oben): Kopf mit Schließen, Titel und Licht; Modi in zwei Reihen (Wahlreihe, aktiv als helle Fläche); Zielort
  //    ("Neues kommt nach Kühlschrank", Ändern in Messingschrift); Anzahl für den nächsten Scan (Snippet
  //    amount mit den Stufen aus forms; über 1 hervorgehoben: Fläche --ki-nacht-weich, Symbol fa-layer-group Messing,
  //    Ersatz 1.15 für den Messingrand); Sucher mit quadratischem Rahmen 3 px (höchstens 240), nach dem Scan kurz Moos
  //    oder Ochsenblut mit 22 % Tönung statt Vibration (flash); Ergebnis (Snippet result) und Protokoll (log, das
  //    Jüngste oben, leise Zeilen haben nichts gebucht) rollen gemeinsam, höchstens 44 % der Höhe; Fuß mit "Code
  //    tippen" und "Fertig" (Snippet footer).
  //  - schublade (Rechner, Tablet): dieselben Teile untereinander in einer Schublade (Drawer tone nacht).
  // Alle Bauteile darin nehmen das dunkle Thema (ki-dunkel); der Rahmen des Suchers ist Zielhilfe, kein Bedienelement.
  import Icon from '../foundations/Icon.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import Segmented from '../actions/Segmented.svelte';
  import Drawer from './Drawer.svelte';
  import Log from '../display/Log.svelte';
  import LogRow from '../display/LogRow.svelte';
  import { modal, isPhoneWidth } from './modal.js';
  import { LAYER, NIGHT } from './classes.js';

  /**
   * @type {{
   *   open?: boolean, form?: 'auto' | 'handy' | 'schublade', title?: string, preview?: boolean,
   *   modes?: { value: string, label: string, icon?: string }[], mode?: string,
   *   target?: { label: string, name: string }, ontarget?: () => void, more?: boolean, moreText?: string,
   *   light?: boolean, flash?: 'gut' | 'gefahr' | null, hint?: { title: string, text?: string },
   *   log?: { id: string, icon: string, name: string, detail: string, quiet?: boolean }[], onclose?: () => void, class?: string,
   *   amount?: import('svelte').Snippet, camera?: import('svelte').Snippet, result?: import('svelte').Snippet, footer?: import('svelte').Snippet
   * }}
   */
  let {
    open = $bindable(false),
    form = 'auto',
    title = 'Scanner',
    preview = false,
    modes = [
      { value: 'einbuchen', label: 'Einbuchen' },
      { value: 'verbrauchen', label: 'Verbrauchen' },
      { value: 'nachschlagen', label: 'Nachschlagen' },
      { value: 'umraeumen', label: 'Umräumen' },
    ],
    mode = $bindable(modes[0]?.value),
    target,
    ontarget,
    more = false,
    moreText,
    light = $bindable(false),
    flash = null,
    hint = { title: 'Code in den Rahmen halten', text: 'Etikett, Strichcode oder Buchnummer' },
    log = [],
    onclose,
    class: className = '',
    amount,
    camera,
    result,
    footer,
  } = $props();

  const id = $props.id();
  const shape = $derived(form === 'auto' ? (isPhoneWidth() ? 'handy' : 'schublade') : form);
  const FRAME = { gut: 'border-ki-gut bg-ki-gut/22', gefahr: 'border-ki-gefahr bg-ki-gefahr/22' };
  const BOX = 'rounded-ki-2 border border-ki-nacht-linie';

  function close() {
    open = false;
    onclose?.();
  }
  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (event.key !== 'Escape' || preview) return;
    event.preventDefault();
    close();
  }
</script>

{#snippet parts(/** @type {boolean} */ phone)}
  <div class={phone ? 'row-start-2 mx-4' : ''}>
    <Segmented options={modes} bind:value={mode} label="Art des Scans" columns={2} />
  </div>
  {#if target}
    <div class={[phone ? 'row-start-3 mx-4 mt-2' : '', BOX, 'grid min-h-ki-griff grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-1 pr-1 pl-3 text-ki-klein text-ki-auf-nacht-leise']}>
      <Icon name="location-dot" />
      <span class="grid min-w-0">{target.label}<strong class="truncate text-ki-grund font-semibold text-ki-auf-nacht">{target.name}</strong></span>
      {#if ontarget}
        <button
          type="button"
          onclick={ontarget}
          class="ki-taste min-h-ki-griff-klein rounded-ki-2 px-3 font-semibold text-ki-messing-schrift cursor-pointer hover:bg-ki-nacht-linie focus-visible:bg-ki-messing focus-visible:text-ki-auf-messing"
          >Ändern</button
        >
      {/if}
    </div>
  {/if}
  {#if amount}
    <div
      class={[
        phone ? 'row-start-4 mx-4 mt-2' : '',
        BOX,
        'grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-1 pr-1 pl-3 text-ki-klein',
        more ? 'bg-ki-nacht-weich font-semibold text-ki-auf-nacht' : 'text-ki-auf-nacht-leise',
      ]}
    >
      <Icon name="layer-group" class={more ? 'text-ki-messing' : ''} />
      <span class="min-w-0">{moreText ?? 'Jeder Scan zählt 1'}</span>
      {@render amount()}
    </div>
  {/if}
  <div
    class={[
      phone ? 'row-start-5 mx-4 my-3' : 'min-h-60',
      'relative grid min-h-30 grid-rows-[minmax(0,1fr)_auto] items-center justify-items-center gap-3 overflow-hidden rounded-ki-3 border border-ki-nacht-linie bg-ki-nacht-weich p-3 text-center',
    ]}
  >
    {#if camera}<div class="absolute inset-0 [&_img]:h-full [&_img]:w-full [&_video]:h-full [&_video]:w-full">{@render camera()}</div>{/if}
    <div class={['relative aspect-square h-full max-h-60 max-w-full rounded-ki-3 border-3', flash ? FRAME[flash] : 'border-ki-auf-nacht']} aria-hidden="true"></div>
    {#if hint}
      <p class="relative max-w-[30ch] px-4 text-ki-klein text-ki-auf-nacht-leise" role="status">
        <strong class="block text-ki-grund text-ki-auf-nacht">{hint.title}</strong>{hint.text ?? ''}
      </p>
    {/if}
  </div>
  {#if result || log.length}
    <div class={[phone ? 'row-start-6 max-h-[44dvh] overflow-y-auto' : '', 'grid content-start gap-2']}>
      {#if result}<div class={phone ? 'mx-4' : ''}>{@render result()}</div>{/if}
      {#if log.length}
        <Log label="Gescannt" tone="nacht" class={phone ? 'mx-4' : ''}>
          {#each log as row (row.id)}
            <LogRow icon={row.icon} text={row.name} detail={row.detail} quiet={row.quiet} levelLabel={row.quiet ? 'Nichts gebucht' : 'Gebucht'} />
          {/each}
        </Log>
      {/if}
    </div>
  {/if}
{/snippet}

{#if shape === 'handy'}
  {#if open}
    <div
      data-el="kiste/scanner"
      data-oberflaeche={form === 'auto' ? undefined : 'handy'}
      role="dialog"
      aria-modal={preview ? undefined : 'true'}
      aria-labelledby="{id}-titel"
      tabindex="-1"
      use:modal={{ active: !preview, initial: '[data-schliessen]' }}
      {onkeydown}
      class={[
        preview ? 'absolute' : 'fixed',
        LAYER.night,
        NIGHT,
        'inset-0 grid grid-cols-[minmax(0,1fr)] grid-rows-[auto_auto_auto_auto_minmax(0,1fr)_auto_auto] pt-[env(safe-area-inset-top,0px)] pb-[env(safe-area-inset-bottom,0px)] outline-none',
        className,
      ]}
    >
      <header class="row-start-1 grid min-h-[3.25rem] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-2 py-1">
        <CloseButton label="Scanner schließen" data-schliessen onclick={close} />
        <h1 id="{id}-titel" class="truncate text-ki-gross text-ki-auf-nacht">{title}</h1>
        <IconButton variant="bare" icon="bolt" label="Licht" pressed={light} onclick={() => (light = !light)} />
      </header>
      {@render parts(true)}
      {#if footer}<footer class="row-start-7 grid grid-cols-2 gap-2 px-4 py-3 [&>*]:w-full">{@render footer()}</footer>{/if}
    </div>
  {/if}
{:else}
  <Drawer bind:open {title} tone="nacht" form="schublade" {preview} {onclose} class={className} {footer}>
    <div data-el="kiste/scanner" class="grid gap-3">
      <div class="flex justify-end">
        <IconButton variant="bare" size="sm" icon="bolt" label="Licht" pressed={light} onclick={() => (light = !light)} />
      </div>
      {@render parts(false)}
    </div>
  </Drawer>
{/if}
