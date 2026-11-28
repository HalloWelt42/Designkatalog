<script>
  // atelier/media-object - Medienzeile (C10 .be-ki .auftrag, C7 .mk-eintrag, C6 .schnappschuss): Vorschau links in
  // festem Maß, daneben Titel und Unterzeile 11 px leise, rechts ein Zusatz (Zeit, Zustand, Knopf; Snippet aside).
  // Größen klein 30 x 18 (Aufträge), mittel 34 x 22 (Schnappschuss, Anhang), gross 48 x 32 (Maske). Die Vorschau kommt
  // über das Snippet media (Bild füllt den Rahmen) oder als Symbol. Titel und Unterzeile kürzen mit Auslassung; selected
  // legt --at-wahl darunter.
  import Icon from '../foundations/Icon.svelte';

  /**
   * @type {{ title: string, sub?: string, size?: 'klein' | 'mittel' | 'gross', icon?: string, selected?: boolean,
   *   strong?: boolean, class?: string, media?: import('svelte').Snippet, aside?: import('svelte').Snippet }}
   */
  let { title, sub, size = 'mittel', icon = 'image', selected = false, strong = false, class: className = '', media, aside } = $props();

  const box = {
    klein: 'h-[calc(1.125rem*var(--at-faktor))] w-[calc(1.875rem*var(--at-faktor))]',
    mittel: 'h-[calc(1.375rem*var(--at-faktor))] w-[calc(2.125rem*var(--at-faktor))]',
    gross: 'h-[calc(2rem*var(--at-faktor))] w-[calc(3rem*var(--at-faktor))]',
  };
</script>

<div data-el="atelier/media-object" class={['flex min-w-0 items-center gap-at-l6 px-at-l6 py-at-l3', selected && 'bg-at-wahl', className]}>
  <span class={['grid shrink-0 place-items-center overflow-hidden border border-at-rand bg-at-feld text-at-einheit text-at-text-3', box[size]]}>
    {#if media}{@render media()}{:else}<Icon name={icon} />{/if}
  </span>
  <span class="min-w-0 flex-1">
    <span class={['block truncate', strong && 'font-semibold']}>{title}</span>
    {#if sub}<span class="block truncate text-at-einheit text-at-text-3">{sub}</span>{/if}
  </span>
  {#if aside}<span class="flex shrink-0 items-center gap-at-l4 text-at-einheit whitespace-nowrap text-at-text-3">{@render aside()}</span>{/if}
</div>
