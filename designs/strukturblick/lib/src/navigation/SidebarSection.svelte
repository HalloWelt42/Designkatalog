<script>
  // strukturblick/sidebar-section - Abschnitt der Leiste (.leiste-titel): Etikett in Großbuchstaben, rechts optional
  // ein stiller Symbolknopf (Ablage öffnen, Liste der Rezepte), darunter die Einträge. In der schmalen Leiste
  // (Container "leiste" unter 8rem) verschwindet das Etikett; ein Knopf rechts bleibt nicht stehen.
  import { SECTION_TITLE, NARROW_GONE } from './classes.js';

  /** @type {{ title: string, action?: import('svelte').Snippet, children: import('svelte').Snippet, class?: string }} */
  let { title, action, children, class: className = '' } = $props();

  const id = $props.id();
</script>

<div data-el="strukturblick/sidebar-section" role="group" aria-labelledby="{id}-titel" class={['flex flex-col', className]}>
  <div class={[SECTION_TITLE, NARROW_GONE]}>
    <span id="{id}-titel" class="min-w-0 truncate">{title}</span>
    {#if action}<span class="ml-auto flex shrink-0 items-center normal-case tracking-normal">{@render action()}</span>{/if}
  </div>
  {@render children()}
</div>
