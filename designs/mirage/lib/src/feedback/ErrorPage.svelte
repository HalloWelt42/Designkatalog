<script>
  // mirage/error-page - Fehlerseite 404 (J1): Seitenbreite mit py-20, Kreis 128 px (gray-100, dunkel gray-800) mit
  // Warndreieck, Titel 36 px, Text 18 px max. 28rem, zwei Tasten (dunkle Fläche und Rahmen, B1 404 und B3), ab sm
  // nebeneinander. Der Seitenrahmen (Band, Kopf- und Fußleiste) bleibt außen erhalten.
  import Icon from '../icons/Icon.svelte';
  import { FOCUS_RING_OFFSET } from '../helpers/classes.js';

  /**
   * @type {{
   *   title?: string,
   *   primary?: { label: string, href: string },
   *   secondary?: { label: string, href?: string, onclick?: () => void },
   *   icon?: string,
   *   class?: string,
   *   children?: import('svelte').Snippet
   * }}
   */
  let {
    title = 'Seite nicht gefunden',
    primary = { label: 'Zur Startseite', href: '/' },
    secondary,
    icon = 'triangle-exclamation',
    class: className = '',
    children,
  } = $props();

  const outline =
    'inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-6 py-3 text-sm font-medium text-gray-700 transition duration-200 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800';
</script>

<div data-el="mirage/error-page" class={['mx-auto max-w-5xl px-5 py-20 xl:max-w-7xl 2xl:max-w-360', className]}>
  <div class="flex flex-col items-center justify-center text-center">
    <div class="mb-8">
      <div class="flex h-32 w-32 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
        <Icon name={icon} class="text-[4rem] text-gray-400 dark:text-gray-500" />
      </div>
    </div>
    <h1 class="mb-4 text-4xl font-bold text-gray-900 dark:text-white">{title}</h1>
    {#if children}<p class="mb-8 max-w-md text-lg text-gray-600 dark:text-gray-400">{@render children()}</p>{/if}
    <div class="flex flex-col gap-4 sm:flex-row">
      {#if primary}
        <a
          href={primary.href}
          class={['inline-flex items-center justify-center gap-2 rounded-lg bg-black px-6 py-3 text-sm font-medium text-white transition duration-200 hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200', FOCUS_RING_OFFSET]}
        >
          <Icon name="house" class="text-[0.875rem]" />
          {primary.label}
        </a>
      {/if}
      {#if secondary}
        {#if secondary.href}
          <a href={secondary.href} class={[outline, FOCUS_RING_OFFSET]}>
            <Icon name="arrow-left" class="text-[0.875rem]" />
            {secondary.label}
          </a>
        {:else}
          <button type="button" onclick={() => secondary.onclick?.()} class={[outline, FOCUS_RING_OFFSET]}>
            <Icon name="arrow-left" class="text-[0.875rem]" />
            {secondary.label}
          </button>
        {/if}
      {/if}
    </div>
  </div>
</div>
