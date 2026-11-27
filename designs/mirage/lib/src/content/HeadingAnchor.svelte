<script>
  // mirage/heading-anchor - Raute rechts neben einer Überschrift (h1 bis h3) als Sprunglink.
  // Unsichtbar und 4 px nach links versetzt, beim Überfahren der Überschrift (oder bei Tastaturfokus)
  // blendet sie in 200 ms ease-out ein; die Raute färbt sich beim Überfahren #00aaa6.
  /** @type {{ href: string, label?: string }} */
  let { href, label = 'Link zu diesem Abschnitt' } = $props();
</script>

<a {href} data-el="mirage/heading-anchor" class="anchor heading-anchor ml-2 rounded-sm font-medium no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60" aria-label={label}>
  <span class="text-gray-600 transition-colors duration-200 hover:text-teal-anchor dark:text-gray-400" aria-hidden="true">#</span>
</a>

<style>
  .anchor {
    opacity: 0;
    translate: -4px 0;
    transition:
      opacity 200ms cubic-bezier(0, 0, 0.2, 1),
      translate 200ms cubic-bezier(0, 0, 0.2, 1);
  }
  :global(:is(h1, h2, h3):hover) > .anchor,
  .anchor:focus-visible {
    opacity: 1;
    translate: 0 0;
  }
  @media (prefers-reduced-motion: reduce) {
    .anchor {
      translate: 0 0;
      transition: opacity 200ms linear;
    }
  }
</style>
