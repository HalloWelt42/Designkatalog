<script>
  // kiste/image-viewer - Bildbetrachter (B30 Telefon, C31 Rechner) über eine Kennung: dunkle Nachtfläche in beiden
  // Themen, das Bild immer ganz eingepasst (nie beschnitten), gesperrte Knöpfe verblasst.
  //  - rechner (Ebene 22): Kopf mit Titel und Zähler "2 von 3" (Tabellenziffern) und Schließen, links und rechts
  //    Blätterknöpfe 44 x 44 (Hover --ki-nacht-weich), Fuß mit Nachtknöpfen (Snippet actions: Drehen, Titelbild,
  //    Herunterladen).
  //  - handy (Ebene 15): Kopf mit Schließen, Zähler mittig und Drehen; Fuß mit Blättern links und rechts und einer
  //    Zeile Text (caption) dazwischen.
  // form auto wählt nach der Fensterbreite. Das Bild kommt als Snippet image(item, index) (Lehre 6), ohne Bild steht
  // ein Ersatzsymbol. Tastatur: Pfeil links und rechts blättern, R dreht, Esc schließt; Fokusfalle, die Seite rollt
  // nicht. Bauteile darin nehmen das dunkle Thema (ki-dunkel). preview legt ihn in eine Musterfläche.
  import Icon from '../foundations/Icon.svelte';
  import IconButton from '../actions/IconButton.svelte';
  import CloseButton from '../actions/CloseButton.svelte';
  import { modal, isPhoneWidth } from './modal.js';
  import { LAYER, NIGHT } from './classes.js';

  /**
   * @typedef {{ id: string, title: string, caption?: string }} Item
   * @type {{
   *   open?: boolean, items: Item[], index?: number, form?: 'auto' | 'rechner' | 'handy', preview?: boolean,
   *   onclose?: () => void, class?: string, image?: import('svelte').Snippet<[Item, number]>, actions?: import('svelte').Snippet<[Item, number]>
   * }}
   */
  let { open = $bindable(false), items, index = $bindable(0), form = 'auto', preview = false, onclose, class: className = '', image, actions } = $props();

  const id = $props.id();
  const shape = $derived(form === 'auto' ? (isPhoneWidth() ? 'handy' : 'rechner') : form);
  const item = $derived(items[index]);
  let turn = $state(0);

  const go = (step) => {
    const next = index + step;
    if (next < 0 || next >= items.length) return;
    index = next;
    turn = 0;
  };
  const rotate = () => (turn = (turn + 90) % 360);
  function close() {
    open = false;
    onclose?.();
  }

  /** @param {KeyboardEvent} event */
  function onkeydown(event) {
    if (preview) return;
    const actions = { ArrowLeft: () => go(-1), ArrowRight: () => go(1), Escape: close, r: rotate, R: rotate };
    const run = actions[/** @type {keyof typeof actions} */ (event.key)];
    if (!run) return;
    if (event.key.length === 1 && /** @type {HTMLElement} */ (event.target).closest('input, textarea')) return;
    event.preventDefault();
    run();
  }

  const counter = $derived(`${index + 1} von ${items.length}`);
</script>

{#snippet picture()}
  <div class="relative min-h-0 min-w-0 overflow-hidden">
    <div
      class="ki-einpassen absolute inset-0 grid place-items-center transition-transform duration-(--ki-dauer) motion-reduce:transition-none [&_img]:h-full [&_img]:w-full"
      style:rotate="{turn}deg"
    >
      {#if image && item}
        {@render image(item, index)}
      {:else}
        <Icon name="image" class="text-ki-icon-riesig text-ki-auf-nacht-leise" />
      {/if}
    </div>
  </div>
{/snippet}

{#if open && item}
  <div
    data-el="kiste/image-viewer"
    role="dialog"
    aria-modal={preview ? undefined : 'true'}
    aria-labelledby="{id}-titel"
    aria-roledescription="Bildbetrachter"
    tabindex="-1"
    use:modal={{ active: !preview, initial: '[data-schliessen]' }}
    {onkeydown}
    data-oberflaeche={form === 'auto' ? undefined : shape}
    class={[
      preview ? 'absolute' : 'fixed',
      'inset-0 grid outline-none',
      NIGHT,
      shape === 'handy'
        ? [LAYER.night, 'grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto] pt-[env(safe-area-inset-top,0px)] pb-[env(safe-area-inset-bottom,0px)]']
        : [LAYER.viewer, 'grid-cols-[auto_minmax(0,1fr)_auto] grid-rows-[auto_minmax(0,1fr)_auto]'],
      className,
    ]}
  >
    {#if shape === 'handy'}
      <header class="grid min-h-[3.25rem] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-2 py-1">
        <CloseButton label="Betrachter schließen" data-schliessen onclick={close} />
        <h1 id="{id}-titel" class="ki-zahl truncate text-center font-ki-text text-ki-gross text-ki-auf-nacht" aria-live="polite">
          <span class="ki-nur-vorleser">{item.title}, </span>{counter}
        </h1>
        <IconButton variant="bare" icon="rotate-right" label="Drehen" onclick={rotate} />
      </header>
      {@render picture()}
      <footer class="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-2 pt-2 pb-3">
        <IconButton variant="bare" icon="chevron-left" label="Voriges Bild" disabled={index === 0} onclick={() => go(-1)} />
        <p class="min-w-0 text-center text-ki-klein text-ki-auf-nacht-leise">{item.caption ?? item.title}</p>
        <IconButton variant="bare" icon="chevron-right" label="Nächstes Bild" disabled={index === items.length - 1} onclick={() => go(1)} />
      </footer>
    {:else}
      <header class="col-span-3 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3">
        <h2 id="{id}-titel" class="min-w-0 truncate text-ki-gross text-ki-auf-nacht">
          {item.title}<small class="ki-zahl ml-2 font-ki-text text-ki-klein text-ki-auf-nacht-leise" aria-live="polite">{counter}</small>
        </h2>
        <CloseButton label="Betrachter schließen" data-schliessen onclick={close} />
      </header>
      <!-- Blätterknöpfe in Tippgröße 44 x 44 mit Symbol 18: die Tablet-Stufe der Größenleiter trifft genau diese Maße -->
      <div class="mx-3 self-center" data-oberflaeche="tablet">
        <IconButton variant="bare" icon="chevron-left" label="Voriges Bild" disabled={index === 0} onclick={() => go(-1)} />
      </div>
      {@render picture()}
      <div class="mx-3 self-center" data-oberflaeche="tablet">
        <IconButton variant="bare" icon="chevron-right" label="Nächstes Bild" disabled={index === items.length - 1} onclick={() => go(1)} />
      </div>
      <footer class="col-span-3 flex flex-wrap items-center justify-center gap-2 px-4 pt-3 pb-4">
        {@render actions?.(item, index)}
      </footer>
    {/if}
  </div>
{/if}
