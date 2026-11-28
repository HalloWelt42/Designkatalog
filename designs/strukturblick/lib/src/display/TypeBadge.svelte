<script>
  // strukturblick/type-badge - Typmarke eines Werts (.knoten .art): eingelassene Marke "Objekt", "Liste" usw.
  // tinted färbt die Schrift nach Typ (Legenden, Inspektor), swatch setzt ein Farbquadrat davor.
  import { TYPE_BADGE_BASE } from './classes.js';
  import { TYPE_TEXT, TYPE_FILL, TYPE_LABEL } from '../foundations/classes.js';

  /**
   * @type {{ type: 'objekt' | 'liste' | 'text' | 'zahl' | 'bool' | 'null', label?: string, tinted?: boolean, swatch?: boolean, class?: string }}
   */
  let { type, label, tinted = false, swatch = false, class: className = '' } = $props();
</script>

<span data-el="strukturblick/type-badge" class={[TYPE_BADGE_BASE, tinted ? TYPE_TEXT[type] : 'text-sb-text-2', className]}>
  {#if swatch}<span class={['size-2.5 shrink-0', TYPE_FILL[type]]} aria-hidden="true"></span>{/if}
  {label ?? TYPE_LABEL[type]}
</span>
