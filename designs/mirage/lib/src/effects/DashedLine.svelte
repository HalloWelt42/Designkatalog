<script>
  // mirage/dashed-line - Strichellinie (Vorgabe 6.1): 8 px Strich, 8 px Lücke, 1 px stark, in currentColor
  // (hell gray-300, dunkel weiß 10 %). Waagrecht füllt sie die Breite, senkrecht die Höhe des Elternteils.
  /** @type {{ orientation?: 'horizontal' | 'vertical', class?: string }} */
  let { orientation = 'horizontal', class: className = '' } = $props();

  const lines = {
    horizontal:
      'h-px w-full [background-image:linear-gradient(to_right,currentColor_0_8px,transparent_8px_16px)] [background-size:16px_100%] [background-position:0.5px_0] bg-repeat',
    vertical:
      'h-full w-px [background-image:linear-gradient(to_bottom,currentColor_0_8px,transparent_8px_16px)] [background-size:100%_16px] [background-position:0_0.5px] bg-repeat',
  };
</script>

<div
  data-el="mirage/dashed-line"
  aria-hidden="true"
  class={['text-gray-300 dark:text-white/10', lines[orientation], className]}
></div>
