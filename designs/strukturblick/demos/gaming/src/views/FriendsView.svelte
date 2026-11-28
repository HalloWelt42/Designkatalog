<script>
  // Freunde: alle Freunde nach Zustand getrennt, mit Einladen.
  import { Card } from '@designkatalog/strukturblick';
  import Friends from '../parts/Friends.svelte';
  import { layout } from '../lib/layout.svelte.js';
</script>

<Card title="Freunde" icon="user-group">
  <Friends grouped size={layout.wide ? 'sm' : 'lg'} />
</Card>
