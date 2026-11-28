<script>
  // Auswahlmenü in der Steuerleiste (Untertitel, Qualität): runde Taste, Panel öffnet nach oben, Einträge als
  // Auswahl mit Häkchen. Pfeiltasten wandern, Escape schließt und gibt den Fokus an die Taste zurück.
  import { tick } from 'svelte';
  import { Icon, keepInViewport } from '@designkatalog/mirage';

  /**
   * @type {{ label: string, icon: string, options: Array<{ value: string, label: string }>, value: string,
   *   onchange: (value: string) => void, active?: boolean, buttonClass?: string }}
   */
  let { label, icon, options, value, onchange, active = false, buttonClass = '' } = $props();

  let open = $state(false);
  /** @type {HTMLElement | undefined} */ let root = $state();
  /** @type {HTMLButtonElement | undefined} */ let button = $state();
  /** @type {HTMLElement | undefined} */ let panel = $state();
  const uid = $props.id();

  const items = () => /** @type {HTMLElement[]} */ ([...(panel?.querySelectorAll('[role="menuitemradio"]') ?? [])]);

  async function show() {
    open = true;
    await tick();
    (items().find((el) => el.getAttribute('aria-checked') === 'true') ?? items()[0])?.focus();
  }

  async function hide(refocus = false) {
    open = false;
    if (refocus) {
      await tick();
      button?.focus();
    }
  }

  function choose(next) {
    onchange(next);
    hide(true);
  }

  /** @param {KeyboardEvent} event */
  function keydown(event) {
    const list = items();
    const index = list.indexOf(/** @type {HTMLElement} */ (document.activeElement));
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step) {
      event.preventDefault();
      list[(index + step + list.length) % list.length]?.focus();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      hide(true);
    } else if (event.key === 'Tab') hide();
  }

  $effect(() => {
    if (!open) return;
    /** @param {PointerEvent} event */
    const outside = (event) => {
      if (!root?.contains(/** @type {Node} */ (event.target))) hide();
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  });
</script>

<div data-el="mirage/video-player-menu" class="relative" bind:this={root}>
  <button
    bind:this={button}
    type="button"
    aria-haspopup="menu"
    aria-expanded={open}
    aria-controls="{uid}-menu"
    aria-label={label}
    title={label}
    onclick={() => (open ? hide() : show())}
    class={['relative grid place-items-center rounded-full text-white transition duration-200 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-violet-300', open && 'bg-white/15', buttonClass]}
  >
    <Icon name={icon} />
    {#if active}<span class="absolute bottom-1.5 h-0.5 w-4 rounded-full bg-violet-400" aria-hidden="true"></span>{/if}
  </button>
  {#if open}
    <div
      bind:this={panel}
      use:keepInViewport
      id="{uid}-menu"
      role="menu"
      aria-label={label}
      tabindex="-1"
      onkeydown={keydown}
      class="absolute right-0 bottom-full z-30 mb-3 w-max min-w-52 max-w-[calc(100vw-2rem)] origin-bottom-right rounded-xl bg-black/75 p-1.5 text-sm text-white shadow-2xl ring-1 shadow-black/40 ring-white/10 backdrop-blur-2xl"
    >
      <p class="px-3 pt-1.5 pb-2 text-xs font-semibold tracking-wider text-white/50 uppercase">{label}</p>
      {#each options as option (option.value)}
        <button
          type="button"
          role="menuitemradio"
          aria-checked={option.value === value}
          tabindex="-1"
          onclick={() => choose(option.value)}
          class="flex min-h-10 w-full items-center gap-3 rounded-lg px-3 text-left transition outline-none hover:bg-violet-400/40 focus-visible:bg-violet-400/40"
        >
          <span class="grid w-4 place-items-center text-violet-300" aria-hidden="true">{#if option.value === value}<Icon name="check" />{/if}</span>
          {option.label}
        </button>
      {/each}
    </div>
  {/if}
</div>
