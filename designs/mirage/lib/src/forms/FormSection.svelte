<script>
  // mirage/form-section - Abschnitt im Formular: Überschrift 16 px halbfett mit kurzer Beschreibung,
  // darüber eine feine Trennlinie (nicht beim ersten Abschnitt), Felder mit 24 px Abstand.

  /** @type {{ title: string, description?: string, class?: string, children: import('svelte').Snippet }} */
  let { title, description, class: className = '', children } = $props();

  const uid = $props.id();
  const titleId = `${uid}-title`;
</script>

<section
  data-el="mirage/form-section"
  role="group"
  aria-labelledby={titleId}
  class={['border-t border-gray-200 pt-8 first:border-t-0 first:pt-0 dark:border-white/10', className]}
>
  <h3 id={titleId} class="text-base font-semibold text-gray-900 dark:text-white">{title}</h3>
  {#if description}<p class="mt-1 text-sm text-gray-600 dark:text-zinc-400">{description}</p>{/if}
  <div class="mt-6 space-y-6">{@render children()}</div>
</section>
