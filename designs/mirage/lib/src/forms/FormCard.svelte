<script>
  // mirage/form-card - Formularkarte der Vorlage (E1 Auftrag): graue Fläche 16 px gerundet, dunkel #1a1a2e,
  // Innenabstand 32 px, ab md 48 px, höchstens 42rem breit. Felder mit 24 px Abstand, Aktionen unten rechts
  // (auf Telefonen untereinander, Hauptaktion oben).

  /**
   * @type {{
   *   title?: string, description?: string, onsubmit?: (event: SubmitEvent) => void, novalidate?: boolean,
   *   width?: 'narrow' | 'default' | 'full', class?: string, children: import('svelte').Snippet,
   *   actions?: import('svelte').Snippet, [key: string]: any
   * }}
   */
  let { title, description, onsubmit, novalidate = true, width = 'default', class: className = '', children, actions, ...rest } = $props();

  const uid = $props.id();
  const titleId = `${uid}-title`;
  const widths = { narrow: 'max-w-md', default: 'max-w-2xl', full: 'max-w-none' };

  /** @param {SubmitEvent} event */
  function submit(event) {
    event.preventDefault();
    onsubmit?.(event);
  }
</script>

<form
  data-el="mirage/form-card"
  aria-labelledby={title ? titleId : undefined}
  {novalidate}
  onsubmit={submit}
  class={['mx-auto w-full rounded-2xl bg-gray-100 p-8 md:p-12 dark:bg-deep', widths[width], className]}
  {...rest}
>
  {#if title}<h2 id={titleId} class="text-2xl font-semibold text-gray-900 dark:text-white">{title}</h2>{/if}
  {#if description}<p class="mt-2 text-gray-600 dark:text-zinc-400">{description}</p>{/if}
  <div class={['space-y-6', (title || description) && 'mt-8']}>
    {@render children()}
  </div>
  {#if actions}
    <div class="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
      {@render actions()}
    </div>
  {/if}
</form>
