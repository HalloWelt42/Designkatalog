<script>
  // mirage/tooltip - Kurzinfo: dunkle Pille (dunkel Cloud mit feinem Ring), erscheint beim Überfahren
  // nach kurzer Verzögerung und beim Tastaturfokus sofort, Escape blendet aus.
  // Übergang wie die Kopiermeldung der Vorlage: Deckkraft und scale(.95), 150 ms rein, 75 ms raus.
  // Nie breiter als das Fenster und beim Öffnen waagrecht in den sichtbaren Bereich gerückt (große Schrift, Randnähe).
  import { keepInViewport } from './viewport.js';

  /**
   * @type {{
   *   text: string,
   *   placement?: 'top' | 'bottom' | 'left' | 'right',
   *   delay?: number,
   *   open?: boolean,
   *   class?: string,
   *   children: import('svelte').Snippet
   * }}
   */
  let { text, placement = 'top', delay = 300, open = $bindable(false), class: className = '', children } = $props();

  const uid = $props.id();
  const tipId = `${uid}-tip`;

  /** @type {HTMLElement | undefined} */ let wrapper = $state();
  /** @type {ReturnType<typeof setTimeout> | undefined} */ let timer;

  const placements = {
    top: 'bottom-full left-1/2 mb-2 -translate-x-1/2 origin-bottom',
    bottom: 'top-full left-1/2 mt-2 -translate-x-1/2 origin-top',
    left: 'top-1/2 right-full mr-2 -translate-y-1/2 origin-right',
    right: 'top-1/2 left-full ml-2 -translate-y-1/2 origin-left',
  };

  function show(wait = delay) {
    clearTimeout(timer);
    timer = setTimeout(() => (open = true), wait);
  }

  function hide() {
    clearTimeout(timer);
    open = false;
  }

  // Der Auslöser (erstes fokussierbare Element) verweist auf den Text, damit Vorleser ihn ansagen.
  $effect(() => {
    const target = wrapper?.querySelector('a[href], button, input, select, textarea, [tabindex]');
    target?.setAttribute('aria-describedby', tipId);
    return () => target?.removeAttribute('aria-describedby');
  });

  $effect(() => () => clearTimeout(timer));
</script>

<!-- svelte-ignore a11y_no_static_element_interactions (Ereignisse kommen vom Auslöser im Inneren) -->
<span
  bind:this={wrapper}
  class={['relative inline-flex', className]}
  onmouseenter={() => show()}
  onmouseleave={hide}
  onfocusin={() => show(0)}
  onfocusout={hide}
  onkeydown={(event) => event.key === 'Escape' && hide()}
>
  {@render children()}
  <span
    data-el="mirage/tooltip"
    id={tipId}
    role="tooltip"
    use:keepInViewport={{ open }}
    class={[
      'pointer-events-none absolute z-40 w-max max-w-[min(16rem,calc(100vw-1rem))] rounded-lg bg-zinc-800 px-2.5 py-1.5 text-xs font-medium text-white shadow-xl shadow-black/5 transition motion-reduce:transition-none dark:bg-cloud dark:ring-1 dark:ring-white/10',
      placements[placement],
      open ? 'scale-100 opacity-100 duration-150 ease-out' : 'scale-95 opacity-0 duration-75 ease-in',
    ]}
  >
    {text}
  </span>
</span>
