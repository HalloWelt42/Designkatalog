<script>
  // mirage/docs-toc - Inhaltsverzeichnis als klebende Rundtaste rechts über dem Artikel (G4, 5.2):
  // leise gefüllte Pille "Auf dieser Seite" in einer weißen Schattenhülle, darunter rechtsbündig ein Panel
  // mit den Überschriften (Ebene 2 halbfett, Ebene 3 eingerückt). Liste kommt aus items oder wird aus den
  // h2[id] und h3[id] von source gelesen. Klick springt weich (bei reduzierter Bewegung sofort) und schließt.
  import { tick } from 'svelte';
  import Icon from '../icons/Icon.svelte';
  import { FOCUS_RING } from '../overlays/classes.js';
  import { focusItem, menuKeydown, onPointerOutside } from '../overlays/focus.js';
  import { dropdown, ease, reducedMotion } from '../overlays/motion.js';

  /**
   * @typedef {{ id: string, title: string, level?: 2 | 3 }} TocEntry
   * @type {{ items?: TocEntry[], source?: HTMLElement | null, label?: string, sticky?: boolean, open?: boolean, class?: string }}
   */
  let { items = [], source = null, label = 'Auf dieser Seite', sticky = true, open = $bindable(false), class: className = '' } = $props();

  const uid = $props.id();
  /** @type {HTMLElement | undefined} */ let root = $state();
  /** @type {HTMLButtonElement | undefined} */ let button = $state();
  /** @type {HTMLElement | undefined} */ let panel = $state();
  /** @type {TocEntry[]} */ let collected = $state([]);

  const entries = $derived(items.length ? items : collected);
  const LINK = 'a[data-toc]';

  $effect(() => {
    if (!source) return;
    collected = [...source.querySelectorAll('h2[id], h3[id]')].map((heading) => ({
      id: heading.id,
      title: heading.textContent?.trim() ?? '',
      level: heading.tagName === 'H3' ? 3 : 2,
    }));
  });

  async function hide(refocus = false) {
    if (!open) return;
    open = false;
    if (refocus) {
      await tick();
      button?.focus();
    }
  }

  async function buttonKeydown(event) {
    if (event.key !== 'ArrowDown') return;
    event.preventDefault();
    open = true;
    await tick();
    focusItem(panel, 'first', LINK);
  }

  function panelKeydown(event) {
    if (menuKeydown(event, panel, LINK)) return;
    if (event.key === 'Escape') {
      event.stopPropagation();
      hide(true);
    } else if (event.key === 'Tab') hide();
  }

  function jump(event, entry) {
    event.preventDefault();
    document.getElementById(entry.id)?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', `#${entry.id}`);
    hide();
  }

  $effect(() => {
    if (!open) return;
    return onPointerOutside(() => [root], () => hide());
  });
</script>

<div data-el="mirage/docs-toc" class={[sticky ? 'sticky top-20 z-10' : 'relative', 'mt-8 mb-4 flex justify-end', className]}>
  <div class="relative mr-2 rounded-full bg-white shadow-sm dark:bg-zinc-800" bind:this={root}>
    <button
      bind:this={button}
      type="button"
      aria-expanded={open}
      aria-controls="{uid}-toc"
      class={['relative inline-flex h-8 items-center justify-center gap-2 rounded-full bg-zinc-800/5 px-3 text-sm font-medium whitespace-nowrap text-zinc-800 hover:bg-zinc-800/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/20', FOCUS_RING]}
      onclick={() => (open = !open)}
      onkeydown={buttonKeydown}
    >
      <Icon name="list-ul" class="text-[0.85rem]" />
      {label}
    </button>
    {#if open}
      <div
        bind:this={panel}
        id="{uid}-toc"
        class="absolute top-full right-0 mt-2 w-64 min-w-48 origin-top-right rounded-lg border border-zinc-200 bg-white p-4 shadow-xs dark:border-zinc-600 dark:bg-zinc-700"
        in:dropdown={{ duration: 150, easing: ease.out }}
        out:dropdown={{ duration: 100, easing: ease.in }}
      >
        <!-- svelte-ignore a11y_no_noninteractive_element_interactions (Pfeiltasten wandern durch die Links) -->
        <nav class="flex max-h-96 flex-col gap-0.5 overflow-y-auto" aria-label={label} onkeydown={panelKeydown}>
          {#each entries as entry (entry.id)}
            <a
              data-toc
              href="#{entry.id}"
              class={[
                'rounded-md px-2 py-1.5 text-sm transition hover:bg-zinc-100 dark:text-white/80 dark:hover:bg-zinc-700',
                entry.level === 3 ? 'pl-5' : 'pl-2 font-semibold',
                FOCUS_RING,
              ]}
              onclick={(event) => jump(event, entry)}
            >
              {entry.title}
            </a>
          {:else}
            <p class="px-2 py-1.5 text-sm text-zinc-500 dark:text-zinc-400">Keine Abschnitte</p>
          {/each}
        </nav>
      </div>
    {/if}
  </div>
</div>
