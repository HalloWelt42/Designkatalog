<script>
  // kiste/collapse - Aufklapper ("Mehr Felder", "Weniger Felder", h23): ein stiller Knopf mit fa-chevron-down
  // beziehungsweise fa-chevron-up öffnet einen Teil darunter, ohne Bewegung (die Quelle schaltet hidden). open ist
  // bindbar. Die Beschriftung nennt die Wirkung (openLabel, closeLabel), die Zahl der verborgenen Teile steht dabei.
  import Button from '../actions/Button.svelte';

  /**
   * @type {{ open?: boolean, openLabel?: string, closeLabel?: string, count?: number, class?: string,
   *   children: import('svelte').Snippet }}
   */
  let { open = $bindable(false), openLabel = 'Mehr Felder', closeLabel = 'Weniger Felder', count, class: className = '', children } = $props();

  const uid = $props.id();
</script>

<div data-el="kiste/collapse" class={['grid min-w-0 gap-3', className]}>
  <div id="teil-{uid}" hidden={!open} class="min-w-0">{@render children()}</div>
  <span>
    <Button variant="quiet" size="sm" iconRight={open ? 'chevron-up' : 'chevron-down'} aria-expanded={open} aria-controls="teil-{uid}" count={open ? undefined : count} onclick={() => (open = !open)}>
      {open ? closeLabel : openLabel}
    </Button>
  </span>
</div>
