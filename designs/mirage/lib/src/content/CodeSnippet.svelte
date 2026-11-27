<script>
  // mirage/code-snippet - Code mit Reitern (Vorgabe H7): Rahmen 12 px Rundung mit shadow-lg,
  // Reiterleiste auf der Codefläche, darunter der Codeblock ohne eigenen Rahmen.
  // Tastatur: Pfeil links/rechts wechselt den Reiter, Pos1/Ende springen an den Rand.
  import CodeBlock from './CodeBlock.svelte';

  /**
   * @type {{
   *   tabs: Array<{ label: string, code: string, lang?: 'js' | 'css' | 'bash' | 'json' | 'html' | 'text' }>,
   *   class?: string
   * }}
   */
  let { tabs, class: className = '' } = $props();

  let active = $state(0);
  const uid = $props.id();
  /** @type {HTMLButtonElement[]} */
  const buttons = [];

  function onkeydown(event) {
    const last = tabs.length - 1;
    const next = { ArrowRight: active === last ? 0 : active + 1, ArrowLeft: active === 0 ? last : active - 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    active = next;
    buttons[next]?.focus();
  }
</script>

<div data-el="mirage/code-snippet" class={['not-prose my-4 overflow-hidden rounded-xl bg-torchlight-surface shadow-lg', className]}>
  <div role="tablist" aria-label="Codebeispiele" class="flex gap-1 overflow-x-auto border-b border-white/10 px-2 pt-2" tabindex="-1" {onkeydown}>
    {#each tabs as tab, i (tab.label)}
      <button
        bind:this={buttons[i]}
        type="button"
        role="tab"
        id="{uid}-tab-{i}"
        aria-selected={active === i}
        aria-controls="{uid}-panel-{i}"
        tabindex={active === i ? 0 : -1}
        onclick={() => (active = i)}
        class={[
          'relative -mb-px rounded-t-lg border-b-2 px-3 py-2 text-sm font-medium whitespace-nowrap transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/60 focus-visible:ring-inset',
          active === i ? 'border-indigo-400 bg-white/5 text-white' : 'border-transparent text-torchlight-text/70 hover:text-white',
        ]}
      >
        {tab.label}
      </button>
    {/each}
  </div>
  {#each tabs as tab, i (tab.label)}
    <div role="tabpanel" id="{uid}-panel-{i}" aria-labelledby="{uid}-tab-{i}" hidden={active !== i}>
      <CodeBlock code={tab.code} lang={tab.lang ?? 'text'} framed={false} />
    </div>
  {/each}
</div>
