<script>
  // strukturblick/form-error - Fehlerzeile unter einem Formular (H5, App .fehlerzeile): Band in --sb-fehler-weich mit
  // Schrift in --sb-fehler, Symbol vorn, ohne Ecken. Nennt, was nicht ging, und die Folge; issues führt die betroffenen
  // Felder als Verweise auf (Klick setzt den Fokus ins Feld). Wird beim Erscheinen vorgelesen.
  import Icon from '../foundations/Icon.svelte';
  import Link from '../actions/Link.svelte';

  /**
   * @type {{ title: string, issues?: { id: string, label: string }[], class?: string, children?: import('svelte').Snippet }}
   */
  let { title, issues = [], class: className = '', children } = $props();

  /** @param {MouseEvent} event @param {string} id */
  function jump(event, id) {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.focus();
  }
</script>

<div data-el="strukturblick/form-error" role="alert" class={['flex items-start gap-2 bg-sb-fehler-weich px-3 py-2 text-sb-klein text-sb-fehler', className]}>
  <Icon name="circle-exclamation" class="mt-[0.2em] shrink-0" />
  <div class="min-w-0">
    <strong class="font-semibold">{title}</strong>
    {#if children}<span class="text-sb-text-1"> {@render children()}</span>{/if}
    {#if issues.length}
      <ul class="m-0 mt-1 flex list-none flex-wrap gap-x-4 gap-y-1 p-0">
        {#each issues as issue (issue.id)}
          <li>
            <Link href="#{issue.id}" tone="inherit" iconRight="arrow-right" onclick={(/** @type {MouseEvent} */ e) => jump(e, issue.id)}>{issue.label}</Link>
          </li>
        {/each}
      </ul>
    {/if}
  </div>
</div>
