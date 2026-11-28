<script>
  // kiste/image-grid - Bilder eines Eintrags (B19, C23): Rahmen 4:3 (oder quadratisch), Grund --ki-papier-tief, Bild
  // immer ganz eingepasst, nie beschnitten. Eine Kennung, Fassungen nach der eigenen Breite: zwei je Reihe (Handy),
  // ab 36rem Feldbreite so viele ab 180 px wie passen (Rechner). mode ansehen: jedes Bild öffnet den Betrachter
  // (onopen, Zeiger zoom-in); mode waehlen (Bildwahl): das ganze Bild ist die Fläche, gewählt zeigt ein gefülltes
  // Kästchen oben links und eine Tönung über dem Bild (Ersatz 1.15, kein Messingrand). Das Titelbild trägt das
  // Schildchen "Titelbild" als Tintenfläche. onadd setzt die Kachel "Weiteres Foto" in derselben Form dazu.
  // Bilder kommen über das Snippet image(item); ohne Snippet bleibt der Platzhalter.
  import Icon from '../foundations/Icon.svelte';
  import { IMAGE_FRAME } from './classes.js';

  /**
   * @type {{ items: { id: string, alt: string, cover?: boolean }[], mode?: 'ansehen' | 'waehlen', selected?: string[],
   *   ratio?: 'photo' | 'square', onopen?: (item: any) => void, onadd?: () => void, addLabel?: string, label?: string,
   *   class?: string, image?: import('svelte').Snippet<[any]> }}
   */
  let {
    items = [],
    mode = 'ansehen',
    selected = $bindable([]),
    ratio = 'photo',
    onopen,
    onadd,
    addLabel = 'Weiteres Foto',
    label = 'Bilder',
    class: className = '',
    image,
  } = $props();

  const ratios = { photo: 'aspect-4/3', square: 'aspect-square' };
  const tile = $derived([IMAGE_FRAME, ratios[ratio], 'w-full']);
  const TILE_BUTTON =
    "ki-taste cursor-pointer p-0 after:pointer-events-none after:absolute after:inset-0 after:content-[''] hover:after:bg-[color-mix(in_srgb,var(--ki-tinte)_8%,transparent)] focus-visible:after:bg-[color-mix(in_srgb,var(--ki-messing)_55%,transparent)]";

  function toggle(id) {
    selected = selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id];
  }
</script>

{#snippet picture(item)}
  {#if image}<span class="absolute inset-0 [&_img]:size-full">{@render image(item)}</span>{:else}<Icon name="image" class="text-ki-icon-gross text-ki-tinte-blass" />{/if}
  {#if item.cover}
    <span class={['absolute top-2 z-[1] inline-flex h-ki-zustand items-center gap-1.5 rounded-ki-2 bg-ki-tinte px-ki-zustand-innen text-ki-klein font-semibold text-ki-auf-tinte', mode === 'waehlen' ? 'left-9' : 'left-2']}>
      <Icon name="star" class="text-ki-zustand-icon" />Titelbild
    </span>
  {/if}
{/snippet}

<div data-el="kiste/image-grid" class={['@container min-w-0', className]}>
  <ul aria-label={label} class="m-0 grid list-none grid-cols-2 gap-2 p-0 @min-[36rem]:grid-cols-[repeat(auto-fill,minmax(11.25rem,1fr))] @min-[36rem]:gap-3">
    {#each items as item (item.id)}
      {@const on = selected.includes(item.id)}
      <li class="min-w-0">
        {#if mode === 'waehlen'}
          <button
            type="button"
            aria-pressed={on}
            aria-label={item.alt}
            onclick={() => toggle(item.id)}
            class={[tile, TILE_BUTTON, on && "before:pointer-events-none before:absolute before:inset-0 before:z-[1] before:bg-[color-mix(in_srgb,var(--ki-tinte)_18%,transparent)] before:content-['']"]}
          >
            {@render picture(item)}
            <span
              class={['absolute top-2 left-2 z-[2] grid size-5 place-items-center rounded-ki-1 border text-[0.75rem]', on ? 'border-transparent bg-ki-tinte text-ki-auf-tinte' : 'border-ki-feld-rand bg-ki-papier text-transparent']}
              aria-hidden="true"><Icon name="check" /></span>
          </button>
        {:else if onopen}
          <button type="button" aria-label="{item.alt} groß ansehen" onclick={() => onopen(item)} class={[tile, TILE_BUTTON, 'cursor-zoom-in']}>
            {@render picture(item)}
          </button>
        {:else}
          <figure class={[tile, 'm-0']}>{@render picture(item)}</figure>
        {/if}
      </li>
    {/each}
    {#if onadd}
      <li class="min-w-0">
        <button type="button" onclick={onadd} class={[tile, 'ki-taste ki-fokus cursor-pointer p-0 hover:bg-ki-papier-weich']}>
          <span class="grid justify-items-center gap-2 text-ki-klein text-ki-tinte-weich"><Icon name="camera" class="text-ki-icon-gross" />{addLabel}</span>
        </button>
      </li>
    {/if}
  </ul>
</div>
