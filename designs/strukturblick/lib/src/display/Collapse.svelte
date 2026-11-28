<script>
  // strukturblick/collapse - Aufklappbereich (.an-vg-falte, .br-mehr): fold ist die eingelassene Falte über die volle
  // Breite mit Klappzeichen ("[0] B-24017, gleich"), more der Verweis "Mehr zeigen" in Akzent 600 mit Pfeil.
  // Der Inhalt erscheint ohne Bewegung darunter; open ist bindbar. Bezeichnung offen und zu getrennt (labelOpen).
  import Icon from '../foundations/Icon.svelte';
  import { FOCUS_RING, FOCUS_RING_INSET } from '../helpers/classes.js';

  /**
   * @type {{ label: string, labelOpen?: string, open?: boolean, variant?: 'fold' | 'more', mono?: string, class?: string,
   *   children: import('svelte').Snippet }}
   */
  let { label, labelOpen, open = $bindable(false), variant = 'fold', mono, class: className = '', children } = $props();

  const uid = $props.id();
</script>

<div data-el="strukturblick/collapse" class={className}>
  {#if variant === 'fold'}
    <button
      type="button"
      aria-expanded={open}
      aria-controls={`${uid}-inhalt`}
      onclick={() => (open = !open)}
      class={['flex min-h-(--sb-zeile) w-full cursor-pointer items-center gap-2 border-0 bg-sb-mulde px-3 text-left text-sb-klein text-sb-text-2 sb-mulde', FOCUS_RING_INSET]}
    >
      <Icon name={open ? 'caret-down' : 'caret-right'} class="text-sb-text-3" />
      {#if mono}<span class="font-sb-mono">{mono}</span>{/if}
      <span class="min-w-0 truncate">{open && labelOpen ? labelOpen : label}</span>
    </button>
  {:else}
    <button
      type="button"
      aria-expanded={open}
      aria-controls={`${uid}-inhalt`}
      onclick={() => (open = !open)}
      class={['inline-flex cursor-pointer items-center gap-2 border-0 bg-transparent p-0 text-sb-klein font-semibold text-sb-akzent hover:underline', FOCUS_RING]}
    >
      {open && labelOpen ? labelOpen : label}<Icon name={open ? 'chevron-up' : 'chevron-down'} />
    </button>
  {/if}
  {#if open}
    <div id={`${uid}-inhalt`} class={variant === 'more' ? 'mt-2' : ''}>{@render children()}</div>
  {/if}
</div>
