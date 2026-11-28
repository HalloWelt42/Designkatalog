<script>
  // atelier/collapse - Aufklapper (B10 Tafelgruppe .pgruppe.zu): Kopf als Reiterzeile 26 px auf --at-leiste mit Linie
  // unten, Titel 600 und rechts das Zeichen zum Ein- und Aufklappen (fa-angles-up offen, fa-angles-down zu); der ganze
  // Kopf ist ein Knopf mit aria-expanded (Klick, Enter, Leertaste). Eingeklappt bleibt nur der Kopf stehen. Inhalt auf
  // --at-flaeche mit Innenrand 6 px 8 px. Fokus und Überfahren als Fläche; gesperrt mit sichtbarem Grund.
  import Icon from '../foundations/Icon.svelte';
  import Reason from '../helpers/Reason.svelte';
  import { sperre } from '../helpers/sperre.js';
  import { TIP_ANCHOR } from '../helpers/classes.js';

  /**
   * @type {{ title: string, icon?: string, open?: boolean, ontoggle?: (open: boolean) => void, disabled?: boolean,
   *   reason?: string, class?: string, children: import('svelte').Snippet }}
   */
  let { title, icon, open = $bindable(true), ontoggle, disabled = false, reason, class: className = '', children } = $props();

  const uid = $props.id();
  const lock = $derived(sperre(disabled, reason, `grund-${uid}`));

  function toggle() {
    open = !open;
    ontoggle?.(open);
  }
</script>

<section data-el="atelier/collapse" class={['flex min-w-0 flex-col bg-at-flaeche shadow-[0_0_0_1px_var(--at-rand)]', className]}>
  <div class={TIP_ANCHOR}>
    <button
      type="button"
      aria-expanded={open}
      aria-controls="teil-{uid}"
      {...lock.attrs}
      onclick={lock.guard(toggle)}
      class={[
        'flex min-h-at-reiterzeile w-full cursor-pointer items-center gap-at-l6 border-0 bg-at-leiste px-at-l8 text-left font-semibold text-at-text shadow-[inset_0_-1px_0_var(--at-rand)]',
        disabled ? 'cursor-default opacity-45' : 'hover:bg-at-hover focus-visible:bg-at-hover',
      ]}
    >
      {#if icon}<Icon name={icon} class="text-at-text-2" />{/if}
      <span class="min-w-0 flex-1 truncate">{title}</span>
      <Icon name={open ? 'angles-up' : 'angles-down'} class="text-at-reiter text-at-text-3" />
      <span class="at-nur-vorleser">{open ? 'einklappen' : 'aufklappen'}</span>
    </button>
    {#if lock.reason}<Reason id={lock.id} text={lock.reason} align="end" />{/if}
  </div>
  <div id="teil-{uid}" hidden={!open} class="flex min-w-0 flex-col gap-at-l4 px-at-l8 py-at-l6">
    {@render children()}
  </div>
</section>
