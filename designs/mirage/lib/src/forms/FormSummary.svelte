<script>
  // mirage/form-summary-error, mirage/form-summary-success - Rückmeldung oben im Formular nach dem Absenden.
  // Fehler: zartrote Fläche mit Liste, jeder Eintrag springt zum Feld. Erfolg: zartgrüne Fläche mit Häkchen.
  // Erhält beim Erscheinen den Fokus, damit Tastatur und Bildschirmleser sie sofort finden.
  import Icon from '../icons/Icon.svelte';

  /**
   * @typedef {{ id: string, message: string }} Problem
   * @type {{ tone?: 'error' | 'success', title: string, errors?: Problem[], focus?: boolean, class?: string, children?: import('svelte').Snippet }}
   */
  let { tone = 'error', title, errors = [], focus = true, class: className = '', children } = $props();

  const ids = { error: 'mirage/form-summary-error', success: 'mirage/form-summary-success' };
  const tones = {
    error: {
      box: 'bg-red-50 ring-red-200 dark:bg-red-900/20 dark:ring-red-400/20',
      icon: 'circle-exclamation',
      iconCls: 'text-red-600 dark:text-red-400',
      title: 'text-red-800 dark:text-red-300',
      text: 'text-red-700 dark:text-red-300/90',
    },
    success: {
      box: 'bg-emerald-100/60 ring-emerald-200 dark:bg-emerald-900/30 dark:ring-emerald-400/20',
      icon: 'circle-check',
      iconCls: 'text-emerald-600 dark:text-emerald-400',
      title: 'text-emerald-800 dark:text-emerald-300',
      text: 'text-emerald-700 dark:text-emerald-300/90',
    },
  };
  const t = $derived(tones[tone]);

  /** @param {HTMLElement} node */
  function autofocus(node) {
    if (focus) node.focus();
  }
</script>

<div
  data-el={ids[tone]}
  role={tone === 'error' ? 'alert' : 'status'}
  tabindex="-1"
  {@attach autofocus}
  class={['rounded-xl p-4 ring-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70', t.box, className]}
>
  <div class="flex gap-3">
    <Icon name={t.icon} class={['mt-0.5 text-base', t.iconCls]} />
    <div class="min-w-0">
      <p class={['text-sm font-semibold', t.title]}>{title}</p>
      {#if errors.length}
        <ul class={['mt-2 list-disc space-y-1 ps-5 text-sm', t.text]}>
          {#each errors as problem (problem.id)}
            <li><a href="#{problem.id}" class="underline underline-offset-2 hover:no-underline">{problem.message}</a></li>
          {/each}
        </ul>
      {/if}
      {#if children}<div class={['mt-1 text-sm', t.text]}>{@render children()}</div>{/if}
    </div>
  </div>
</div>
