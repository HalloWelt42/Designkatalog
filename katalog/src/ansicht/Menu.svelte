<script>
  // Aufklappmenü der Kopfleiste: Knopf mit aktueller Wahl, Liste darunter.
  // Schließt bei Wahl, Escape und Klick außerhalb; Pfeiltasten bewegen den Fokus.

  /**
   * @type {{
   *   label: string,
   *   icon?: string,
   *   value: string,
   *   options: Array<{ value: string, title: string, icon?: string, hint?: string, disabled?: boolean }>,
   *   onselect: (value: string) => void
   * }}
   */
  let { label, icon = '', value, options, onselect } = $props();

  let open = $state(false);
  let root = $state(/** @type {HTMLElement | null} */ (null));
  const current = $derived(options.find((o) => o.value === value));

  function choose(option) {
    if (option.disabled) return;
    onselect(option.value);
    open = false;
  }

  function onWindowClick(event) {
    if (open && root && !root.contains(event.target)) open = false;
  }

  function onKey(event) {
    if (!open) return;
    if (event.key === 'Escape') {
      open = false;
      root?.querySelector('button')?.focus();
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const items = [...(root?.querySelectorAll('[role="menuitemradio"]:not([disabled])') ?? [])];
      const index = items.indexOf(document.activeElement);
      const next = items[(index + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length];
      /** @type {HTMLElement} */ (next)?.focus();
    }
  }
</script>

<svelte:window onclick={onWindowClick} onkeydown={onKey} />

<div class="menu" bind:this={root}>
  <button type="button" class="trigger" aria-haspopup="menu" aria-expanded={open} onclick={() => (open = !open)} title={label}>
    {#if current?.icon || icon}<i class="fa-solid {current?.icon ?? icon}" aria-hidden="true"></i>{/if}
    <span class="value">{current?.title ?? label}</span>
    <i class="fa-solid fa-chevron-down caret" aria-hidden="true"></i>
  </button>
  {#if open}
    <div class="list" role="menu" aria-label={label}>
      {#each options as option (option.value)}
        <button
          type="button"
          role="menuitemradio"
          aria-checked={option.value === value}
          class:active={option.value === value}
          disabled={option.disabled}
          onclick={() => choose(option)}
        >
          {#if option.icon}<i class="fa-solid {option.icon}" aria-hidden="true"></i>{/if}
          <span class="item-text">
            <span>{option.title}</span>
            {#if option.hint}<small>{option.hint}</small>{/if}
          </span>
          {#if option.value === value}<i class="fa-solid fa-check check" aria-hidden="true"></i>{/if}
        </button>
      {/each}
    </div>
  {/if}
</div>

<style>
  .menu {
    position: relative;
  }
  .trigger {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    max-width: 16rem;
    min-height: 2.5rem;
    padding: 0 0.7rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface);
    color: inherit;
    font: inherit;
    font-weight: 600;
    cursor: pointer;
  }
  .trigger:hover {
    background: var(--surface-2);
  }
  .value {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .caret {
    font-size: 0.75em;
    color: var(--muted);
  }
  .list {
    position: absolute;
    top: calc(100% + 0.35rem);
    left: 0;
    z-index: 50;
    display: grid;
    min-width: 16rem;
    max-height: min(70vh, 32rem);
    overflow-y: auto;
    padding: 0.3rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface);
    box-shadow: 0 16px 40px -12px rgb(0 0 0 / 0.45);
  }
  .list button {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    min-height: 2.75rem;
    padding: 0.35rem 0.6rem;
    border: 0;
    border-radius: calc(var(--radius) - 2px);
    background: transparent;
    color: inherit;
    font: inherit;
    text-align: left;
    cursor: pointer;
  }
  .list button:hover:not(:disabled),
  .list button:focus-visible {
    background: var(--surface-2);
  }
  .list button.active {
    font-weight: 600;
  }
  .list button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  .list i {
    width: 1.2rem;
    text-align: center;
    color: var(--muted);
  }
  .item-text {
    display: grid;
    flex: 1;
  }
  .item-text small {
    color: var(--muted);
    font-size: 0.875rem;
  }
  .list .check {
    color: var(--accent);
  }
</style>
