<script>
  // Zeigt die Kennungen aller benannten Elemente (data-el) und kopiert sie per Klick.
  // Umrisse über outline (verschiebt nichts), Name des Elements unter dem Zeiger samt Kette der Eltern.
  // Klick kopiert die Kennung; mit gedrückter Umschalttaste bleibt das Element normal bedienbar.
  import { onMount } from 'svelte';
  import { setNames } from './prefs.svelte.js';

  /** @type {{ elements?: Array<{ id: string, name: string, de?: string }> }} */
  let { elements = [] } = $props();

  const byId = $derived(new Map(elements.map((e) => [e.id, e])));

  let target = $state(/** @type {HTMLElement | null} */ (null));
  let rect = $state({ top: 0, left: 0, width: 0, height: 0 });
  let chain = $state(/** @type {string[]} */ ([]));
  let copied = $state('');
  let copiedTimer;

  const isOwn = (node) => node instanceof Element && !!node.closest('[data-demo-kit], [data-name-inspector]');

  function namedFrom(node) {
    if (!(node instanceof Element) || isOwn(node)) return null;
    return /** @type {HTMLElement | null} */ (node.closest('[data-el]'));
  }

  function measure() {
    if (!target) return;
    const r = target.getBoundingClientRect();
    rect = { top: r.top, left: r.left, width: r.width, height: r.height };
  }

  function track(event) {
    const found = namedFrom(event.target);
    if (found === target) return;
    target = found;
    if (!found) {
      chain = [];
      return;
    }
    const ids = [];
    for (let node = found; node; node = node.parentElement?.closest('[data-el]') ?? null) ids.push(node.dataset.el);
    chain = ids;
    measure();
  }

  async function copy(event) {
    if (event.shiftKey) return;
    const found = namedFrom(event.target);
    if (!found) return;
    event.preventDefault();
    event.stopPropagation();
    const id = found.dataset.el ?? '';
    try {
      await navigator.clipboard.writeText(id);
      copied = id;
    } catch {
      copied = `${id} (Kopieren nicht erlaubt, bitte markieren)`;
    }
    clearTimeout(copiedTimer);
    copiedTimer = setTimeout(() => (copied = ''), 2200);
  }

  function onKey(event) {
    if (event.key === 'Escape') setNames(false);
  }

  onMount(() => {
    document.documentElement.dataset.showNames = '';
    const opts = { capture: true };
    addEventListener('pointermove', track, opts);
    addEventListener('click', copy, opts);
    addEventListener('scroll', measure, { capture: true, passive: true });
    addEventListener('resize', measure);
    return () => {
      delete document.documentElement.dataset.showNames;
      removeEventListener('pointermove', track, opts);
      removeEventListener('click', copy, opts);
      removeEventListener('scroll', measure, { capture: true });
      removeEventListener('resize', measure);
      clearTimeout(copiedTimer);
    };
  });

  const label = (id) => {
    const entry = byId.get(id);
    return entry ? `${entry.name}${entry.de ? ` - ${entry.de}` : ''}` : 'nicht im Verzeichnis';
  };
</script>

<svelte:window onkeydown={onKey} />

<div data-name-inspector>
  {#if target}
    <div
      class="box"
      style:top="{rect.top}px"
      style:left="{rect.left}px"
      style:width="{rect.width}px"
      style:height="{rect.height}px"
    ></div>
    <div class="tip" style:top="{Math.max(8, rect.top - 8)}px" style:left="{Math.max(8, rect.left)}px">
      <strong>{chain[0]}</strong>
      <span class="name" class:unknown={!byId.has(chain[0])}>{label(chain[0])}</span>
      {#if chain.length > 1}
        <span class="path">in {chain.slice(1).join(' > ')}</span>
      {/if}
      <span class="hint">Klick kopiert, Umschalt+Klick bedient</span>
    </div>
  {/if}
  {#if copied}
    <div class="toast" role="status">Kopiert: {copied}</div>
  {/if}
</div>

<style>
  :global(html[data-show-names] [data-el]) {
    outline: 1px dashed rgb(162 253 0 / 0.55);
    outline-offset: -1px;
  }
  :global(html[data-show-names]) {
    cursor: copy;
  }
  [data-name-inspector] {
    font: 400 1.0625rem/1.3 'Barlow', system-ui, sans-serif;
  }
  .box {
    position: fixed;
    z-index: 2147482990;
    pointer-events: none;
    border-radius: 2px;
    box-shadow: 0 0 0 2px #a2fd00, 0 0 0 9999px rgb(5 7 20 / 0.18);
    transition: all 80ms ease-out;
  }
  .tip {
    position: fixed;
    z-index: 2147482995;
    transform: translateY(-100%);
    display: grid;
    gap: 0.1rem;
    max-width: min(32rem, calc(100vw - 1rem));
    padding: 0.45rem 0.6rem;
    border-radius: 0.35rem;
    background: #0b0d18;
    color: #e9ebf5;
    box-shadow: 0 0 0 1px rgb(255 255 255 / 0.14), 0 8px 24px -8px rgb(0 0 0 / 0.7);
    pointer-events: none;
  }
  .tip strong {
    color: #a2fd00;
    font-weight: 600;
    word-break: break-all;
  }
  .name.unknown {
    color: #ff9a8a;
  }
  .path,
  .hint {
    color: #9aa0bd;
    font-size: 0.9375rem;
    word-break: break-word;
  }
  .toast {
    position: fixed;
    left: 50%;
    bottom: 4.5rem;
    z-index: 2147483001;
    transform: translateX(-50%);
    padding: 0.6rem 0.9rem;
    border-radius: 0.4rem;
    background: #a2fd00;
    color: #0b0d18;
    font-weight: 600;
  }
</style>
