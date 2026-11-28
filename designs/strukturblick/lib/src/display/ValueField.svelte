<script>
  // strukturblick/value-field - Wertfeld (B13, .wertfeld): eingelassene beschreibbare Fläche mit dem Wert in Mono.
  // size gross für den gewählten Wert, klein für Pfade. code ist die Form für Codeausschnitte (.an-code-block):
  // bricht nicht um, rollt waagrecht, Zeilenhöhe 1,5.
  import { VALUE_FIELD } from './classes.js';

  /** @type {{ size?: 'gross' | 'klein', code?: boolean, label?: string, class?: string, children: import('svelte').Snippet }} */
  let { size = 'gross', code = false, label, class: className = '', children } = $props();
</script>

{#if code}
  <pre data-el="strukturblick/value-field" aria-label={label} class={[VALUE_FIELD, 'm-0 overflow-x-auto text-sb-klein leading-[1.5] whitespace-pre [overflow-wrap:normal]', className]}>{@render children()}</pre>
{:else}
  <div data-el="strukturblick/value-field" aria-label={label} class={[VALUE_FIELD, size === 'gross' ? 'text-sb-gross' : 'text-sb-klein', className]}>
    {@render children()}
  </div>
{/if}
