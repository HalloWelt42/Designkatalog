<script>
  // atelier/toc - Inhaltsverzeichnis (Vorgabe 4 toc, nach der Liste der Ansichten): Tafel 220 px (oder volle Breite),
  // Kopf je Gruppe in --at-akzent 12,5 px Großbuchstaben, Einträge 22 px mit Nummer in Chakra Petch, Unterpunkte
  // eingerückt, lange Namen brechen sauber um. Die aktuelle Stelle steht auf --at-wahl mit Schrift 600
  // (aria-current). Klick rollt nur den Bereich, in dem das Ziel liegt, nie die ganze Seite; spy verfolgt beim Rollen,
  // welcher Abschnitt oben steht.
  import { SURFACE } from '../foundations/classes.js';
  import { FOCUS, FOCUS_SELECTED } from '../helpers/classes.js';
  import { TOC_HEAD, TOC_ITEM, TOC_LEVEL, TOC_NUMBER } from './classes.js';

  /**
   * @typedef {{ id: string, label: string, nr?: string, level?: 1 | 2 | 3 }} TocItem
   * @type {{
   *   groups: { title?: string, items: TocItem[] }[], current?: string, label?: string, width?: 'tafel' | 'voll',
   *   spy?: boolean, onnavigate?: (id: string) => void, class?: string
   * }}
   */
  let { groups, current = $bindable(), label = 'Inhalt', width = 'tafel', spy = false, onnavigate, class: className = '' } = $props();

  const WIDTH = { tafel: 'w-[min(calc(13.75rem*var(--at-faktor)),100%)]', voll: 'w-full' };
  const ids = $derived(groups.flatMap((g) => g.items.map((item) => item.id)));

  /** Nächster Vorfahr, der selbst senkrecht rollt */
  function scroller(/** @type {HTMLElement} */ el) {
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      const o = getComputedStyle(p).overflowY;
      if ((o === 'auto' || o === 'scroll') && p.scrollHeight > p.clientHeight) return p;
    }
    return null;
  }

  /** @param {MouseEvent} event @param {string} id */
  function go(event, id) {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    const box = scroller(target);
    if (box) box.scrollTop += target.getBoundingClientRect().top - box.getBoundingClientRect().top;
    else target.scrollIntoView({ block: 'start' });
    current = id;
    onnavigate?.(id);
  }

  // Verfolgen: der oberste sichtbare Abschnitt im Rollbereich des ersten Ziels
  $effect(() => {
    if (!spy) return;
    const targets = ids.map((id) => document.getElementById(id)).filter((el) => !!el);
    if (!targets.length) return;
    const root = scroller(/** @type {HTMLElement} */ (targets[0]));
    const visible = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id);
        const top = ids.find((id) => visible.has(id));
        if (top) current = top;
      },
      { root, rootMargin: '0px 0px -60% 0px' },
    );
    targets.forEach((t) => observer.observe(/** @type {Element} */ (t)));
    return () => observer.disconnect();
  });
</script>

<nav data-el="atelier/toc" aria-label={label} class={[SURFACE.tafel, WIDTH[width], 'max-w-full py-at-l4', className]}>
  {#each groups as group, g (group.title ?? g)}
    {#if group.title}<p class={TOC_HEAD}>{group.title}</p>{/if}
    <ul class="m-0 list-none p-0">
      {#each group.items as item (item.id)}
        {@const active = item.id === current}
        <li>
          <a
            href="#{item.id}"
            aria-current={active ? 'location' : undefined}
            onclick={(e) => go(e, item.id)}
            class={[TOC_ITEM, TOC_LEVEL[item.level ?? 1], active ? ['bg-at-wahl font-semibold text-at-text', FOCUS_SELECTED] : FOCUS]}
          >
            <span class={TOC_NUMBER}>{item.nr ?? ''}</span>
            <span class="min-w-0">{item.label}</span>
          </a>
        </li>
      {/each}
    </ul>
  {/each}
</nav>
