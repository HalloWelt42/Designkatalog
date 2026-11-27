<script>
  // mirage/footer-social-link - Symbol-Link der Fußleiste (A12): 32 px Feld, graues Symbol,
  // das beim Überfahren violett wird (200 ms).
  import Icon from '../icons/Icon.svelte';
  import { FOCUS_RING } from '../overlays/classes.js';

  /** @type {{ href?: string, label: string, icon: string, variant?: 'solid' | 'regular' }} */
  let { href = '#', label, icon, variant = 'solid' } = $props();
</script>

<a data-el="mirage/footer-social-link" {href} title={label} aria-label={label} class={['group inline-grid size-8 place-items-center rounded-full', FOCUS_RING]}>
  <Icon name={icon} {variant} class="text-[1.2rem] text-gray-500 transition duration-200 group-hover:text-violet-400 dark:text-gray-400" />
</a>
