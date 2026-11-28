<script>
  // kiste/fade-mask - Ausblendmaske (Abschnitt 4): am Ende waagrecht rollender Reihen läuft der Inhalt über 24 px aus
  // (mask-image linear-gradient), am Anfang ebenso, sobald gerollt wurde. Die Maske steht nur dort, wo wirklich mehr
  // Inhalt liegt; am Ende verschwindet sie. axis y für senkrecht rollende Felder mit fester Höhe (height). Mit Tastatur
  // erreichbar ohne eigenes tabindex: bedienbare Teile darin (Pillen, Knöpfe) rollen beim Fokus selbst ins Bild, ein
  // Rollfeld ohne solche Teile nimmt der Browser selbst in die Tab-Folge (Pfeiltasten rollen). Fokus als getönter Grund
  // ohne Ring. Rollleiste verborgen.
  /**
   * @type {{ label: string, axis?: 'x' | 'y', size?: string, height?: string, class?: string, children: import('svelte').Snippet }}
   */
  let { label, axis = 'x', size = '1.5rem', height = '12rem', class: className = '', children } = $props();

  /** @type {HTMLElement | undefined} */
  let box = $state();
  let before = $state(false);
  let after = $state(false);

  function measure() {
    if (!box) return;
    if (axis === 'x') {
      before = box.scrollLeft > 1;
      after = box.scrollLeft + box.clientWidth < box.scrollWidth - 1;
    } else {
      before = box.scrollTop > 1;
      after = box.scrollTop + box.clientHeight < box.scrollHeight - 1;
    }
  }

  $effect(() => {
    if (!box) return;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    for (const child of box.children) observer.observe(child);
    return () => observer.disconnect();
  });

  const mask = $derived.by(() => {
    if (!before && !after) return undefined;
    const dir = axis === 'x' ? 'to right' : 'to bottom';
    const start = before ? `transparent, #000 ${size}` : '#000';
    const end = after ? `#000 calc(100% - ${size}), transparent` : '#000';
    return `linear-gradient(${dir}, ${start}, ${end})`;
  });
</script>

<div
  bind:this={box}
  data-el="kiste/fade-mask"
  role="region"
  aria-label={label}
  onscroll={measure}
  style:mask-image={mask}
  style:-webkit-mask-image={mask}
  style:max-height={axis === 'y' ? height : undefined}
  class={[
    'min-w-0 rounded-ki-2 [scrollbar-width:none] focus-visible:bg-ki-messing-flaeche [&::-webkit-scrollbar]:hidden',
    axis === 'x' ? 'overflow-x-auto overflow-y-hidden overscroll-x-contain' : 'overflow-x-hidden overflow-y-auto overscroll-y-contain',
    className,
  ]}
>
  {@render children()}
</div>
