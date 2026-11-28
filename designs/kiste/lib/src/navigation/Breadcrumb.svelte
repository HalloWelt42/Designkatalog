<script>
  // kiste/breadcrumb - Pfad zum gezeigten Ort in zwei Fassungen über eine Kennung. Brotkrumen (.r-brotkrumen, 3.2):
  // Schrift klein leise, Glieder als Verweise (Hover Messingschrift, Fokus Messingfläche), Trenner fa-chevron-right
  // blass, das letzte Glied fest in 500 --ki-tinte-weich mit aria-current. Pfad am Telefon (.h-pfad, B21): mit
  // onopen wird der ganze Pfad eine Taste 44 hoch, das letzte Glied 600; sie öffnet das Pfad-Blatt (PathList).
  // Glieder vor dem letzten kürzen sich mit Auslassung, das letzte bleibt ganz; nichts bricht um.
  import Icon from '../foundations/Icon.svelte';
  import { CRUMBS, CRUMB_LINK, CRUMB_SEP, CRUMB_CURRENT, PATH_BUTTON } from './classes.js';

  /**
   * @type {{ items: { id: string, label: string, href?: string }[], label?: string, onopen?: () => void,
   *   onselect?: (id: string) => void, class?: string }}
   */
  let { items, label = 'Pfad', onopen, onselect, class: className = '' } = $props();

  const last = $derived(items.length - 1);
</script>

{#if onopen}
  <button
    type="button"
    data-el="kiste/breadcrumb"
    aria-label="{label}: {items.map((i) => i.label).join(', ')}. Pfad öffnen"
    aria-haspopup="dialog"
    onclick={onopen}
    class={[PATH_BUTTON, className]}
  >
    {#each items as item, i (item.id)}
      {#if i === last}
        <strong class="min-w-0 shrink-[0.001] truncate font-semibold text-ki-tinte-weich">{item.label}</strong>
      {:else}
        <span class="min-w-[2.5em] shrink truncate">{item.label}</span>
        <Icon name="chevron-right" class="flex-none text-ki-winzig text-ki-tinte-blass" />
      {/if}
    {/each}
  </button>
{:else}
  <nav data-el="kiste/breadcrumb" aria-label={label} class={['min-w-0', className]}>
    <ol class={CRUMBS}>
      {#each items as item, i (item.id)}
        <li class={['flex items-center gap-2', i === last ? 'min-w-0 shrink-[0.001]' : 'min-w-[3.5em] shrink']}>
          {#if i === last}
            <strong class={[CRUMB_CURRENT, 'truncate']} aria-current="page">{item.label}</strong>
          {:else}
            <a
              href={item.href ?? '#'}
              class={CRUMB_LINK}
              onclick={(e) => {
                if (!item.href || item.href.startsWith('#')) e.preventDefault();
                onselect?.(item.id);
              }}>{item.label}</a
            >
            <Icon name="chevron-right" class={CRUMB_SEP} />
          {/if}
        </li>
      {/each}
    </ol>
  </nav>
{/if}
