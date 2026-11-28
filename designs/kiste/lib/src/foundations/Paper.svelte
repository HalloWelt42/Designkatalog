<script>
  // kiste/paper - Seitengrund: warmes Papier mit feinem Karoraster alle 32 px in --ki-raster-linie (Hülle,
  // Anmeldung). grid false lässt das Raster weg (glattes Papier). Keine Breite, kein Innenrand.
  import { PAPER } from './classes.js';

  /** @type {{ grid?: boolean, as?: string, class?: string, children?: import('svelte').Snippet, [key: string]: any }} */
  let { grid = true, as = 'div', class: className = '', children, ...rest } = $props();
</script>

<svelte:element this={as} data-el="kiste/paper" class={[grid ? PAPER.karo : PAPER.glatt, 'text-ki-tinte', className]} {...rest}>
  {@render children?.()}
</svelte:element>
